import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { CosmosClient } from "@azure/cosmos";
import { BlobServiceClient } from "@azure/storage-blob";
import express from "express";
import cors from "cors";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const upload = multer({ dest: "uploads/" });

/* ===== AUTH MIDDLEWARE ===== */
// Hard-requires a valid JWT. Returns 401/403 if not present or invalid.
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ error: "Login required" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Login required" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token. Please login again." });
    }
    req.user = user;
    next();
  });
}

/* ===== AZURE BLOB STORAGE ===== */
const AZURE_STORAGE_CONNECTION_STRING = process.env.AZURE_STORAGE_CONNECTION_STRING;
const AZURE_STORAGE_CONTAINER = process.env.AZURE_STORAGE_CONTAINER;

let containerClient = null;
if (AZURE_STORAGE_CONNECTION_STRING) {
  const blobServiceClient = BlobServiceClient.fromConnectionString(AZURE_STORAGE_CONNECTION_STRING);
  containerClient = blobServiceClient.getContainerClient(AZURE_STORAGE_CONTAINER);
}

/* ===== COSMOS DB ===== */
const cosmosClient = new CosmosClient({
  endpoint: process.env.COSMOS_ENDPOINT,
  key: process.env.COSMOS_KEY,
});
const database = cosmosClient.database(process.env.COSMOS_DATABASE);
const container = database.container(process.env.COSMOS_CONTAINER);

/* ================= REGISTER ================= */
app.post("/api/register", async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const username = (req.body.username || "").trim().toLowerCase();
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'user' AND c.category = 'user' AND c.username = @username",
      parameters: [{ name: "@username", value: username }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length > 0) {
      return res.status(400).json({ error: "Account already exists. Please login." });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    const newUser = {
      id: uuidv4(),
      type: "user",
      category: "user",
      name: name || username,
      username,
      password: hashedPassword,
      createdAt: Date.now()
    };

    await container.items.create(newUser);

    res.json({ message: "Registered successfully. Please login." });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Registration failed" });
  }
});

/* ================= LOGIN ================= */
app.post("/api/login", async (req, res) => {
  try {
    const username = (req.body.username || "").trim().toLowerCase();
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'user' AND c.category = 'user' AND c.username = @username AND IS_DEFINED(c.password)",
      parameters: [{ name: "@username", value: username }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(400).json({ error: "No account found. Please sign up first." });
    }

    const user = resources[0];

    const validPassword = await bcrypt.compare(String(password), String(user.password));

    if (!validPassword) {
      return res.status(400).json({ error: "Wrong password" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        name: user.name || user.username
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name || user.username
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

/* ================= GET ALL PHOTOS (public) ================= */
app.get("/api/photos", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'photo' ORDER BY c.createdAt DESC"
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    res.json(resources);
  } catch (err) {
    console.error("GET photos error:", err);
    res.status(500).json({ error: "Failed to fetch photos" });
  }
});

/* ================= GET ONE PHOTO (public) ================= */
app.get("/api/photos/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'photo' AND c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };
    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(resources[0]);
  } catch (err) {
    console.error("GET one photo error:", err);
    res.status(500).json({ error: "Failed to fetch photo" });
  }
});

/* ================= UPLOAD (login required) ================= */
app.post("/api/photos", authenticateToken, upload.single("file"), async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: "No file uploaded" });

  let imageUrl = `http://localhost:3000/uploads/${file.filename}`;
  let blobName = file.filename;

  try {
    if (containerClient) {
      const uniqueName = `${Date.now()}-${uuidv4()}`;
      const blockBlobClient = containerClient.getBlockBlobClient(uniqueName);

      await blockBlobClient.uploadFile(file.path, {
        blobHTTPHeaders: { blobContentType: file.mimetype }
      });

      imageUrl = blockBlobClient.url;
      blobName = uniqueName;

      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    }
  } catch (err) {
    console.error("Azure upload error:", err);
  }

  try {
    const newPhoto = {
      id: uuidv4(),
      type: "photo",
      title: req.body.title || file.originalname,
      category: req.body.category || "General",
      imageUrl,
      blobName,
      userId: req.user.id,
      username: req.user.username,
      createdAt: Date.now()
    };

    const { resource } = await container.items.create(newPhoto);
    res.json(resource);
  } catch (err) {
    console.error("Cosmos create error:", err);
    res.status(500).json({ error: "Failed to save photo" });
  }
});

/* ================= UPDATE (login required + must be owner) ================= */
app.put("/api/photos/:id", authenticateToken, async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'photo' AND c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };
    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const photo = resources[0];

    // Only the uploader can edit their own photo
    if (photo.userId !== req.user.id) {
      return res.status(403).json({ error: "You can only edit your own photos" });
    }

    // Update fields in place — replace() is the correct Cosmos DB update operation.
    // The partition key value is photo.category (must match what's set in Azure Portal).
    const oldCategory = photo.category;
const newCategory = req.body.category || photo.category;

const updatedPhoto = {
  ...photo,
  title: req.body.title || photo.title,
  category: newCategory,
  updatedAt: Date.now()
};

if (newCategory !== oldCategory) {
  await container.item(photo.id, oldCategory).delete();

  const { resource } = await container.items.create(updatedPhoto);

  return res.json(resource);
}

const { resource } = await container
  .item(photo.id, oldCategory)
  .replace(updatedPhoto);

res.json(resource);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Failed to update photo" });
  }
});

/* ================= DELETE (login required + must be owner) ================= */
app.delete("/api/photos/:id", authenticateToken, async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.type = 'photo' AND c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };
    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const photo = resources[0];

    // Only the uploader can delete their own photo
    if (photo.userId !== req.user.id) {
      return res.status(403).json({ error: "You can only delete your own photos" });
    }

    // Delete blob from Azure Storage
    if (containerClient && photo.blobName) {
      const blockBlobClient = containerClient.getBlockBlobClient(photo.blobName);
      await blockBlobClient.deleteIfExists();
    }

    // Delete from Cosmos DB — partition key is photo.category
    await container.item(photo.id, photo.category).delete();

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Failed to delete photo" });
  }
});

/* ================= HEALTH ================= */
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "aestheticpins-backend",
    time: new Date().toISOString()
  });
});

/* ================= START ================= */
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
});