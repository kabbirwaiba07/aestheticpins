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

/* ===== AZURE CONFIG ===== */
const AZURE_STORAGE_CONNECTION_STRING = process.env.AZURE_STORAGE_CONNECTION_STRING;
const AZURE_STORAGE_CONTAINER = process.env.AZURE_STORAGE_CONTAINER;

const cosmosClient = new CosmosClient({
  endpoint: process.env.COSMOS_ENDPOINT,
  key: process.env.COSMOS_KEY,
});

const database = cosmosClient.database(process.env.COSMOS_DATABASE);
const container = database.container(process.env.COSMOS_CONTAINER);

let containerClient = null;

if (AZURE_STORAGE_CONNECTION_STRING) {
  const blobServiceClient = BlobServiceClient.fromConnectionString(
    AZURE_STORAGE_CONNECTION_STRING
  );

  containerClient = blobServiceClient.getContainerClient(
    AZURE_STORAGE_CONTAINER
  );
}


/* ================= GET ALL ================= */
app.get("/api/photos", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c ORDER BY c.createdAt DESC"
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    res.json(resources);
  } catch (err) {
    console.error("Cosmos GET error:", err);
    res.status(500).json({ error: "Failed to fetch photos" });
  }
});

/* ================= GET ONE ================= */
app.get("/api/photos/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    res.json(resources[0]);
  } catch (err) {
    console.error("Cosmos GET ONE error:", err);
    res.status(500).json({ error: "Failed to fetch photo" });
  }
});

/* ================= UPLOAD ================= */
app.post("/api/photos", upload.single("file"), async (req, res) => {
  const file = req.file;

  if (!file) return res.status(400).json({ error: "No file uploaded" });

  let imageUrl = `http://localhost:3000/uploads/${file.filename}`;
  let blobName = file.filename;

  try {
    if (containerClient) {
      const uniqueName = `${Date.now()}-${uuidv4()}`;
      const blockBlobClient = containerClient.getBlockBlobClient(uniqueName);

      await blockBlobClient.uploadFile(file.path, {
  blobHTTPHeaders: {
    blobContentType: file.mimetype
  }
});

      imageUrl = blockBlobClient.url;
      blobName = uniqueName;

      // delete local file after upload
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    }
  } catch (err) {
    console.error("Azure upload error:", err);
  }

  const newPhoto = {
    id: uuidv4(),
    title: req.body.title || file.originalname,
    category: req.body.category || "General",
    imageUrl,
    blobName,
    createdAt: Date.now()
  };

  const { resource } = await container.items.create(newPhoto);
  res.json(resource);
});


/* ================= UPDATE ================= */
app.put("/api/photos/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    const photo = resources[0];

    const updatedPhoto = {
      ...photo,
      title: req.body.title || photo.title,
      category: req.body.category || photo.category,
      updatedAt: Date.now()
    };

    await container.item(photo.id, photo.category).delete();

    const { resource } = await container.items.create(updatedPhoto);

    res.json(resource);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Failed to update photo" });
  }
});

/* ================= DELETE ================= */
app.delete("/api/photos/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    const photo = resources[0];

    if (containerClient && photo.blobName) {
      const blockBlobClient = containerClient.getBlockBlobClient(photo.blobName);
      await blockBlobClient.deleteIfExists();
    }

    await container.item(photo.id, photo.category).delete();

    res.json({ message: "Deleted" });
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
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});