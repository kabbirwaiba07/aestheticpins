// script.js

/* ===================== CONFIG ===================== */
const API_BASE = "https://aestheticpins-api-bgdmh0gjhyh7avg3.switzerlandnorth-01.azurewebsites.net";

/* ===================== STORAGE KEYS ===================== */
const LS_SESSION = "vp_session_v1";
const LS_PHOTOS  = "vp_photos_v1";

/* ===================== ELEMENTS ===================== */
const toast        = document.getElementById("toast");
const homeBtn      = document.getElementById("homeBtn");
const navActions   = document.getElementById("navActions");
const searchInput  = document.getElementById("searchInput");
const gallery      = document.getElementById("gallery");
const emptyState   = document.getElementById("emptyState");
const openUploadBtn = document.getElementById("openUploadBtn");
const resetBtn     = document.getElementById("resetBtn");

/* ===================== MODALS ===================== */
const loginModal   = document.getElementById("loginModal");
const signupModal  = document.getElementById("signupModal");
const uploadModal  = document.getElementById("uploadModal");
const detailsModal = document.getElementById("detailsModal");

/* ===================== LOGIN ===================== */
const loginEmail    = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginSubmit   = document.getElementById("loginSubmit");
const loginStatus   = document.getElementById("loginStatus");
const goSignup      = document.getElementById("goSignup");
const loginBackHome = document.getElementById("loginBackHome");

/* ===================== SIGNUP ===================== */
const signupName     = document.getElementById("signupName");
const signupEmail    = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupSubmit   = document.getElementById("signupSubmit");
const signupStatus   = document.getElementById("signupStatus");
const goLogin        = document.getElementById("goLogin");
const signupBackHome = document.getElementById("signupBackHome");

/* ===================== UPLOAD ===================== */
const uploadFile     = document.getElementById("uploadFile");
const chosenFile     = document.getElementById("chosenFile");
const uploadTitle    = document.getElementById("uploadTitle");
const uploadCategory = document.getElementById("uploadCategory");
const uploadSubmit   = document.getElementById("uploadSubmit");
const uploadStatus   = document.getElementById("uploadStatus");
const uploadBackHome = document.getElementById("uploadBackHome");

/* ===================== DETAILS ===================== */
const detailsImg      = document.getElementById("detailsImg");
const detailsTitle    = document.getElementById("detailsTitle");
const detailsRes      = document.getElementById("detailsRes");
const detailsSize     = document.getElementById("detailsSize");
const detailsCat      = document.getElementById("detailsCat");
const detailsSource   = document.getElementById("detailsSource");
const detailsLink     = document.getElementById("detailsLink");
const detailsBackHome = document.getElementById("detailsBackHome");
const copyLink        = document.getElementById("copyLink");
const deletePhoto     = document.getElementById("deletePhoto");
const updatePhoto     = document.getElementById("updatePhoto");
const editTitle       = document.getElementById("editTitle");
const editCategory    = document.getElementById("editCategory");

/* ===================== DEFAULT IMAGES ===================== */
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
    userId: null,       // no owner — no one can edit/delete these via API
    username: null,
    createdAt: Date.now()
  };
}

const DEFAULT_PHOTOS = [
  // CITY
  mkDefault("city-london-01",    "London City Mood",         "City"),
  mkDefault("city-paris-02",     "Paris City View",          "City"),
  mkDefault("city-rome-03",      "Rome Warm City",           "City"),
  mkDefault("city-amsterdam-04", "Amsterdam Canal City",     "City"),
  mkDefault("city-berlin-05",    "Berlin Night City",        "City"),
  mkDefault("city-stockholm-06", "Stockholm Clean City",     "City"),
  mkDefault("city-barcelona-07", "Barcelona City Texture",   "City"),
  mkDefault("city-prague-08",    "Prague Old City",          "City"),
  mkDefault("city-vienna-09",    "Vienna Architecture",      "City"),
  mkDefault("city-milan-10",     "Milan City Style",         "City"),
  mkDefault("city-lisbon-11",    "Lisbon City Light",        "City"),
  mkDefault("city-copenhagen-12","Copenhagen City Mood",     "City"),
  mkDefault("city-zurich-13",    "Zurich City Calm",         "City"),
  mkDefault("city-florence-14",  "Florence City Warmth",     "City"),
  // STREET
  mkDefault("street-rain-01",    "Rainy Street Reflection",  "Street"),
  mkDefault("street-night-02",   "Night Street Lights",      "Street"),
  mkDefault("street-cross-03",   "Crosswalk Mood",           "Street"),
  mkDefault("street-alley-04",   "Alley Aesthetic",          "Street"),
  mkDefault("street-cafe-05",    "Café Street Vibe",         "Street"),
  mkDefault("street-neon-06",    "Neon Street Mood",         "Street"),
  mkDefault("street-shadow-07",  "Shadow + Light",           "Street"),
  mkDefault("street-vintage-08", "Vintage Street Look",      "Street"),
  mkDefault("street-tram-09",    "Tram Street Moment",       "Street"),
  mkDefault("street-bokeh-10",   "Bokeh Street Night",       "Street"),
  mkDefault("street-walk-11",    "City Walk",                "Street"),
  mkDefault("street-corners-12", "Street Corners",           "Street"),
  mkDefault("street-pavement-13","Pavement Aesthetic",       "Street"),
  mkDefault("street-window-14",  "Window Street Light",      "Street"),
  // NATURE
  mkDefault("nature-mountain-01","Mountain View",            "Nature"),
  mkDefault("nature-sea-02",     "Sea Horizon",              "Nature"),
  mkDefault("nature-sky-03",     "Big Sky",                  "Nature"),
  mkDefault("nature-lake-04",    "Lake Calm",                "Nature"),
  mkDefault("nature-sunset-05",  "Sunset Glow",              "Nature"),
  mkDefault("nature-coast-06",   "Coastline Mood",           "Nature"),
  mkDefault("nature-fields-07",  "Open Fields",              "Nature"),
  mkDefault("nature-snow-08",    "Snow Silence",             "Nature"),
  mkDefault("nature-clouds-09",  "Cloud Texture",            "Nature"),
  mkDefault("nature-rocks-10",   "Rocks + Waves",            "Nature"),
  mkDefault("nature-fog-11",     "Foggy Morning",            "Nature"),
  mkDefault("nature-hills-12",   "Hills & Wind",             "Nature"),
  // AESTHETIC
  mkDefault("aesthetic-film-01",      "Film Aesthetic",           "Aesthetic"),
  mkDefault("aesthetic-minimal-02",   "Minimal Mood",             "Aesthetic"),
  mkDefault("aesthetic-cozy-03",      "Cozy Corner",              "Aesthetic"),
  mkDefault("aesthetic-cinematic-04", "Cinematic Frame",          "Aesthetic"),
  mkDefault("aesthetic-grain-05",     "Soft Grain Look",          "Aesthetic"),
  mkDefault("aesthetic-softlight-06", "Soft Light",               "Aesthetic"),
  mkDefault("aesthetic-moodboard-07", "Moodboard Vibe",           "Aesthetic"),
  mkDefault("aesthetic-window-08",    "Window Light",             "Aesthetic"),
  mkDefault("aesthetic-cafe-09",      "Cafe Aesthetic",           "Aesthetic"),
  mkDefault("aesthetic-cityblend-10", "City Aesthetic Blend",     "Aesthetic"),
  mkDefault("aesthetic-neutral-11",   "Neutral Aesthetic",        "Aesthetic"),
  mkDefault("aesthetic-frames-12",    "Frames & Shadows",         "Aesthetic"),
  // FASHION
  mkDefault("fashion-portrait-01",    "Fashion Portrait",         "Fashion"),
  mkDefault("fashion-blazer-02",      "Blazer Look",              "Fashion"),
  mkDefault("fashion-coat-03",        "Long Coat Style",          "Fashion"),
  mkDefault("fashion-streetstyle-04", "Street Style",             "Fashion"),
  mkDefault("fashion-editorial-05",   "Editorial Mood",           "Fashion"),
  mkDefault("fashion-minimal-06",     "Minimal Outfit",           "Fashion"),
];

/* ===================== STATE ===================== */
let photos     = [];
let selectedId = null;
let query      = "";

/* ===================== INIT ===================== */
renderNav();
loadPhotos();

/* ===================== NAV ===================== */
homeBtn.addEventListener("click", () => scrollHome());

openUploadBtn.addEventListener("click", () => {
  if (!getSession()) {
    toastMsg("Please login to upload photos.");
    openModal(loginModal, true);
    return;
  }
  openModal(uploadModal, true);
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem(LS_PHOTOS);
  query = "";
  searchInput.value = "";
  loadPhotos();
  toastMsg("Reset done ✅");
});

function renderNav() {
  navActions.innerHTML = "";

  const home = mkBtn("Home", "btn ghost", () => scrollHome());

  const upload = mkBtn("Upload", "btn", () => {
    if (!getSession()) {
      toastMsg("Please login to upload photos.");
      openModal(loginModal, true);
      return;
    }
    openModal(uploadModal, true);
  });

  const session = getSession();

  if (!session) {
    const login = mkBtn("Login", "btn ghost", () => openModal(loginModal, true));
    const signup = mkBtn("Sign Up", "btn ghost", () => openModal(signupModal, true));
    navActions.append(home, upload, login, signup);
  } else {
    const hi = document.createElement("span");
    hi.className = "btn ghost";
    hi.style.cursor = "default";
    hi.textContent = `Hi, ${session.user?.name || session.user?.username || "User"}`;

    const logout = mkBtn("Sign off", "btn ghost", () => {
      clearSession();
      renderNav();
      toastMsg("Signed off ✅");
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
    const t = (p.title    || "").toLowerCase();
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
        <div class="t">${escapeHtml(p.title    || "Untitled")}</div>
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
detailsBackHome.addEventListener("click", () => {
  openModal(detailsModal, false);
  scrollHome();
});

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

  detailsTitle.textContent = p.title    || "Untitled";
  detailsCat.textContent   = p.category || "—";
  detailsSource.textContent = p.sourceName || "—";
  detailsLink.href          = p.sourceUrl  || "#";
  detailsSize.textContent   = (typeof p.fileSizeBytes === "number")
    ? formatBytes(p.fileSizeBytes) : "N/A";

  editTitle.value    = p.title    || "";
  editCategory.value = p.category || "Street";

  detailsRes.textContent = "Loading...";
  const temp = new Image();
  temp.src = p.src;
  temp.onload  = () => detailsRes.textContent = `${temp.naturalWidth} × ${temp.naturalHeight}`;
  temp.onerror = () => detailsRes.textContent = "—";

  // ── Ownership check ──────────────────────────────────────────────────────
  // Edit / Delete buttons are only visible if:
  //   • the user is logged in, AND
  //   • this photo was uploaded by them (userId matches)
  const session   = getSession();
  const isOwner   = session && p.userId && p.userId === session.user.id;

  // Show or hide the edit/delete controls
  const ownerControls = document.getElementById("ownerControls");
  if (ownerControls) {
    ownerControls.style.display = isOwner ? "" : "none";
  } else {
    // Fallback: toggle individual buttons if ownerControls wrapper doesn't exist
    if (deletePhoto) deletePhoto.style.display = isOwner ? "" : "none";
    if (updatePhoto) updatePhoto.style.display = isOwner ? "" : "none";
    if (editTitle)   editTitle.closest && editTitle.closest(".edit-row")
      ? editTitle.closest(".edit-row").style.display = isOwner ? "" : "none"
      : (editTitle.style.display = isOwner ? "" : "none");
    if (editCategory) editCategory.style.display = isOwner ? "" : "none";
  }
  // ─────────────────────────────────────────────────────────────────────────

  openModal(detailsModal, true);
}

/* ── Copy link ── */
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

/* ── Delete ── */
deletePhoto.addEventListener("click", async () => {
  if (!selectedId) return;

  const session = getSession();
  if (!session) {
    toastMsg("Please login first.");
    openModal(detailsModal, false);
    openModal(loginModal, true);
    return;
  }

  const photo = photos.find(x => x.id === selectedId);
  if (!photo) return;

  // Default / demo photo — just remove from local list
  if (photo.sourceName !== "Uploaded") {
    photos = photos.filter(x => x.id !== selectedId);
    savePhotos();
    renderGallery();
    openModal(detailsModal, false);
    toastMsg("Removed ✅");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/photos/${selectedId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${session.token}` }
    });

    if (!res.ok) {
      const data = await res.json();
      toastMsg(data.error || "Delete failed ❌");
      return;
    }

    openModal(detailsModal, false);
    await loadPhotos();
    toastMsg("Deleted ✅");
  } catch (err) {
    console.error(err);
    toastMsg("Server error ❌");
  }
});

/* ── Update ── */
updatePhoto.addEventListener("click", async () => {
  if (!selectedId) return;

  const session = getSession();
  if (!session) {
    toastMsg("Please login first.");
    openModal(detailsModal, false);
    openModal(loginModal, true);
    return;
  }

  const photo = photos.find(x => x.id === selectedId);
  if (!photo) return;

  // Default / demo photo — update locally only
  if (photo.sourceName !== "Uploaded") {
    photo.title    = editTitle.value    || photo.title;
    photo.category = editCategory.value || photo.category;
    savePhotos();
    renderGallery();
    openModal(detailsModal, false);
    toastMsg("Updated demo photo ✅");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/photos/${selectedId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.token}`
      },
      body: JSON.stringify({
        title:    editTitle.value,
        category: editCategory.value
      })
    });

    if (!res.ok) {
      const data = await res.json();
      toastMsg(data.error || "Update failed ❌");
      return;
    }

    openModal(detailsModal, false);
    await loadPhotos();
    toastMsg("Updated ✅");
  } catch (err) {
    console.error(err);
    toastMsg("Server error ❌");
  }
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
loginBackHome.addEventListener("click",  () => { openModal(loginModal,  false); scrollHome(); });
signupBackHome.addEventListener("click", () => { openModal(signupModal, false); scrollHome(); });

loginSubmit.addEventListener("click", async () => {
  loginStatus.textContent = "";

  const username = loginEmail.value.trim().toLowerCase();
  const password = loginPassword.value;

  if (!username || !password) {
    loginStatus.textContent = "Please fill in email and password.";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      loginStatus.textContent = data.error || "Login failed";
      return;
    }

    setSession({ token: data.token, user: data.user });

    renderNav();
    openModal(loginModal, false);

    loginEmail.value = "";
    loginPassword.value = "";

    toastMsg("Logged in ✅");
  } catch (err) {
    console.error(err);
    loginStatus.textContent = "Server error. Is the backend running?";
  }
});

signupSubmit.addEventListener("click", async () => {
  signupStatus.textContent = "";

  const name = signupName.value.trim();
  const username = signupEmail.value.trim().toLowerCase();
  const password = signupPassword.value;

  if (!name || !username || !password) {
    signupStatus.textContent = "Please fill in name, email and password.";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      signupStatus.textContent = data.error || "Signup failed";
      return;
    }

    toastMsg("Account created ✅ — please login");

    signupName.value = "";
    signupEmail.value = "";
    signupPassword.value = "";

    openModal(signupModal, false);
    openModal(loginModal, true);
  } catch (err) {
    console.error(err);
    signupStatus.textContent = "Server error. Is the backend running?";
  }
});

/* ===================== UPLOAD ===================== */
uploadBackHome.addEventListener("click", () => { openModal(uploadModal, false); scrollHome(); });

uploadFile.addEventListener("change", () => {
  uploadStatus.textContent = "";
  const f = uploadFile.files?.[0];
  chosenFile.textContent = f ? f.name : "None";
});

uploadSubmit.addEventListener("click", async () => {
  uploadStatus.textContent = "";

  const session = getSession();
  if (!session) {
    uploadStatus.textContent = "Please login first.";
    return;
  }

  const file = uploadFile.files[0];
  if (!file) {
    uploadStatus.textContent = "Choose a file first.";
    return;
  }

  const formData = new FormData();
  formData.append("file",     file);
  formData.append("title",    uploadTitle.value);
  formData.append("category", uploadCategory.value);

  try {
    const res = await fetch(`${API_BASE}/api/photos`, {
      method: "POST",
      headers: { Authorization: `Bearer ${session.token}` },
      body: formData
    });

    if (!res.ok) {
      const data = await res.json();
      uploadStatus.textContent = data.error || "Upload failed";
      return;
    }

    uploadFile.value       = "";
    uploadTitle.value      = "";
    chosenFile.textContent = "None";
    openModal(uploadModal, false);
    await loadPhotos();
    toastMsg("Uploaded ✅");
  } catch (err) {
    console.error(err);
    uploadStatus.textContent = "Server error ❌";
  }
});

/* ===================== MODAL HELPERS ===================== */
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.getAttribute("data-close"));
    if (el) openModal(el, false);
  });
});

[loginModal, signupModal, uploadModal, detailsModal].forEach(m => {
  m?.addEventListener("click", e => { if (e.target === m) openModal(m, false); });
});

function openModal(el, open) {
  if (!el) return;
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

/* ===================== SESSION HELPERS ===================== */
function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(LS_SESSION));

    if (!session || !session.token || !session.user) {
      localStorage.removeItem(LS_SESSION);
      return null;
    }

    return session;
  } catch {
    localStorage.removeItem(LS_SESSION);
    return null;
  }
}
function setSession(s)  { localStorage.setItem(LS_SESSION, JSON.stringify(s)); }
function clearSession() { localStorage.removeItem(LS_SESSION); }

/* ===================== PHOTO LOAD / SAVE ===================== */
async function loadPhotos() {
  try {
    const res      = await fetch(`${API_BASE}/api/photos`);
    const apiPhotos = await res.json();

    const uploaded = (Array.isArray(apiPhotos) ? apiPhotos : []).map(p => ({
      id:            p.id,
      src:           p.imageUrl || p.src || "",
      title:         p.title    || "Untitled",
      category:      p.category || "General",
      sourceName:    "Uploaded",
      sourceUrl:     p.imageUrl || p.src || "#",
      fileSizeBytes: typeof p.fileSizeBytes === "number" ? p.fileSizeBytes : null,
      userId:        p.userId   || null,   // ← needed for ownership check
      username:      p.username || null,
      createdAt:     p.createdAt || Date.now()
    }));

    photos = [...DEFAULT_PHOTOS, ...uploaded];
    savePhotos();
    renderGallery();
  } catch (err) {
    console.error("API error — showing defaults only", err);
    photos = [...DEFAULT_PHOTOS];
    savePhotos();
    renderGallery();
  }
}

function savePhotos() {
  localStorage.setItem(LS_PHOTOS, JSON.stringify(photos));
}

/* ===================== UI HELPERS ===================== */
function mkBtn(text, cls, onClick) {
  const b = document.createElement("button");
  b.className   = cls;
  b.textContent = text;
  b.addEventListener("click", onClick);
  return b;
}

function toastMsg(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 1800);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&",  "&amp;")
    .replaceAll("<",  "&lt;")
    .replaceAll(">",  "&gt;")
    .replaceAll('"',  "&quot;")
    .replaceAll("'",  "&#039;");
}

function formatBytes(bytes) {
  const sizes = ["B","KB","MB","GB"];
  let i = 0, n = bytes;
  while (n >= 1024 && i < sizes.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
}

function placeholderImage(text) {
  const t = encodeURIComponent((text || "Image").slice(0, 26));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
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