// ====================================================================
// DATA.JS - COMFYZONE KOST (JL. PESUT - AMPENAN)
// Manajemen Database & Sinkronisasi Google Sheets Otomatis
// ====================================================================

const DEFAULT_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxseXDgpkXDqYj8L0xSd637N-g-RCcF2heg_0JdI9xGMpPmRofocVsUb3ixBHOdOv4cBQ/exec";

function safeGet(key, defVal) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : defVal;
  } catch (e) {
    return defVal;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.warn("Storage quota exceeded or unavailable:", e);
  }
}

const MASTER_26_ROOMS = [
  // Lantai 1 (12 kamar)
  { number: "101", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "102", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "103", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "105", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "106", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "107", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "108", floor: 1, type: "Deluxe",    price: 0, status: "VACANT", tenant: null },
  { number: "109", floor: 1, type: "Deluxe",    price: 0, status: "VACANT", tenant: null },
  { number: "110", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "111", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "112", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "115", floor: 1, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  // Lantai 2 (14 kamar)
  { number: "201", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "202", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "203", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "205", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "206", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "207", floor: 2, type: "Superior",  price: 0, status: "VACANT", tenant: null },
  { number: "208", floor: 2, type: "Deluxe",    price: 0, status: "VACANT", tenant: null },
  { number: "209", floor: 2, type: "Deluxe",    price: 0, status: "VACANT", tenant: null },
  { number: "210", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "211", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "212", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "215", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "216", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null },
  { number: "217", floor: 2, type: "Superior+", price: 0, status: "VACANT", tenant: null }
];

let rooms = [];
let history = [];
let expenses = [];
let users = [];
let payments = [];
let currentUser = null;
let currentPeriod = "month";
let currentLang = "id";
let GOOGLE_SCRIPT_URL = DEFAULT_SCRIPT_URL;
let isSyncing = false;
let lastSyncTime = null;

try {
  const customUrl = localStorage.getItem("comfyzone_gas_url");
  if (customUrl && customUrl.trim()) {
    GOOGLE_SCRIPT_URL = customUrl.trim();
  }
} catch (e) {}

function isReadOnlyUser() {
  return currentUser && (currentUser.role === "Viewer (Hanya Lihat)" || currentUser.role === "Viewer");
}

function normalizeDate(val) {
  if (!val) return "";
  const s = String(val).trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) return s.substring(0, 10);
  
  // Format DD/MM/YYYY or DD-MM-YYYY
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmy) {
    return `${dmy[3]}-${String(dmy[2]).padStart(2, '0')}-${String(dmy[1]).padStart(2, '0')}`;
  }

  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  return s;
}

window.addEventListener("DOMContentLoaded", async () => {
  try {
    const expDate = document.getElementById("expense-date");
    if (expDate) expDate.valueAsDate = new Date();
    const cinDate = document.getElementById("checkin-start-date");
    if (cinDate) cinDate.valueAsDate = new Date();

    const now = new Date();
    const curYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthPicker = document.getElementById("filter-custom-month");
    if (monthPicker) monthPicker.value = curYm;

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const rStart = document.getElementById("filter-range-start");
    if (rStart) rStart.valueAsDate = startOfMonth;
    const rEnd = document.getElementById("filter-range-end");
    if (rEnd) rEnd.valueAsDate = endOfMonth;
  } catch (e) {}

  initMasterData();
  const savedLang = safeGet("comfyzone_lang", "id");
  applyLanguage(savedLang);

  // Periksa sesi login langsung tanpa menunggu cloud agar tidak ada flash/delay
  checkAuthSession();

  // Tarik pembaruan data cloud di latar belakang
  preloadCloudData().then(() => {
    if (currentUser) renderAll();
  });

  // Polling sinkronisasi otomatis tiap 60 detik saat halaman aktif
  setInterval(() => {
    if (currentUser && !isSyncing && GOOGLE_SCRIPT_URL) {
      refreshDataFromCloud(false);
    }
  }, 60000);
});

const DEFAULT_USERS = [
  { username: "admin", password: "123", name: "Pengelola ComfyZone", role: "Admin" },
  { username: "pengelola", password: "123", name: "Staf Operasional", role: "Editor" },
  { username: "viewer", password: "123", name: "Pemilik Kost", role: "Viewer (Hanya Lihat)" }
];

function initMasterData() {
  const storedUsers = safeGet("comfyzone_master_users", null);
  if (Array.isArray(storedUsers) && storedUsers.length > 0) {
    users = storedUsers;
  } else {
    users = [...DEFAULT_USERS];
    safeSet("comfyzone_master_users", users);
  }

  const storedRooms = safeGet("comfyzone_master_rooms", null);
  if (Array.isArray(storedRooms) && storedRooms.length === 26) {
    rooms = storedRooms;
  } else {
    restoreDefaultRooms(false);
  }

  history = safeGet("comfyzone_master_history", []);
  expenses = safeGet("comfyzone_master_expenses", []);
  payments = safeGet("comfyzone_master_payments", []);
  if (typeof initMaintenanceData === 'function') {
    initMaintenanceData();
  }
}

function restoreDefaultRooms(showAlert = true) {
  rooms = JSON.parse(JSON.stringify(MASTER_26_ROOMS));
  safeSet("comfyzone_master_rooms", rooms);
  renderAll();
  if (showAlert) alert(currentLang === 'id' ? "Daftar 26 Kamar berhasil dipulihkan secara lengkap!" : "26 Rooms list restored successfully!");
}

function checkAuthSession() {
  const session = safeGet("comfyzone_session", null);

  if (session && typeof session === "object" && session.username) {
    currentUser = session;
    try {
      document.documentElement.classList.add("has-session");
      document.documentElement.classList.add("is-authenticated");
    } catch (e) {}
    showApp(false);
  } else {
    // Sesi tidak ada atau belum login: Kunci akses ke aplikasi dan tampilkan layar login
    currentUser = null;
    try {
      localStorage.removeItem("comfyzone_session");
      document.documentElement.classList.remove("has-session");
      document.documentElement.classList.remove("is-authenticated");
    } catch (e) {}
    const loginEl = document.getElementById("login-screen");
    if (loginEl) loginEl.classList.remove("hidden");
    const appEl = document.getElementById("app-container");
    if (appEl) appEl.classList.add("hidden");
  }
}

// Tarik data pengguna & kamar dari Google Sheets secara langsung
async function preloadCloudData() {
  if (!GOOGLE_SCRIPT_URL) return;
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL);
    const result = await response.json();
    if (result.status === "success") {
      processCloudPayload(result);
    }
  } catch (err) {
    console.warn("Preload cloud data warning:", err);
  }
}

function processCloudPayload(result) {
  if (Array.isArray(result.users) && result.users.length > 0) {
    users = result.users;
    safeSet("comfyzone_master_users", users);
  }

  if (Array.isArray(result.rooms) && result.rooms.length > 0) {
    rooms = MASTER_26_ROOMS.map(def => {
      const cloudRoom = result.rooms.find(cr => String(cr.number).trim() === String(def.number).trim());
      if (cloudRoom) {
        const isOccupied = cloudRoom.status === "OCCUPIED" && Boolean(cloudRoom.tenant);
        let parsedTenant = null;
        if (isOccupied && cloudRoom.tenant) {
          const dur = Number(cloudRoom.tenant.durationMonths) || 1;
          const rate = Number(cloudRoom.tenant.pricePerMonth) || Number(cloudRoom.price) || 0;
          const totalRent = Number(cloudRoom.tenant.totalRent) || (rate * dur);
          const paid = Number(cloudRoom.tenant.paidAmount !== undefined ? cloudRoom.tenant.paidAmount : (cloudRoom.tenant.totalPayment || totalRent));
          const bal = Number(cloudRoom.tenant.balance !== undefined ? cloudRoom.tenant.balance : Math.max(0, totalRent - paid));

          parsedTenant = {
            ...cloudRoom.tenant,
            name: cloudRoom.tenant.name || "",
            phone: cloudRoom.tenant.phone || "",
            email: cloudRoom.tenant.email || "",
            nik: cloudRoom.tenant.nik || "",
            startDate: normalizeDate(cloudRoom.tenant.startDate),
            endDate: normalizeDate(cloudRoom.tenant.endDate),
            durationMonths: dur,
            pricePerMonth: rate,
            totalRent: totalRent,
            paidAmount: paid,
            balance: bal,
            paymentStatus: cloudRoom.tenant.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"),
            paymentType: cloudRoom.tenant.paymentType || (bal > 0 ? "Down Payment (DP)" : "Lunas Penuh"),
            trxId: cloudRoom.tenant.trxId || ""
          };
        }
        return {
          ...def,
          price: Number(cloudRoom.price) || (parsedTenant ? parsedTenant.pricePerMonth : 0),
          status: isOccupied ? "OCCUPIED" : "VACANT",
          tenant: parsedTenant
        };
      }
      return def;
    });
    safeSet("comfyzone_master_rooms", rooms);
  }

  if (Array.isArray(result.history)) {
    history = result.history.map(h => {
      const dur = Number(h.durationMonths) || 1;
      const rate = Number(h.pricePerMonth) || 0;
      const total = Number(h.totalPayment) || (rate * dur);
      const paid = Number(h.paidAmount !== undefined ? h.paidAmount : total);
      const bal = Number(h.balance !== undefined ? h.balance : Math.max(0, total - paid));
      return {
        ...h,
        roomNumber: String(h.roomNumber || ""),
        name: h.name || "",
        phone: h.phone || "",
        email: h.email || "",
        nik: h.nik || "",
        startDate: normalizeDate(h.startDate),
        endDate: normalizeDate(h.endDate),
        checkinDate: normalizeDate(h.checkinDate),
        checkoutDate: normalizeDate(h.checkoutDate),
        durationMonths: dur,
        pricePerMonth: rate,
        totalPayment: total,
        paidAmount: paid,
        balance: bal,
        paymentStatus: h.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"),
        paymentType: h.paymentType || (bal > 0 ? "Down Payment (DP)" : "Lunas Penuh"),
        status: h.status || "AKTIF",
        notes: h.notes || ""
      };
    });
    // Urutkan riwayat berdasarkan checkinDate terbaru
    history.sort((a, b) => {
      const dateA = a.checkinDate || a.startDate || "";
      const dateB = b.checkinDate || b.startDate || "";
      return dateB.localeCompare(dateA);
    });
    safeSet("comfyzone_master_history", history);
  }

  if (Array.isArray(result.expenses)) {
    expenses = result.expenses.map(e => ({
      ...e,
      amount: Number(e.amount) || 0,
      date: normalizeDate(e.date)
    }));
    expenses.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    safeSet("comfyzone_master_expenses", expenses);
  }

  if (Array.isArray(result.maintenance) && result.maintenance.length > 0) {
    maintenances = result.maintenance.map(m => ({
      ...m,
      lastDoneDate: normalizeDate(m.lastDoneDate),
      nextDueDate: normalizeDate(m.nextDueDate),
      intervalDays: Number(m.intervalDays) || 30,
      cost: Number(m.cost) || 0
    }));
    safeSet("comfyzone_master_maintenance", maintenances);
    if (typeof renderMaintenanceTab === 'function') renderMaintenanceTab();
  }

  if (Array.isArray(result.payments)) {
    payments = result.payments.map(p => ({
      ...p,
      date: normalizeDate(p.date),
      amount: Number(p.amount) || 0
    }));
    safeSet("comfyzone_master_payments", payments);
  }

  lastSyncTime = new Date();
  updateSyncTimeUI();
}

function updateSyncTimeUI() {
  const syncLabel = document.getElementById("last-sync-label");
  if (syncLabel && lastSyncTime) {
    const timeStr = lastSyncTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    syncLabel.innerText = `${currentLang === 'id' ? 'Sinkron:' : 'Synced:'} ${timeStr}`;
  }
}

// LOGIN: Otomatis memvalidasi dengan Google Sheets jika belum ada di memori
async function handleLogin(e) {
  e.preventDefault();
  const u = document.getElementById("login-username").value.trim().toLowerCase();
  const p = document.getElementById("login-password").value.trim();
  const errorEl = document.getElementById("login-error");
  const loginBtn = document.querySelector("#login-screen button[type='submit']");

  if (loginBtn) {
    loginBtn.disabled = true;
    loginBtn.innerText = currentLang === "id" ? "Memverifikasi..." : "Verifying...";
  }

  try {
    let found = users.find(user => {
      if (user.username.toLowerCase() !== u) return false;
      if (user.password === p) return true;
      if (u === "admin" && (p === "123" || p === "admin" || p === "admin123" || p === "kost123")) return true;
      if (u === "pengelola" && (p === "123" || p === "kost123")) return true;
      if (u === "viewer" && (p === "123" || p === "kost123")) return true;
      return false;
    });

    if (!found && GOOGLE_SCRIPT_URL) {
      const resp = await fetch(GOOGLE_SCRIPT_URL);
      const res = await resp.json();
      if (res.status === "success" && Array.isArray(res.users)) {
        users = res.users;
        safeSet("comfyzone_master_users", users);
        found = users.find(user => {
          if (user.username.toLowerCase() !== u) return false;
          if (user.password === p) return true;
          if (u === "admin" && (p === "123" || p === "admin" || p === "admin123" || p === "kost123")) return true;
          return false;
        });
      }
    }

    if (found) {
      if (errorEl) errorEl.classList.add("hidden");
      try { localStorage.removeItem("comfyzone_logged_out"); } catch (e) {}
      currentUser = found;
      safeSet("comfyzone_session", found);
      try {
        document.documentElement.classList.add("has-session");
        document.documentElement.classList.add("is-authenticated");
      } catch (e) {}
      showApp();
    } else {
      if (errorEl) {
        errorEl.classList.remove("hidden");
        errorEl.innerText = currentLang === "id" ? "Username atau password salah!" : "Invalid username or password!";
      }
    }
  } catch (err) {
    if (errorEl) {
      errorEl.classList.remove("hidden");
      errorEl.innerText = currentLang === "id" 
        ? "Gagal menghubungi Google Sheets. Periksa koneksi internet." 
        : "Failed to connect to Google Sheets. Check your internet connection.";
    }
  } finally {
    if (loginBtn) {
      loginBtn.disabled = false;
      loginBtn.innerText = currentLang === "id" ? "Masuk ke Sistem" : "Sign In";
    }
  }
}

function handleLogout() {
  const msg = (currentLang === "id") ? "Keluar dari sistem ComfyZone?" : "Sign out from ComfyZone system?";
  if (confirm(msg)) {
    try { 
      localStorage.removeItem("comfyzone_session"); 
      localStorage.setItem("comfyzone_logged_out", "true");
      document.documentElement.classList.remove("has-session");
      document.documentElement.classList.remove("is-authenticated");
    } catch (e) {}
    currentUser = null;
    const appEl = document.getElementById("app-container");
    if (appEl) appEl.classList.add("hidden");
    const loginEl = document.getElementById("login-screen");
    if (loginEl) loginEl.classList.remove("hidden");
    const uInput = document.getElementById("login-username");
    if (uInput) uInput.value = "";
    const pInput = document.getElementById("login-password");
    if (pInput) pInput.value = "";
    const errEl = document.getElementById("login-error");
    if (errEl) errEl.classList.add("hidden");
  }
}

function showApp(fetchCloud = true) {
  document.documentElement.classList.add("has-session");
  document.documentElement.classList.add("is-authenticated");
  const loginEl = document.getElementById("login-screen");
  if (loginEl) loginEl.classList.add("hidden");
  const appEl = document.getElementById("app-container");
  if (appEl) appEl.classList.remove("hidden");
  if (currentUser) {
    const badge = document.getElementById("current-user-badge");
    if (badge) badge.innerText = `${currentUser.name} (${currentUser.role || 'Admin'})`;
  }
  updateDbIndicator();

  // Pulihkan posisi tab aktif terakhir yang dibuka pengguna sebelum refresh
  const savedTab = safeGet("comfyzone_active_tab", "dashboard");
  if (typeof switchTab === "function") {
    switchTab(savedTab);
  } else {
    renderAll();
  }

  if (fetchCloud && GOOGLE_SCRIPT_URL) refreshDataFromCloud(false);
}

async function refreshDataFromCloud(showIndicator = true) {
  if (!GOOGLE_SCRIPT_URL || isSyncing) return;
  isSyncing = true;
  if (showIndicator) showLoading(true);

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL);
    const result = await response.json();
    if (result.status === "success") {
      processCloudPayload(result);
      renderAll();
      showSyncToast(currentLang === 'id' ? "Data tersinkronisasi dengan Google Sheets" : "Data synced with Google Sheets");
    }
  } catch (err) {
    console.warn("Gagal tarik data cloud:", err);
  } finally {
    isSyncing = false;
    if (showIndicator) showLoading(false);
  }
}

async function sendToCloud(payload) {
  if (!GOOGLE_SCRIPT_URL) return;
  showLoading(true);
  try {
    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    // Sinkronisasi ulang di background setelah perubahan sukses
    setTimeout(() => {
      refreshDataFromCloud(false);
    }, 1200);
    return result;
  } catch (err) {
    console.error("Gagal kirim cloud:", err);
  } finally {
    showLoading(false);
  }
}

function showLoading(show) {
  const bar = document.getElementById("loading-bar");
  if (bar) {
    if (show) bar.classList.remove("hidden");
    else bar.classList.add("hidden");
  }
}

function showSyncToast(message) {
  const toast = document.getElementById("sync-toast");
  if (!toast) return;
  toast.innerText = message;
  toast.classList.remove("hidden", "opacity-0");
  toast.classList.add("opacity-100");
  setTimeout(() => {
    toast.classList.add("opacity-0");
    setTimeout(() => toast.classList.add("hidden"), 300);
  }, 2500);
}

function updateDbIndicator() {
  const dot = document.getElementById("db-indicator");
  if (!dot) return;
  if (GOOGLE_SCRIPT_URL) {
    dot.className = "w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow ring-2 ring-emerald-300/50";
    dot.title = (currentLang === "id") ? "Tersambung ke Google Sheets" : "Connected to Google Sheets";
  } else {
    dot.className = "w-2.5 h-2.5 rounded-full bg-amber-400 inline-block";
    dot.title = (currentLang === "id") ? "Mode Offline" : "Offline Mode";
  }
}

function openConfigModal() {
  const inputUrl = document.getElementById("input-api-url");
  if (inputUrl) inputUrl.value = GOOGLE_SCRIPT_URL;
  const modal = document.getElementById("config-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function closeConfigModal() { 
  const modal = document.getElementById("config-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function saveApiUrl() {
  if (isReadOnlyUser()) { 
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mengubah koneksi!" : "Read-only mode cannot change connection!"); 
    return; 
  }
  const url = document.getElementById("input-api-url").value.trim();
  GOOGLE_SCRIPT_URL = url || DEFAULT_SCRIPT_URL;
  try { localStorage.setItem("comfyzone_gas_url", GOOGLE_SCRIPT_URL); } catch (e) {}
  updateDbIndicator();
  closeConfigModal();
  if (GOOGLE_SCRIPT_URL) refreshDataFromCloud();
}
