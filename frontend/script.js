// script.js

/* ===================== STORAGE ===================== */
const LS_USERS = "vp_users_v1";
const LS_SESSION = "vp_session_v1";
const LS_PHOTOS = "vp_photos_v1";

/* ===================== ELEMENTS ===================== */
const toast = document.getElementById("toast");

const homeBtn = document.getElementById("homeBtn");
const navActions = document.getElementById("navActions");

const searchInput = document.getElementById("searchInput");
const gallery = document.getElementById("gallery");
const emptyState = document.getElementById("emptyState");

const openUploadBtn = document.getElementById("openUploadBtn");
const resetBtn = document.getElementById("resetBtn");

/* ===================== MODALS ===================== */
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const uploadModal = document.getElementById("uploadModal");
const detailsModal = document.getElementById("detailsModal");

/* ===================== LOGIN ===================== */
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginSubmit = document.getElementById("loginSubmit");
const loginStatus = document.getElementById("loginStatus");
const goSignup = document.getElementById("goSignup");
const loginBackHome = document.getElementById("loginBackHome");

/* ===================== SIGNUP ===================== */
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupSubmit = document.getElementById("signupSubmit");
const signupStatus = document.getElementById("signupStatus");
const goLogin = document.getElementById("goLogin");
const signupBackHome = document.getElementById("signupBackHome");

/* ===================== UPLOAD (NO PREVIEW) ===================== */
const uploadFile = document.getElementById("uploadFile");
const chosenFile = document.getElementById("chosenFile");
const uploadTitle = document.getElementById("uploadTitle");
const uploadCategory = document.getElementById("uploadCategory");
const uploadSubmit = document.getElementById("uploadSubmit");
const uploadStatus = document.getElementById("uploadStatus");
const uploadBackHome = document.getElementById("uploadBackHome");

/* ===================== DETAILS ===================== */
const detailsImg = document.getElementById("detailsImg");
const detailsTitle = document.getElementById("detailsTitle");
const detailsRes = document.getElementById("detailsRes");
const detailsSize = document.getElementById("detailsSize");
const detailsCat = document.getElementById("detailsCat");
const detailsSource = document.getElementById("detailsSource");
const detailsLink = document.getElementById("detailsLink");
const detailsBackHome = document.getElementById("detailsBackHome");
const copyLink = document.getElementById("copyLink");
const deletePhoto = document.getElementById("deletePhoto");
const updatePhoto = document.getElementById("updatePhoto");
const editTitle = document.getElementById("editTitle");
const editCategory = document.getElementById("editCategory");

/* ===================== RELIABLE DEFAULT IMAGES ===================== */
/**
 * picsum.photos always returns an image.
 * Seeds keep the images consistent on reload.
 */
function picsum(seed, w = 1600, h = 2000) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

function mkDefault(seed, title, category) {
  return {
    id: crypto.randomUUID(),
    src: picsum(seed),
    title,
    category,
    sourceName: "Free Demo Images",
    sourceUrl: "https://picsum.photos/",
    fileSizeBytes: null,
    createdAt: Date.now()
  };
}

/* ===================== DEFAULT PHOTOS (MORE + MIXED) ===================== */
const DEFAULT_PHOTOS = [
  // CITY
  mkDefault("city-london-01", "London City Mood", "City"),
  mkDefault("city-paris-02", "Paris City View", "City"),
  mkDefault("city-rome-03", "Rome Warm City", "City"),
  mkDefault("city-amsterdam-04", "Amsterdam Canal City", "City"),
  mkDefault("city-berlin-05", "Berlin Night City", "City"),
  mkDefault("city-stockholm-06", "Stockholm Clean City", "City"),
  mkDefault("city-barcelona-07", "Barcelona City Texture", "City"),
  mkDefault("city-prague-08", "Prague Old City", "City"),
  mkDefault("city-vienna-09", "Vienna Architecture", "City"),
  mkDefault("city-milan-10", "Milan City Style", "City"),
  mkDefault("city-lisbon-11", "Lisbon City Light", "City"),
  mkDefault("city-copenhagen-12", "Copenhagen City Mood", "City"),
  mkDefault("city-zurich-13", "Zurich City Calm", "City"),
  mkDefault("city-florence-14", "Florence City Warmth", "City"),

  // STREET
  mkDefault("street-rain-01", "Rainy Street Reflection", "Street"),
  mkDefault("street-night-02", "Night Street Lights", "Street"),
  mkDefault("street-cross-03", "Crosswalk Mood", "Street"),
  mkDefault("street-alley-04", "Alley Aesthetic", "Street"),
  mkDefault("street-cafe-05", "Café Street Vibe", "Street"),
  mkDefault("street-neon-06", "Neon Street Mood", "Street"),
  mkDefault("street-shadow-07", "Shadow + Light", "Street"),
  mkDefault("street-vintage-08", "Vintage Street Look", "Street"),
  mkDefault("street-tram-09", "Tram Street Moment", "Street"),
  mkDefault("street-bokeh-10", "Bokeh Street Night", "Street"),
  mkDefault("street-walk-11", "City Walk", "Street"),
  mkDefault("street-corners-12", "Street Corners", "Street"),
  mkDefault("street-pavement-13", "Pavement Aesthetic", "Street"),
  mkDefault("street-window-14", "Window Street Light", "Street"),

  // NATURE (mixed views)
  mkDefault("nature-mountain-01", "Mountain View", "Nature"),
  mkDefault("nature-sea-02", "Sea Horizon", "Nature"),
  mkDefault("nature-sky-03", "Big Sky", "Nature"),
  mkDefault("nature-lake-04", "Lake Calm", "Nature"),
  mkDefault("nature-sunset-05", "Sunset Glow", "Nature"),
  mkDefault("nature-coast-06", "Coastline Mood", "Nature"),
  mkDefault("nature-fields-07", "Open Fields", "Nature"),
  mkDefault("nature-snow-08", "Snow Silence", "Nature"),
  mkDefault("nature-clouds-09", "Cloud Texture", "Nature"),
  mkDefault("nature-rocks-10", "Rocks + Waves", "Nature"),
  mkDefault("nature-fog-11", "Foggy Morning", "Nature"),
  mkDefault("nature-hills-12", "Hills & Wind", "Nature"),

  // AESTHETIC (general)
  mkDefault("aesthetic-film-01", "Film Aesthetic", "Aesthetic"),
  mkDefault("aesthetic-minimal-02", "Minimal Mood", "Aesthetic"),
  mkDefault("aesthetic-cozy-03", "Cozy Corner", "Aesthetic"),
  mkDefault("aesthetic-cinematic-04", "Cinematic Frame", "Aesthetic"),
  mkDefault("aesthetic-grain-05", "Soft Grain Look", "Aesthetic"),
  mkDefault("aesthetic-softlight-06", "Soft Light", "Aesthetic"),
  mkDefault("aesthetic-moodboard-07", "Moodboard Vibe", "Aesthetic"),
  mkDefault("aesthetic-window-08", "Window Light", "Aesthetic"),
  mkDefault("aesthetic-cafe-09", "Cafe Aesthetic", "Aesthetic"),
  mkDefault("aesthetic-cityblend-10", "City Aesthetic Blend", "Aesthetic"),
  mkDefault("aesthetic-neutral-11", "Neutral Aesthetic", "Aesthetic"),
  mkDefault("aesthetic-frames-12", "Frames & Shadows", "Aesthetic"),

  // FASHION (optional)
  mkDefault("fashion-portrait-01", "Fashion Portrait", "Fashion"),
  mkDefault("fashion-blazer-02", "Blazer Look", "Fashion"),
  mkDefault("fashion-coat-03", "Long Coat Style", "Fashion"),
  mkDefault("fashion-streetstyle-04", "Street Style", "Fashion"),
  mkDefault("fashion-editorial-05", "Editorial Mood", "Fashion"),
  mkDefault("fashion-minimal-06", "Minimal Outfit", "Fashion"),
];

/* ===================== STATE ===================== */
let photos = [];
let selectedId = null;
let query = "";

/* ===================== INIT ===================== */
renderNav();
renderGallery();

/* ===================== NAV ===================== */
homeBtn.addEventListener("click", () => scrollHome());

openUploadBtn.addEventListener("click", () => openModal(uploadModal, true));

resetBtn.addEventListener("click", () => {
  // HARD RESET: wipe saved gallery so defaults always come back
  const uploaded = getUploadedOnly(photos); // keep uploads (optional)

  localStorage.removeItem(LS_PHOTOS); // <-- this is the key fix

  query = "";
  searchInput.value = "";

  photos = [...DEFAULT_PHOTOS, ...uploaded]; // keep uploads; remove +uploaded if you want FULL wipe
  savePhotos();
  renderGallery();

  toastMsg("Reset done ✅");
});

function renderNav() {
  navActions.innerHTML = "";

  const home = mkBtn("Home", "btn ghost", () => scrollHome());
  const upload = mkBtn("Upload", "btn", () => openModal(uploadModal, true));

  const session = getSession();
  if (!session) {
    const login = mkBtn("Login", "btn ghost", () => openModal(loginModal, true));
    const signup = mkBtn("Sign Up", "btn ghost", () => openModal(signupModal, true));
    navActions.append(home, upload, login, signup);
  } else {
    const hi = document.createElement("span");
    hi.className = "btn ghost";
    hi.style.cursor = "default";
    hi.textContent = `Hi, ${session.name}`;

    const logout = mkBtn("Sign off", "btn ghost", () => {
      clearSession();
      renderNav();
      toastMsg("Signed off successfully ✅");
    });

    navActions.append(home, upload, hi, logout);
  }
}

function scrollHome() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===================== SEARCH ===================== */
searchInput.addEventListener("input", () => {
  query = searchInput.value.trim().toLowerCase();
  renderGallery();
});

/* ===================== GALLERY ===================== */
function renderGallery() {
  gallery.innerHTML = "";

  const filtered = photos.filter(p => {
    if (!query) return true;
    const t = (p.title || "").toLowerCase();
    const c = (p.category || "").toLowerCase();
    const s = (p.sourceName || "").toLowerCase();
    return t.includes(query) || c.includes(query) || s.includes(query);
  });

  emptyState.style.display = filtered.length ? "none" : "block";

  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "pin";
    card.dataset.id = p.id;

    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = p.src;
    img.alt = p.title || "Photo";

    img.onerror = () => {
      img.onerror = null;
      img.src = placeholderImage(p.title || "Image missing");
    };

    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.innerHTML = `
      <div>
        <div class="t">${escapeHtml(p.title || "Untitled")}</div>
        <div class="s">${escapeHtml(p.category || "—")} • ${escapeHtml(p.sourceName || "—")}</div>
      </div>
    `;

    card.append(img, overlay);
    card.addEventListener("click", () => openDetails(p.id));

    gallery.appendChild(card);
    requestAnimationFrame(() => card.classList.add("show"));
  });
}

/* ===================== DETAILS MODAL ===================== */
detailsBackHome.addEventListener("click", () => { openModal(detailsModal, false); scrollHome(); });

function openDetails(id) {
  const p = photos.find(x => x.id === id);
  if (!p) return;

  selectedId = id;

  detailsImg.style.display = "block";
  detailsImg.src = p.src;
  detailsImg.onerror = () => {
    detailsImg.onerror = null;
    detailsImg.src = placeholderImage(p.title || "Image missing");
  };

  detailsTitle.textContent = p.title || "Untitled";
  detailsCat.textContent = p.category || "—";

  editTitle.value = p.title || "";
  editCategory.value = p.category || "Street";

  detailsSource.textContent = p.sourceName || "—";
  detailsLink.href = p.sourceUrl || "#";

  detailsSize.textContent = (typeof p.fileSizeBytes === "number") ? formatBytes(p.fileSizeBytes) : "N/A";

  detailsRes.textContent = "Loading...";
  const temp = new Image();
  temp.src = p.src;
  temp.onload = () => detailsRes.textContent = `${temp.naturalWidth} × ${temp.naturalHeight}`;
  temp.onerror = () => detailsRes.textContent = "—";

  openModal(detailsModal, true);
}

copyLink.addEventListener("click", async () => {
  const p = photos.find(x => x.id === selectedId);
  if (!p) return;
  try {
    await navigator.clipboard.writeText(p.src);
    toastMsg("Link copied ✅");
  } catch {
    toastMsg("Copy failed ❌");
  }
});

deletePhoto.addEventListener("click", async () => {
  if (!selectedId) return;

  const selectedPhoto = photos.find(x => x.id === selectedId);
  if (!selectedPhoto) return;

  if (selectedPhoto.sourceName !== "Uploaded") {
    photos = photos.filter(x => x.id !== selectedId);
    savePhotos();
    renderGallery();
    openModal(detailsModal, false);
    toastMsg("Deleted ✅");
    return;
  }

  await fetch(`http://localhost:3000/api/photos/${selectedId}`, {
    method: "DELETE"
  });
  

  openModal(detailsModal, false);
  await loadPhotos();

  toastMsg("Deleted ✅");
});

updatePhoto.addEventListener("click", async () => {
  if (!selectedId) return;

  const selectedPhoto = photos.find(x => x.id === selectedId);
  if (!selectedPhoto) return;

  if (selectedPhoto.sourceName !== "Uploaded") {
    selectedPhoto.title = editTitle.value || selectedPhoto.title;
    selectedPhoto.category = editCategory.value || selectedPhoto.category;

    savePhotos();
    renderGallery();

    openModal(detailsModal, false);

    toastMsg("Updated demo photo ✅");
    return;
  }

  await fetch(`http://localhost:3000/api/photos/${selectedId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: editTitle.value,
      category: editCategory.value
    })
  });

  openModal(detailsModal, false);

  await loadPhotos();

  toastMsg("Updated successfully ✅");
});

/* ===================== AUTH ===================== */
goSignup.addEventListener("click", () => {
  openModal(loginModal, false);
  openModal(signupModal, true);
});
goLogin.addEventListener("click", () => {
  openModal(signupModal, false);
  openModal(loginModal, true);
});
loginBackHome.addEventListener("click", () => { openModal(loginModal, false); scrollHome(); });
signupBackHome.addEventListener("click", () => { openModal(signupModal, false); scrollHome(); });

loginSubmit.addEventListener("click", () => {
  loginStatus.textContent = "";
  const email = loginEmail.value.trim().toLowerCase();
  const pass = loginPassword.value;

  if (!email || !pass) return loginStatus.textContent = "Please fill email + password.";

  const users = loadUsers();
  const u = users.find(x => x.email === email && x.password === pass);
  if (!u) return loginStatus.textContent = "Invalid email or password.";

  setSession({ name: u.name, email: u.email });
  renderNav();
  openModal(loginModal, false);

  loginEmail.value = "";
  loginPassword.value = "";

  toastMsg("Login successful ✅");
});

signupSubmit.addEventListener("click", () => {
  signupStatus.textContent = "";

  const name = signupName.value.trim();
  const email = signupEmail.value.trim().toLowerCase();
  const pass = signupPassword.value;

  if (!name || !email || !pass) return signupStatus.textContent = "Please fill all fields.";
  if (pass.length < 6) return signupStatus.textContent = "Password must be at least 6 characters.";

  const users = loadUsers();
  if (users.some(x => x.email === email)) return signupStatus.textContent = "Email already exists. Try login.";

  users.push({ id: crypto.randomUUID(), name, email, password: pass });
  saveUsers(users);

  setSession({ name, email });
  renderNav();
  openModal(signupModal, false);

  signupName.value = "";
  signupEmail.value = "";
  signupPassword.value = "";

  toastMsg("Sign up successful ✅");
});

/* ===================== UPLOAD (NO PREVIEW) ===================== */
uploadBackHome.addEventListener("click", () => { openModal(uploadModal, false); scrollHome(); });

uploadFile.addEventListener("change", () => {
  uploadStatus.textContent = "";
  const f = uploadFile.files?.[0];
  chosenFile.textContent = f ? f.name : "None";
});

uploadSubmit.addEventListener("click", async () => {
  uploadStatus.textContent = "";

  const file = uploadFile.files[0];
  if (!file) return uploadStatus.textContent = "Choose a file first.";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("title", uploadTitle.value);
  formData.append("category", uploadCategory.value);

  await fetch("http://localhost:3000/api/photos", {
    method: "POST",
    body: formData
  });

  uploadFile.value = "";
  uploadTitle.value = "";
  chosenFile.textContent = "None";

  openModal(uploadModal, false);
  loadPhotos();

  toastMsg("Uploaded successfully ✅");
});

/* ===================== MODAL OPEN/CLOSE ===================== */
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-close");
    const el = document.getElementById(id);
    if (el) openModal(el, false);
  });
});

[loginModal, signupModal, uploadModal, detailsModal].forEach(m => {
  m.addEventListener("click", (e) => {
    if (e.target === m) openModal(m, false);
  });
});

function openModal(el, open) {
  if (open) {
    el.classList.add("show");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  } else {
    el.classList.remove("show");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

/* ===================== STORAGE HELPERS ===================== */
function loadUsers() {
  try { return JSON.parse(localStorage.getItem(LS_USERS)) || []; }
  catch { return []; }
}
function saveUsers(users) {
  localStorage.setItem(LS_USERS, JSON.stringify(users));
}
function getSession() {
  try { return JSON.parse(localStorage.getItem(LS_SESSION)) || null; }
  catch { return null; }
}
function setSession(session) {
  localStorage.setItem(LS_SESSION, JSON.stringify(session));
}
function clearSession() {
  localStorage.removeItem(LS_SESSION);
}

function normalizeBackendPhoto(photo) {
  if (!photo) return null;

  return {
    id: photo.id || crypto.randomUUID(),
    src: photo.src || photo.imageUrl || "",
    title: photo.title || "Untitled",
    category: photo.category || "General",
    sourceName: photo.sourceName || "Uploaded",
    sourceUrl: photo.sourceUrl || photo.imageUrl || photo.src || "#",
    fileSizeBytes: typeof photo.fileSizeBytes === "number" ? photo.fileSizeBytes : null,
    createdAt: photo.createdAt || Date.now()
  };
}

async function loadPhotos() {
  try {
    // always keep the free/default pictures
    let merged = [...DEFAULT_PHOTOS];

    const res = await fetch("http://localhost:3000/api/photos");
    const apiPhotos = await res.json();

    // normalize backend photos to the same shape used by frontend
    const uploaded = (Array.isArray(apiPhotos) ? apiPhotos : []).map(p => ({
      id: p.id,
      src: p.src || p.imageUrl || p.url || "",
      title: p.title || "Untitled",
      category: p.category || "Uploaded",
      sourceName: p.sourceName || "Uploaded",
      sourceUrl: p.sourceUrl || (p.src || p.imageUrl || p.url || "#"),
      fileSizeBytes: typeof p.fileSizeBytes === "number" ? p.fileSizeBytes : null,
      createdAt: p.createdAt || Date.now()
    }));

    photos = [...merged, ...uploaded];
    savePhotos();
    renderGallery();
  } catch (err) {
    console.error("API error", err);

    // fallback so free pictures still show even if backend fails
    photos = [...DEFAULT_PHOTOS];
    savePhotos();
    renderGallery();
  }
}
function savePhotos() {
  localStorage.setItem(LS_PHOTOS, JSON.stringify(photos));
}
function getUploadedOnly(list) {
  return (list || []).filter(p => p.sourceName === "Uploaded");
}

/* ===================== UI HELPERS ===================== */
function mkBtn(text, cls, onClick) {
  const b = document.createElement("button");
  b.className = cls;
  b.textContent = text;
  b.addEventListener("click", onClick);
  return b;
}

function toastMsg(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 1600);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function formatBytes(bytes) {
  const sizes = ["B","KB","MB","GB"];
  let i = 0, n = bytes;
  while (n >= 1024 && i < sizes.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
}

function placeholderImage(text) {
  const t = encodeURIComponent((text || "Image").slice(0, 26));
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1b1c22"/>
          <stop offset="1" stop-color="#0f1117"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <circle cx="120" cy="120" r="50" fill="#E60023" opacity=".35"/>
      <text x="60" y="420" fill="rgba(246,247,255,.85)" font-family="Arial" font-size="46" font-weight="700">${t}</text>
      <text x="60" y="480" fill="rgba(246,247,255,.55)" font-family="Arial" font-size="24">Image unavailable</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}


/* override init */
loadPhotos();