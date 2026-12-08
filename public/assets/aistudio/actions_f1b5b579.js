// ====================================================================
// ACTIONS.JS - KAMUS BAHASA, CHECK-IN, PERPANJANG, EDIT, DETAIL & PENGELOLAAN
// ====================================================================

const i18nDict = {
  id: {
    usernameLabel: "Username", passwordLabel: "Password", loginError: "Username atau password salah!",
    loginBtn: "Masuk ke Sistem", navDashboard: "Dashboard", navRooms: "Kamar", navHistory: "Riwayat",
    navExpenses: "Operasional", navMaintenance: "Maintenance", navUsers: "Pengguna",
    btnInstall: "Install", btnSync: "Sinkron", syncTitle: "Sinkronkan Ulang",
    syncingText: "Menyinkronkan data dengan Google Sheets...",
    alertTitle: "Perhatian: Ada Kamar yang Mendekati Jatuh Tempo (H-3 atau Kurang)!",
    btnViewAll: "Lihat Semua",
    periodTitle: "Periode Laporan Keuangan", btnToday: "Hari Ini", btn7Days: "Seminggu",
    btnMonth: "Bulan Ini", btnPrevMonth: "Bulan Lalu", btnYear: "Tahun Ini", btnByDate: "By Date",
    lblMonthPicker: "Pilih Bulan:", lblRange: "Rentang:", btnApply: "Terapkan",
    btnResetMonth: "Kembali ke Bulan Ini",
    byDateHint: "* Filter berdasarkan rentang tanggal atau bulan tertentu",
    btnPrintRevenue: "Cetak Revenue", btnPdf: "PDF", btnExcel: "Excel", btnDetails: "Rincian",
    btnPrint: "Cetak", btnPrintStatus: "Cetak Status", btnCashflow: "Arus Kas", btnViewRooms: "Lihat Kamar",
    cardRevenue: "Revenue", cardExpenses: "Operasional",
    cardProfit: "Laba Bersih", cardProfitSub: "Net Profit", cardOccupancy: "Okupansi", chartOccTitle: "Status 26 Kamar",
    chartFinTitle: "Grafik Keuangan", mapTitle: "Denah Cepat (Lantai 1 & 2)",
    legendOccupied: "Terhuni", legendH3: "H-3", legendOverdue: "Overdue", legendVacant: "Kosong",
    roomsTabHeading: "Daftar Seluruh 26 Kamar",
    roomsTabSub: "Lantai 1 & 2 langsung tampil", btnResetRooms: "Reset 26 Kamar",
    floor1Heading: "LANTAI 1 (12 Kamar)", floor2Heading: "LANTAI 2 (14 Kamar)",
    historyTabHeading: "Riwayat Penghuni", historyTabSub: "Data permanen tercatat otomatis",
    historySearchPlaceholder: "Cari nama / kamar...",
    thRoom: "Kamar", thTenant: "Nama", thContact: "Kontak", thStart: "Mulai", thEnd: "Jatuh Tempo",
    thDuration: "Durasi", thTotal: "Total Bayar", thStatus: "Status", thCheckout: "Check-Out",
    expensesHeading: "Biaya Operasional Kost", expensesSub: "Air gratis ditanggung pemilik, Wi-Fi, Sampah, dll.",
    expenseFormHeading: "Tambah Pengeluaran", categoryLabel: "Kategori *", nominalLabel: "Nominal (Rp) *",
    dateLabel: "Tanggal *", noteLabel: "Keterangan", btnSaveExpense: "Simpan",
    thDate: "Tanggal", thCategory: "Kategori", thNote: "Keterangan", thAmount: "Nominal", thAction: "Aksi",
    totalExpensesLabel: "Total:",
    maintenanceHeading: "Jadwal Pemeliharaan & Kebersihan Kamar",
    maintenanceSub: "Servis & cuci AC rutin, deep cleaning, dan pengingat H-7 otomatis.",
    btnAddSchedule: "Tambah Jadwal",
    userHeading: "Manajemen Pengguna", userFormHeading: "Tambah Pengguna",
    fullNameLabel: "Nama *", roleLabel: "Role *", btnAddUser: "Daftarkan",
    thName: "Nama", thUser: "Username", thRole: "Role", checkinHeading: "Formulir Check-In",
    tenantNameLabel: "Nama Lengkap *", phoneLabel: "WhatsApp / HP *", emailLabel: "Email *",
    nikLabel: "No. KTP / NIK *", ktpPhotoLabel: "Foto KTP (Opsional)", startDateLabel: "Tgl Mulai *",
    durationLabel: "Durasi (Bulan) *", rateLabel: "Harga Sewa/Bln (Rp) *", cancelBtn: "Batal",
    saveCheckinBtn: "Simpan Check-In", editTenantHeading: "Edit Data Penghuni", saveChangesBtn: "Simpan Perubahan",
    renewModalHeading: "Perpanjang Sewa", currentEndLabel: "Jatuh Tempo Saat Ini:", addDurationLabel: "Tambah Bulan *",
    newEndLabel: "Jatuh Tempo Baru:", renewNowBtn: "Perbarui Sewa", closeBtn: "Tutup",
    btnPrintReceipt: "Kuitansi", btnEdit: "Edit", btnRenew: "Perpanjang", btnCheckout: "Check-Out",
    btnSendWA: "WhatsApp", btnPayInstallment: "Pelunasan",
    configHeading: "Pengaturan Database Google Sheets", configSub: "Masukkan Web App URL (/exec) Apps Script Anda.",
    btnSaveConnect: "Simpan URL", notifModalHeading: "Pemberitahuan Jatuh Tempo"
  },
  en: {
    usernameLabel: "Username", passwordLabel: "Password", loginError: "Invalid username or password!",
    loginBtn: "Sign In", navDashboard: "Dashboard", navRooms: "Rooms", navHistory: "History",
    navExpenses: "Expenses", navMaintenance: "Maintenance", navUsers: "Users",
    btnInstall: "Install", btnSync: "Sync", syncTitle: "Sync Now",
    syncingText: "Syncing data with Google Sheets...",
    alertTitle: "Attention: Rooms Due Soon (within 3 Days or Overdue)!",
    btnViewAll: "View All",
    periodTitle: "Financial Report Period", btnToday: "Today", btn7Days: "Last 7 Days",
    btnMonth: "This Month", btnPrevMonth: "Last Month", btnYear: "This Year", btnByDate: "By Date",
    lblMonthPicker: "Select Month:", lblRange: "Range:", btnApply: "Apply",
    btnResetMonth: "Reset to Current Month",
    byDateHint: "* Filter by custom date range or specific month",
    btnPrintRevenue: "Print Revenue", btnPdf: "PDF", btnExcel: "Excel", btnDetails: "Details",
    btnPrint: "Print", btnPrintStatus: "Print Status", btnCashflow: "Cash Flow", btnViewRooms: "View Rooms",
    cardRevenue: "Revenue", cardExpenses: "Expenses",
    cardProfit: "Net Profit", cardProfitSub: "Net Profit", cardOccupancy: "Occupancy", chartOccTitle: "26 Rooms Status",
    chartFinTitle: "Financial Chart", mapTitle: "Quick Floor Map (Floors 1 & 2)",
    legendOccupied: "Occupied", legendH3: "Due H-3", legendOverdue: "Overdue", legendVacant: "Vacant",
    roomsTabHeading: "All 26 Rooms Directory",
    roomsTabSub: "Floors 1 & 2 displayed directly", btnResetRooms: "Reset 26 Rooms",
    floor1Heading: "FLOOR 1 (12 Rooms)", floor2Heading: "FLOOR 2 (14 Rooms)",
    historyTabHeading: "Tenant Lease History", historyTabSub: "Permanent records stored accurately",
    historySearchPlaceholder: "Search tenant name / room...",
    thRoom: "Room", thTenant: "Name", thContact: "Contact", thStart: "Start", thEnd: "Due Date",
    thDuration: "Duration", thTotal: "Total Paid", thStatus: "Status", thCheckout: "Check-Out",
    expensesHeading: "Operating Expenses", expensesSub: "Free water for tenants (covered by owner), Wi-Fi, etc.",
    expenseFormHeading: "Record New Expense", categoryLabel: "Category *", nominalLabel: "Amount (Rp) *",
    dateLabel: "Date *", noteLabel: "Description", btnSaveExpense: "Save",
    thDate: "Date", thCategory: "Category", thNote: "Description", thAmount: "Amount", thAction: "Action",
    totalExpensesLabel: "Total:",
    maintenanceHeading: "Room Maintenance & Cleaning Schedule",
    maintenanceSub: "Routine AC servicing, deep cleaning, and automated 7-day reminders.",
    btnAddSchedule: "Add Schedule",
    userHeading: "User Management", userFormHeading: "Register User",
    fullNameLabel: "Name *", roleLabel: "Role *", btnAddUser: "Register",
    thName: "Name", thUser: "Username", thRole: "Role", checkinHeading: "Check-In Form",
    tenantNameLabel: "Full Name *", phoneLabel: "WhatsApp / Phone *", emailLabel: "Email *",
    nikLabel: "National ID (NIK) *", ktpPhotoLabel: "ID Card Photo (Optional)", startDateLabel: "Start Date *",
    durationLabel: "Duration (Months) *", rateLabel: "Monthly Rate (Rp) *", cancelBtn: "Cancel",
    saveCheckinBtn: "Save Check-In", editTenantHeading: "Edit Tenant Details", saveChangesBtn: "Save Changes",
    renewModalHeading: "Extend Lease", currentEndLabel: "Current Due Date:", addDurationLabel: "Add Months *",
    newEndLabel: "New Due Date:", renewNowBtn: "Update Lease", closeBtn: "Close",
    btnPrintReceipt: "Receipt", btnEdit: "Edit", btnRenew: "Renew", btnCheckout: "Check-Out",
    btnSendWA: "WhatsApp", btnPayInstallment: "Pay Balance",
    configHeading: "Google Sheets Database Setup", configSub: "Enter the Web App URL (/exec) from your Apps Script deployment.",
    btnSaveConnect: "Save URL", notifModalHeading: "Lease Due Notifications"
  }
};

let base64KTP = "";

function applyLanguage(lang) {
  currentLang = lang;
  safeSet("comfyzone_lang", lang);

  const btnLabel = document.getElementById("lang-label");
  if (btnLabel) btnLabel.innerText = (lang === "id") ? "🇮🇩 ID" : "🇬🇧 EN";

  // 1. Perbarui seluruh elemen dengan data-i18n tanpa merusak tag ikon <i>
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18nDict[lang] && i18nDict[lang][key] !== undefined) {
      const translated = i18nDict[lang][key];
      const innerSpan = el.querySelector("span");
      if (innerSpan) {
        innerSpan.innerText = translated;
      } else if (el.children.length === 0) {
        el.innerText = translated;
      } else {
        const icon = el.querySelector("i");
        if (icon) {
          el.innerHTML = "";
          el.appendChild(icon);
          el.appendChild(document.createTextNode(" " + translated));
        } else {
          el.innerText = translated;
        }
      }
    }
  });

  // 2. Perbarui elemen dengan data-i18n-title
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (i18nDict[lang] && i18nDict[lang][key]) {
      el.title = i18nDict[lang][key];
    }
  });

  // 3. Perbarui placeholder input
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18nDict[lang] && i18nDict[lang][key]) {
      el.placeholder = i18nDict[lang][key];
    }
  });

  // 4. Perbarui teks badge periode di dashboard
  const pBadge = document.getElementById("period-display-badge");
  if (pBadge) {
    if (currentPeriod === 'month') pBadge.innerText = (lang === 'id' ? 'Bulan Ini' : 'This Month');
    else if (currentPeriod === 'prev_month') pBadge.innerText = (lang === 'id' ? 'Bulan Lalu' : 'Last Month');
    else if (currentPeriod === 'year') pBadge.innerText = (lang === 'id' ? 'Tahun Ini' : 'This Year');
    else if (currentPeriod === 'by_date' || currentPeriod === 'custom_range' || currentPeriod === 'custom_month') pBadge.innerText = 'By Date';
  }

  // 5. Render ulang seluruh komponen dinamis
  renderAll();
}

function toggleLanguage() {
  const nextLang = (currentLang === "id") ? "en" : "id";
  applyLanguage(nextLang);
}

// ================= PREVIEW & KOMPRESI FOTO KTP =================
function previewKTP(event, source = 'checkin') {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      // Kompres ukuran gambar jika terlalu besar agar tidak membebani memory / GAS
      const canvas = document.createElement("canvas");
      const MAX_WIDTH = 800;
      const scaleSize = MAX_WIDTH / img.width;
      if (img.width > MAX_WIDTH) {
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;
      } else {
        canvas.width = img.width;
        canvas.height = img.height;
      }

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      base64KTP = canvas.toDataURL("image/jpeg", 0.7);

      const previewImg = document.getElementById("ktp-preview-img");
      const previewWrap = document.getElementById("ktp-preview-wrapper");
      if (previewImg && previewWrap) {
        previewImg.src = base64KTP;
        previewWrap.classList.remove("hidden");
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ================= RENDER 26 KAMAR =================
function renderRooms() {
  const f1 = document.getElementById("rooms-floor-1-grid");
  const f2 = document.getElementById("rooms-floor-2-grid");
  if (!f1 || !f2) return;

  const isReadOnly = isReadOnlyUser();
  const createCard = (r) => {
    const isOccupied = (r.status === "OCCUPIED" && Boolean(r.tenant));
    const days = isOccupied ? getDaysRemaining(r.tenant.endDate) : null;
    let badge = "";

    if (isOccupied) {
      if (days < 0) {
        badge = `<span class="bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded text-[10px]">Overdue ${Math.abs(days)}d</span>`;
      } else if (days === 0) {
        badge = `<span class="bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded text-[10px]">${currentLang === 'id' ? 'Hari Ini' : 'Today'}</span>`;
      } else if (days <= 3) {
        badge = `<span class="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-[10px]">${days} ${currentLang === 'id' ? 'Hari Lagi' : 'Days Left'}</span>`;
      }
    }

    return `
      <div class="bg-white border rounded-xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between p-4 ${isOccupied ? 'border-slate-300' : 'border-dashed border-teal-300 bg-teal-50/20'}">
        <div>
          <div class="flex justify-between items-start">
            <div>
              <span class="text-xs font-bold text-slate-400">${currentLang === 'id' ? 'LT' : 'FL'} ${r.floor}</span>
              <h3 class="text-xl font-black text-slate-800 leading-tight">${currentLang === 'id' ? 'Kamar' : 'Room'} ${r.number}</h3>
              <span class="inline-block mt-0.5 px-2 py-0.5 text-[10px] font-bold rounded ${r.type === 'Deluxe' ? 'bg-purple-100 text-purple-700' : (r.type === 'Superior+' ? 'bg-teal-100 text-teal-800' : 'bg-blue-100 text-blue-700')}">${r.type}</span>
            </div>
            <span class="px-2.5 py-1 text-xs font-bold rounded-full ${isOccupied ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">
              ${isOccupied ? (currentLang === 'id' ? 'Terhuni' : 'Occupied') : (currentLang === 'id' ? 'Kosong' : 'Vacant')}
            </span>
          </div>
          <div class="mt-3 pt-3 border-t text-[11px] text-slate-500 space-y-1">
            <div><i class="fa-solid fa-bolt text-amber-500 mr-1"></i> ${currentLang === 'id' ? 'Listrik: Penghuni' : 'Electricity: Tenant'}</div>
            <div><i class="fa-solid fa-droplet text-cyan-500 mr-1"></i> ${currentLang === 'id' ? 'Air: Pemilik (Gratis)' : 'Water: Owner (Free)'}</div>
          </div>
          ${isOccupied ? `
            <div class="mt-3 p-2.5 bg-slate-50 rounded-lg text-xs border border-slate-200">
              <p class="font-bold text-slate-800 truncate"><i class="fa-solid fa-user mr-1 text-slate-400"></i> ${r.tenant.name}</p>
              <p class="text-[11px] text-slate-500 mt-1 font-mono">s/d ${r.tenant.endDate}</p>
              <div class="mt-2 flex flex-wrap justify-between items-center gap-1">
                <div>${badge}</div>
                ${Number(r.tenant.balance) > 0 ? `
                  <span class="text-[10px] font-bold text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded border border-rose-200" title="${currentLang === 'id' ? 'Sisa Belum Lunas' : 'Remaining Balance'}">
                    ${currentLang === 'id' ? 'Sisa:' : 'Bal:'} Rp ${Number(r.tenant.balance).toLocaleString('id-ID')}
                  </span>
                ` : `
                  <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                    ${currentLang === 'id' ? 'Lunas' : 'Paid'}
                  </span>
                `}
                <div>
                  ${!isReadOnly ? `<button onclick="openRenewModal('${r.number}')" class="text-xs text-teal-700 font-bold hover:underline">+ ${currentLang === 'id' ? 'Perpanjang' : 'Renew'}</button>` : ''}
                </div>
              </div>
            </div>
          ` : `
            <div class="mt-4 text-center py-3 bg-teal-50/40 rounded-lg border border-dashed border-teal-200 text-xs text-teal-800 font-semibold flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-door-open text-teal-600"></i>
              <span>${currentLang === 'id' ? 'Kamar Kosong (Siap Disewa)' : 'Vacant (Ready to Lease)'}</span>
            </div>
          `}
        </div>
        <div class="mt-4 pt-3 border-t">
          ${isOccupied ? `
            <div class="grid grid-cols-2 gap-2">
              <button onclick="printReceipt('${r.number}')" class="py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-1"><i class="fa-solid fa-receipt text-[11px]"></i> ${currentLang === 'id' ? 'Kuitansi' : 'Receipt'}</button>
              <button onclick="showRoomDetail('${r.number}')" class="py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold rounded-lg text-xs flex items-center justify-center gap-1"><i class="fa-solid fa-circle-info text-[11px]"></i> ${currentLang === 'id' ? 'Detail' : 'Details'}</button>
            </div>
          ` : `
            ${!isReadOnly ? `
              <button onclick="openCheckinModal('${r.number}')" class="w-full py-1.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-lg text-xs shadow-xs transition flex items-center justify-center gap-1"><i class="fa-solid fa-plus mr-1"></i> Check-In</button>
            ` : `<div class="w-full py-1.5 text-center text-slate-400 text-xs font-semibold">${currentLang === 'id' ? 'Siap Disewa' : 'Available'}</div>`}
          `}
        </div>
      </div>
    `;
  };

  f1.innerHTML = rooms.filter(r => Number(r.floor) === 1).map(createCard).join("");
  f2.innerHTML = rooms.filter(r => Number(r.floor) === 2).map(createCard).join("");
}

// ================= CHECK-IN MODAL (DENGAN DP & PELUNASAN) =================
function openCheckinModal(roomNum) {
  try {
    if (isReadOnlyUser()) { 
      alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa Check-In!" : "Read-only mode cannot Check-In!"); 
      return; 
    }
    const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
    if (!room) return;

    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    setVal("checkin-room-num", String(room.number));
    const lbl = document.getElementById("modal-room-label");
    if (lbl) lbl.innerText = `${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number} - ${room.type}`;
    
    // Jangan kunci harga default! Jika ada harga khusus gunakan, jika tidak kosongkan untuk diinput pengelola
    setVal("checkin-price", (room.price && room.price > 0) ? room.price : "");
    setVal("checkin-name", "");
    setVal("checkin-phone", "");
    setVal("checkin-email", "");
    setVal("checkin-nik", "");
    setVal("checkin-ktp-file", "");

    const todayStr = new Date().toISOString().split("T")[0];
    setVal("checkin-start-date", todayStr);
    setVal("checkin-duration", 1);
    setVal("checkin-pay-type", "full");
    setVal("checkin-paid-amount", "");

    const ktpWrap = document.getElementById("ktp-preview-wrapper");
    if (ktpWrap) ktpWrap.classList.add("hidden");
    base64KTP = "";

    calcCheckinTotals();

    const modal = document.getElementById("checkin-modal");
    if (modal) {
      modal.classList.remove("hidden");
      modal.style.display = "flex";
    }
  } catch (err) {
    console.error(err);
  }
}

function closeCheckinModal() {
  const modal = document.getElementById("checkin-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function calcCheckinTotals() {
  const price = parseInt(document.getElementById("checkin-price")?.value, 10) || 0;
  const dur = parseInt(document.getElementById("checkin-duration")?.value, 10) || 1;
  const totalRent = price * dur;
  const payType = document.getElementById("checkin-pay-type")?.value || "full";
  const paidWrapper = document.getElementById("checkin-paid-amount-wrapper");
  const paidInput = document.getElementById("checkin-paid-amount");
  const previewTotal = document.getElementById("checkin-total-rent-preview");
  const previewBalance = document.getElementById("checkin-balance-preview");

  if (previewTotal) {
    previewTotal.innerText = "Rp " + totalRent.toLocaleString("id-ID");
  }

  if (payType === "full") {
    if (paidWrapper) paidWrapper.classList.add("hidden");
    if (paidInput) paidInput.value = totalRent;
    if (previewBalance) {
      previewBalance.innerHTML = `<span class="text-emerald-700 font-bold">Rp 0 (LUNAS)</span>`;
    }
  } else {
    // Down Payment (DP) / Bertahap
    if (paidWrapper) paidWrapper.classList.remove("hidden");
    const currentPaid = parseInt(paidInput?.value, 10) || 0;
    const balance = Math.max(0, totalRent - currentPaid);
    if (previewBalance) {
      previewBalance.innerHTML = balance > 0 
        ? `<span class="text-rose-600 font-black">Rp ${balance.toLocaleString('id-ID')} (BELUM LUNAS)</span>`
        : `<span class="text-emerald-700 font-bold">Rp 0 (LUNAS)</span>`;
    }
  }
}

async function handleCheckinSubmit(e) {
  e.preventDefault();
  try {
    const roomNum = document.getElementById("checkin-room-num").value.trim();
    const name = document.getElementById("checkin-name").value.trim();
    const phone = document.getElementById("checkin-phone").value.trim();
    const email = document.getElementById("checkin-email").value.trim();
    const nik = document.getElementById("checkin-nik").value.trim();
    const startDate = document.getElementById("checkin-start-date").value;
    const duration = parseInt(document.getElementById("checkin-duration").value, 10) || 1;
    const price = parseInt(document.getElementById("checkin-price").value, 10) || 0;
    const payType = document.getElementById("checkin-pay-type").value;

    if (price <= 0) {
      alert(currentLang === 'id' ? "Harap masukkan harga sewa yang valid!" : "Please enter a valid rental price!");
      return;
    }

    const parts = startDate.split("-");
    const sDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    sDate.setMonth(sDate.getMonth() + duration);
    const endDateStr = `${sDate.getFullYear()}-${String(sDate.getMonth() + 1).padStart(2, '0')}-${String(sDate.getDate()).padStart(2, '0')}`;

    const trxId = "TRX-" + Date.now();
    const totalRent = price * duration;
    const paidAmount = (payType === "full") 
      ? totalRent 
      : (parseInt(document.getElementById("checkin-paid-amount").value, 10) || 0);
    const balance = Math.max(0, totalRent - paidAmount);
    const paymentStatus = balance === 0 ? "LUNAS" : "BELUM LUNAS";
    const paymentTypeLabel = (payType === "full") ? "Lunas Penuh" : "Down Payment (DP)";
    const todayStr = new Date().toISOString().split("T")[0];

    const tenantData = {
      name,
      phone,
      email: email || "comfyzone360@gmail.com",
      nik,
      ktpPhoto: base64KTP || "",
      startDate,
      durationMonths: duration,
      endDate: endDateStr,
      pricePerMonth: price,
      totalRent,
      paidAmount,
      balance,
      paymentStatus,
      paymentType: paymentTypeLabel,
      trxId
    };

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === String(roomNum).trim());
    if (roomIndex === -1) return;

    // 1. Update State Kamar
    rooms[roomIndex].status = "OCCUPIED";
    rooms[roomIndex].price = price;
    rooms[roomIndex].tenant = tenantData;
    safeSet("comfyzone_master_rooms", rooms);

    // 2. Tambah Catatan Riwayat
    const newHist = {
      trxId,
      roomNumber: String(roomNum),
      name,
      phone,
      email: email || "comfyzone360@gmail.com",
      nik,
      startDate,
      durationMonths: duration,
      endDate: endDateStr,
      pricePerMonth: price,
      totalPayment: totalRent,
      paidAmount,
      balance,
      paymentStatus,
      paymentType: paymentTypeLabel,
      checkinDate: todayStr,
      status: "AKTIF",
      checkoutDate: "",
      notes: payType === "full" ? "Check-In Baru (Lunas)" : `Check-In Baru (DP Rp ${paidAmount.toLocaleString('id-ID')})`
    };
    history.unshift(newHist);
    safeSet("comfyzone_master_history", history);

    // 3. Catat Pembayaran ke tabel Payments
    if (paidAmount > 0) {
      const payRecord = {
        id: "PAY-" + Date.now(),
        date: todayStr,
        roomNumber: String(roomNum),
        tenantName: name,
        amount: paidAmount,
        type: paymentTypeLabel,
        method: "Transfer / Tunai",
        notes: `Pembayaran awal sewa Kamar ${roomNum}`,
        recordedBy: currentUser ? currentUser.name : "Admin"
      };
      payments.unshift(payRecord);
      safeSet("comfyzone_master_payments", payments);
    }

    closeCheckinModal();
    renderAll();

    // 4. Kirim ke Google Sheets
    sendToCloud({
      action: "checkin",
      roomNumber: String(roomNum),
      tenant: tenantData,
      trxId: trxId,
      totalPayment: totalRent,
      paidAmount: paidAmount,
      balance: balance,
      paymentStatus: paymentStatus
    });

    const askPrint = confirm(currentLang === 'id' 
      ? `Check-in Kamar ${roomNum} (${name}) Berhasil!\nStatus: ${paymentStatus} (Dibayar: Rp ${paidAmount.toLocaleString('id-ID')}${balance > 0 ? `, Sisa: Rp ${balance.toLocaleString('id-ID')}` : ''}).\n\nApakah ingin langsung mencetak Kuitansi Pembayaran?` 
      : `Check-in Room ${roomNum} (${name}) Successful!\n\nWould you like to print the Payment Receipt now?`);
    if (askPrint) {
      printReceipt(roomNum);
    }
  } catch (err) {
    alert("Gagal: " + err.message);
  }
}

// ================= PERPANJANG SEWA =================
function openRenewModal(roomNum) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa memperpanjang sewa!" : "Read-only mode cannot renew lease!");
    return;
  }
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) return;

  document.getElementById("renew-room-num").value = String(room.number);
  document.getElementById("renew-current-end").innerText = room.tenant.endDate;
  calcNewEndDate();
  closeDetailModal();

  const renewModal = document.getElementById("renew-modal");
  if (renewModal) {
    renewModal.classList.remove("hidden");
    renewModal.style.display = "flex";
  }
}

function closeRenewModal() {
  const modal = document.getElementById("renew-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function calcNewEndDate() {
  const roomNum = document.getElementById("renew-room-num")?.value;
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) return;

  const addMonths = parseInt(document.getElementById("renew-add-months").value) || 1;
  const parts = room.tenant.endDate.split("-");
  const currentEnd = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  currentEnd.setMonth(currentEnd.getMonth() + addMonths);
  const newDateStr = `${currentEnd.getFullYear()}-${String(currentEnd.getMonth() + 1).padStart(2, '0')}-${String(currentEnd.getDate()).padStart(2, '0')}`;
  
  const previewEl = document.getElementById("renew-new-end-preview");
  if (previewEl) previewEl.innerText = newDateStr;
}

async function handleRenewSubmit(e) {
  e.preventDefault();
  try {
    const roomNum = document.getElementById("renew-room-num").value.trim();
    const addMonths = parseInt(document.getElementById("renew-add-months").value);
    const roomIndex = rooms.findIndex(r => String(r.number).trim() === String(roomNum).trim());

    if (roomIndex !== -1 && rooms[roomIndex].tenant) {
      const parts = rooms[roomIndex].tenant.endDate.split("-");
      const currentEnd = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      currentEnd.setMonth(currentEnd.getMonth() + addMonths);
      const newEndDateStr = `${currentEnd.getFullYear()}-${String(currentEnd.getMonth() + 1).padStart(2, '0')}-${String(currentEnd.getDate()).padStart(2, '0')}`;
      const newDuration = (Number(rooms[roomIndex].tenant.durationMonths) || 1) + addMonths;
      const rate = Number(rooms[roomIndex].tenant.pricePerMonth || rooms[roomIndex].price);
      const renewPayment = rate * addMonths;
      const renewTrxId = "TRX-RNW-" + Date.now();
      const todayStr = new Date().toISOString().split("T")[0];

      // 1. Tambah baris riwayat baru untuk perpanjangan sewa
      const renewHist = {
        trxId: renewTrxId,
        roomNumber: String(roomNum),
        name: rooms[roomIndex].tenant.name,
        phone: rooms[roomIndex].tenant.phone,
        email: rooms[roomIndex].tenant.email,
        nik: rooms[roomIndex].tenant.nik,
        startDate: rooms[roomIndex].tenant.endDate,
        durationMonths: addMonths,
        endDate: newEndDateStr,
        pricePerMonth: rate,
        totalPayment: renewPayment,
        checkinDate: todayStr,
        status: "AKTIF",
        checkoutDate: "",
        notes: `Perpanjangan +${addMonths} Bulan`
      };
      history.unshift(renewHist);
      safeSet("comfyzone_master_history", history);

      // 2. Update status kamar
      rooms[roomIndex].tenant.endDate = newEndDateStr;
      rooms[roomIndex].tenant.durationMonths = newDuration;
      rooms[roomIndex].tenant.trxId = renewTrxId;
      safeSet("comfyzone_master_rooms", rooms);

      closeRenewModal();
      renderAll();

      // 3. Sinkronkan ke Google Sheets
      sendToCloud({
        action: "renew",
        roomNumber: String(roomNum),
        newEndDate: newEndDateStr,
        newDuration: newDuration,
        addMonths: addMonths,
        renewPayment: renewPayment,
        trxId: renewTrxId,
        tenant: {
          name: rooms[roomIndex].tenant.name,
          phone: rooms[roomIndex].tenant.phone,
          email: rooms[roomIndex].tenant.email,
          nik: rooms[roomIndex].tenant.nik,
          startDate: rooms[roomIndex].tenant.startDate,
          endDate: newEndDateStr,
          durationMonths: newDuration,
          pricePerMonth: rate
        }
      });

      const askPrint = confirm(currentLang === 'id' 
        ? `Sewa Kamar ${roomNum} berhasil diperpanjang s/d ${newEndDateStr} (+${addMonths} Bulan)!\n\nCetak Kuitansi Perpanjangan?` 
        : `Room ${roomNum} extended until ${newEndDateStr} (+${addMonths} Month(s))!\n\nPrint Receipt now?`);
      if (askPrint) {
        printReceipt(roomNum);
      }
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ================= CHECK-OUT =================
let pendingCheckoutRoomNum = null;

function processCheckout(roomNum) {
  if (isReadOnlyUser()) {
    showSyncToast(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa Check-Out!" : "Read-only mode cannot Check-Out!");
    return;
  }

  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) return;

  pendingCheckoutRoomNum = String(roomNum);

  const modal = document.getElementById("checkout-confirm-modal");
  if (modal) {
    const roomEl = document.getElementById("checkout-confirm-room");
    const tenantEl = document.getElementById("checkout-confirm-tenant");
    const periodEl = document.getElementById("checkout-confirm-period");
    if (roomEl) roomEl.innerText = `${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number} (${room.type})`;
    if (tenantEl) tenantEl.innerText = room.tenant.name;
    if (periodEl) periodEl.innerText = `${room.tenant.startDate} s/d ${room.tenant.endDate}`;

    modal.classList.remove("hidden");
    modal.style.display = "flex";
  } else {
    executeCheckoutConfirm();
  }
}

function closeCheckoutConfirmModal() {
  const modal = document.getElementById("checkout-confirm-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
  pendingCheckoutRoomNum = null;
}

async function executeCheckoutConfirm() {
  const roomNum = pendingCheckoutRoomNum;
  if (!roomNum) return;

  try {
    const roomIndex = rooms.findIndex(r => String(r.number).trim() === String(roomNum).trim());
    if (roomIndex !== -1) {
      const trxId = rooms[roomIndex].tenant?.trxId;
      const tenantName = rooms[roomIndex].tenant?.name || "";
      const todayStr = new Date().toISOString().split("T")[0];

      const histIndex = history.findIndex(h => (trxId && h.trxId === trxId) || (String(h.roomNumber).trim() === String(roomNum).trim() && h.status === "AKTIF"));
      if (histIndex !== -1) {
        history[histIndex].status = "SELESAI";
        history[histIndex].checkoutDate = todayStr;
        safeSet("comfyzone_master_history", history);
      }

      rooms[roomIndex].status = "VACANT";
      rooms[roomIndex].tenant = null;
      safeSet("comfyzone_master_rooms", rooms);

      closeCheckoutConfirmModal();
      closeDetailModal();
      renderAll();

      sendToCloud({ action: "checkout", roomNumber: String(roomNum), trxId: trxId });
      showSyncToast(currentLang === 'id' ? `Kamar ${roomNum} (${tenantName}) sekarang KOSONG (Check-Out Berhasil)!` : `Room ${roomNum} is now VACANT!`);
    }
  } catch (err) {
    console.error("Checkout error:", err);
  }
}

// ================= EDIT DATA PENGHUNI =================
function openEditTenantModal(roomNum) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mengubah data!" : "Read-only mode cannot edit data!");
    return;
  }
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) {
    alert(currentLang === 'id' ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }

  const t = room.tenant;
  document.getElementById("edit-tenant-room-num").value = String(room.number);
  document.getElementById("edit-tenant-room-label").innerText = `${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number} (${room.type})`;
  document.getElementById("edit-tenant-name").value = t.name || "";
  document.getElementById("edit-tenant-phone").value = t.phone || "";
  document.getElementById("edit-tenant-email").value = t.email || "";
  document.getElementById("edit-tenant-nik").value = t.nik || "";
  document.getElementById("edit-tenant-start-date").value = t.startDate || new Date().toISOString().split("T")[0];
  document.getElementById("edit-tenant-duration").value = Number(t.durationMonths) || 1;
  document.getElementById("edit-tenant-price").value = Number(t.pricePerMonth || room.price) || 0;

  calcEditEndDate();
  closeDetailModal();

  const modal = document.getElementById("edit-tenant-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function closeEditTenantModal() {
  const modal = document.getElementById("edit-tenant-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function calcEditEndDate() {
  const startDateStr = document.getElementById("edit-tenant-start-date")?.value;
  const duration = parseInt(document.getElementById("edit-tenant-duration")?.value) || 1;
  const previewEl = document.getElementById("edit-tenant-end-date-preview");
  if (!previewEl) return;

  if (!startDateStr) {
    previewEl.innerText = "-";
    return;
  }

  try {
    const parts = startDateStr.split("-");
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      d.setMonth(d.getMonth() + duration);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      previewEl.innerText = `${y}-${m}-${day}`;
    }
  } catch (err) {
    previewEl.innerText = "-";
  }
}

async function handleEditTenantSubmit(e) {
  e.preventDefault();
  try {
    const roomNum = document.getElementById("edit-tenant-room-num").value.trim();
    const name = document.getElementById("edit-tenant-name").value.trim();
    const phone = document.getElementById("edit-tenant-phone").value.trim();
    const email = document.getElementById("edit-tenant-email").value.trim();
    const nik = document.getElementById("edit-tenant-nik").value.trim();
    const startDate = document.getElementById("edit-tenant-start-date").value;
    const durationMonths = parseInt(document.getElementById("edit-tenant-duration").value) || 1;
    const pricePerMonth = parseInt(document.getElementById("edit-tenant-price").value) || 0;

    const parts = startDate.split("-");
    const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    d.setMonth(d.getMonth() + durationMonths);
    const endDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    const totalPayment = pricePerMonth * durationMonths;

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === roomNum);
    if (roomIndex === -1 || !rooms[roomIndex].tenant) {
      alert("Kamar tidak ditemukan!");
      return;
    }

    const trxId = rooms[roomIndex].tenant.trxId;

    // 1. Update Room state
    rooms[roomIndex].tenant = {
      ...rooms[roomIndex].tenant,
      name,
      phone,
      email,
      nik,
      startDate,
      durationMonths,
      endDate,
      pricePerMonth
    };
    rooms[roomIndex].price = pricePerMonth;
    safeSet("comfyzone_master_rooms", rooms);

    // 2. Update active record in History
    const histIndex = history.findIndex(h => (trxId && h.trxId === trxId) || (String(h.roomNumber).trim() === roomNum && h.status === "AKTIF"));
    if (histIndex !== -1) {
      history[histIndex].name = name;
      history[histIndex].phone = phone;
      history[histIndex].email = email;
      history[histIndex].nik = nik;
      history[histIndex].startDate = startDate;
      history[histIndex].durationMonths = durationMonths;
      history[histIndex].endDate = endDate;
      history[histIndex].pricePerMonth = pricePerMonth;
      history[histIndex].totalPayment = totalPayment;
      safeSet("comfyzone_master_history", history);
    }

    closeEditTenantModal();
    renderAll();

    // 3. Send update to Google Sheets
    sendToCloud({
      action: "update_tenant",
      roomNumber: roomNum,
      tenant: {
        name,
        phone,
        email,
        nik,
        startDate,
        durationMonths,
        endDate,
        pricePerMonth,
        totalPayment,
        trxId: trxId || ""
      }
    });

    alert(currentLang === 'id' ? `Data penghuni Kamar ${roomNum} berhasil diperbarui!` : `Tenant data for Room ${roomNum} updated successfully!`);
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ================= MODAL DETAIL KAMAR =================
function showRoomDetail(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) return;

  const titleEl = document.getElementById("detail-room-title");
  const typeEl = document.getElementById("detail-room-type");
  if (titleEl) titleEl.innerText = `${currentLang === 'id' ? 'Detail Kamar' : 'Room Details'} ${room.number}`;
  if (typeEl) typeEl.innerText = `${room.type} (${currentLang === 'id' ? 'Lantai' : 'Floor'} ${room.floor})`;

  const days = getDaysRemaining(room.tenant.endDate);
  let expiryBadge = "";
  if (days < 0) {
    expiryBadge = `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">Overdue ${Math.abs(days)} ${currentLang === 'id' ? 'hari' : 'days'}</span>`;
  } else if (days <= 3) {
    expiryBadge = `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'}</span>`;
  } else {
    expiryBadge = `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'}</span>`;
  }

  document.getElementById("detail-modal-body").innerHTML = `
    <div class="space-y-3">
      <div class="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
        <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">${currentLang === 'id' ? 'Penyewa' : 'Tenant'}</span>
        <strong class="text-slate-900 text-base block mt-0.5">${room.tenant.name}</strong>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div class="p-2.5 rounded-lg bg-slate-50 border">
          <span class="text-slate-400 block text-[10px] uppercase font-bold">WhatsApp:</span>
          <p class="font-semibold text-slate-800 flex items-center gap-1 mt-0.5 font-mono">
            <i class="fa-brands fa-whatsapp text-emerald-600"></i> ${room.tenant.phone || '-'}
          </p>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border">
          <span class="text-slate-400 block text-[10px] uppercase font-bold">NIK / KTP:</span>
          <p class="font-semibold text-slate-800 mt-0.5 font-mono">${room.tenant.nik || '-'}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div class="p-2.5 rounded-lg bg-slate-50 border">
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Mulai Sewa:' : 'Start Date:'}</span>
          <p class="font-semibold text-slate-800 mt-0.5 font-mono">${room.tenant.startDate}</p>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border">
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Jatuh Tempo:' : 'Due Date:'}</span>
          <p class="font-bold text-teal-800 mt-0.5 font-mono">${room.tenant.endDate}</p>
        </div>
      </div>

      <div class="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border text-xs">
        <div>
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Status Masa Sewa' : 'Lease Status'}</span>
          <div class="mt-1">${expiryBadge}</div>
        </div>
        <div class="text-right">
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Tarif Bulanan' : 'Monthly Rate'}</span>
          <p class="text-sm font-black text-teal-800 font-mono mt-0.5">Rp ${Number(room.tenant.pricePerMonth || room.price).toLocaleString('id-ID')}</p>
        </div>
      </div>

      <!-- STATUS PEMBAYARAN & SISA TAGIHAN -->
      <div class="p-3 rounded-xl bg-slate-50 border text-xs space-y-1.5">
        <div class="flex justify-between items-center">
          <span class="text-slate-500 font-semibold">${currentLang === 'id' ? 'Total Biaya Sewa:' : 'Total Rent:'}</span>
          <span class="font-bold text-slate-800 font-mono">Rp ${Number(room.tenant.totalRent || (room.tenant.pricePerMonth * room.tenant.durationMonths)).toLocaleString('id-ID')}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-slate-500 font-semibold">${currentLang === 'id' ? 'Telah Dibayar:' : 'Paid Amount:'}</span>
          <span class="font-bold text-emerald-700 font-mono">Rp ${Number(room.tenant.paidAmount || 0).toLocaleString('id-ID')}</span>
        </div>
        <div class="flex justify-between items-center pt-1.5 border-t border-slate-200">
          <span class="font-bold ${Number(room.tenant.balance) > 0 ? 'text-rose-700' : 'text-slate-700'}">${currentLang === 'id' ? 'Sisa Tagihan:' : 'Balance:'}</span>
          <div class="text-right">
            <span class="font-black font-mono text-sm ${Number(room.tenant.balance) > 0 ? 'text-rose-600' : 'text-emerald-700'}">
              Rp ${Number(room.tenant.balance || 0).toLocaleString('id-ID')}
            </span>
            <span class="ml-1 px-2 py-0.5 rounded text-[10px] font-bold ${Number(room.tenant.balance) > 0 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}">
              ${Number(room.tenant.balance) > 0 ? (currentLang === 'id' ? 'BELUM LUNAS' : 'UNPAID') : (currentLang === 'id' ? 'LUNAS' : 'PAID')}
            </span>
          </div>
        </div>
      </div>
    </div>
  `;

  const setClick = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
  };
  setClick("btn-print-receipt", () => printReceipt(room.number));
  setClick("btn-open-edit", () => openEditTenantModal(room.number));
  setClick("btn-open-renew", () => openRenewModal(room.number));
  const checkoutBtn = document.getElementById("btn-checkout-action");
  if (checkoutBtn) {
    checkoutBtn.onclick = () => processCheckout(room.number);
    checkoutBtn.setAttribute("onclick", `processCheckout('${room.number}')`);
  }

  // Tombol Pelunasan jika masih ada sisa tagihan
  const instBtn = document.getElementById("btn-open-installment");
  if (instBtn) {
    if (Number(room.tenant.balance) > 0) {
      instBtn.classList.remove("hidden");
      instBtn.onclick = () => { closeDetailModal(); openInstallmentModal(room.number); };
    } else {
      instBtn.classList.add("hidden");
    }
  }

  const detailModal = document.getElementById("detail-modal");
  if (detailModal) {
    detailModal.classList.remove("hidden");
    detailModal.style.display = "flex";
  }
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

// ================= MODAL PELUNASAN / CICILAN PEMBAYARAN =================
function openInstallmentModal(roomNum) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mencatat pembayaran!" : "Read-only mode cannot record payments!");
    return;
  }
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) {
    alert(currentLang === 'id' ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }

  const t = room.tenant;
  const balance = Number(t.balance || 0);

  const setEl = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
  setEl("inst-modal-room", `Kamar ${room.number} (${room.type})`);
  setEl("inst-modal-tenant", t.name);
  setEl("inst-modal-total-rent", `Rp ${Number(t.totalRent || (t.pricePerMonth * t.durationMonths)).toLocaleString('id-ID')}`);
  setEl("inst-modal-paid", `Rp ${Number(t.paidAmount || 0).toLocaleString('id-ID')}`);
  setEl("inst-modal-balance", `Rp ${balance.toLocaleString('id-ID')}`);

  const roomInput = document.getElementById("inst-room-num");
  if (roomInput) roomInput.value = String(room.number);

  const amountInput = document.getElementById("inst-amount-input");
  if (amountInput) {
    amountInput.value = balance > 0 ? balance : "";
    amountInput.max = balance > 0 ? balance : 999999999;
  }

  const dateInput = document.getElementById("inst-date-input");
  if (dateInput) dateInput.value = new Date().toISOString().split("T")[0];

  const modal = document.getElementById("installment-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function closeInstallmentModal() {
  const modal = document.getElementById("installment-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

async function handleInstallmentSubmit(e) {
  e.preventDefault();
  try {
    const roomNum = document.getElementById("inst-room-num").value.trim();
    const payAmount = parseInt(document.getElementById("inst-amount-input").value, 10) || 0;
    const payDate = document.getElementById("inst-date-input").value;
    const payMethod = document.getElementById("inst-method-input").value;
    const payNote = document.getElementById("inst-note-input").value.trim();

    if (payAmount <= 0) {
      alert(currentLang === 'id' ? "Nominal pembayaran harus lebih besar dari 0!" : "Amount must be greater than 0!");
      return;
    }

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === roomNum);
    if (roomIndex === -1 || !rooms[roomIndex].tenant) return;

    const t = rooms[roomIndex].tenant;
    const prevBalance = Number(t.balance || 0);
    const newPaid = Number(t.paidAmount || 0) + payAmount;
    const newBalance = Math.max(0, prevBalance - payAmount);
    const newStatus = (newBalance === 0) ? "LUNAS" : "BELUM LUNAS";
    const paymentId = "PAY-" + Date.now();

    // 1. Update Kamar
    t.paidAmount = newPaid;
    t.balance = newBalance;
    t.paymentStatus = newStatus;
    safeSet("comfyzone_master_rooms", rooms);

    // 2. Tambah Catatan Pembayaran
    const paymentRecord = {
      id: paymentId,
      date: payDate,
      roomNumber: String(roomNum),
      tenantName: t.name,
      amount: payAmount,
      method: payMethod,
      type: newBalance === 0 ? "Pelunasan" : "Pembayaran Bertahap",
      notes: payNote || (newBalance === 0 ? "Pelunasan Penuh" : `Cicilan (Sisa Rp ${newBalance.toLocaleString('id-ID')})`),
      recordedBy: currentUser ? currentUser.name : "Admin"
    };
    payments.unshift(paymentRecord);
    safeSet("comfyzone_master_payments", payments);

    // 3. Update Riwayat Aktif
    const histIdx = history.findIndex(h => h.trxId === t.trxId || (String(h.roomNumber) === roomNum && h.status === "AKTIF"));
    if (histIdx !== -1) {
      history[histIdx].paidAmount = newPaid;
      history[histIdx].balance = newBalance;
      history[histIdx].paymentStatus = newStatus;
      safeSet("comfyzone_master_history", history);
    }

    closeInstallmentModal();
    renderAll();

    // 4. Sinkronkan ke Google Sheets
    sendToCloud({
      action: "payment",
      roomNumber: String(roomNum),
      payment: paymentRecord,
      newPaidAmount: newPaid,
      newBalance: newBalance,
      paymentStatus: newStatus
    });

    const askPrint = confirm(currentLang === 'id'
      ? `Pembayaran Rp ${payAmount.toLocaleString('id-ID')} untuk Kamar ${roomNum} (${t.name}) BERHASIL dicatat!\nStatus: ${newStatus}${newBalance > 0 ? ` (Sisa Rp ${newBalance.toLocaleString('id-ID')})` : ''}.\n\nCetak Kuitansi Pembayaran?`
      : `Payment recorded successfully! Print receipt now?`);
    if (askPrint) {
      printReceipt(roomNum);
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ================= STATISTIK & DASHBOARD =================
let selectedCustomMonth = "";
let customStartDate = "";
let customEndDate = "";
let viewingYearMonth = {
  year: new Date().getFullYear(),
  month: new Date().getMonth()
};

function formatMonthYearLabel(year, monthIdx, lang = currentLang) {
  const monthsId = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const mList = (lang === 'en') ? monthsEn : monthsId;
  return `${mList[monthIdx]} ${year}`;
}

function setPeriodFilter(period) {
  currentPeriod = period;
  const now = new Date();
  const byDateBar = document.getElementById("dashboard-by-date-bar");

  if (period === 'month') {
    viewingYearMonth = { year: now.getFullYear(), month: now.getMonth() };
    if (byDateBar) byDateBar.classList.add("hidden");
  } else if (period === 'prev_month') {
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    viewingYearMonth = { year: prevDate.getFullYear(), month: prevDate.getMonth() };
    if (byDateBar) byDateBar.classList.add("hidden");
  } else if (period === 'year') {
    if (byDateBar) byDateBar.classList.add("hidden");
  } else if (period === 'by_date') {
    if (byDateBar) {
      byDateBar.classList.remove("hidden");
      // Scroll smoothly to byDateBar if needed
      byDateBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    const startInput = document.getElementById("filter-range-start");
    const endInput = document.getElementById("filter-range-end");
    if (startInput && endInput && startInput.value && endInput.value) {
      applyCustomDateRange();
      return;
    }
  }

  // Update styling 4 tombol filter sesuai permintaan: Bulan Ini, Bulan Lalu, Tahun Ini, By Date
  ['month', 'prev_month', 'year', 'by_date'].forEach(p => {
    const btn = document.getElementById(`filter-btn-${p}`);
    if (btn) {
      btn.className = (p === period) 
        ? "px-3 py-1.5 rounded-lg bg-teal-800 text-white font-bold shadow-xs text-xs transition" 
        : "px-3 py-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition text-xs font-semibold";
    }
  });

  if (period !== 'by_date') {
    updateDashboardWithFilter();
  }
}

function setCustomMonthFilter(ymStr) {
  if (!ymStr) return;
  selectedCustomMonth = ymStr;
  currentPeriod = "custom_month";

  const [yStr, mStr] = ymStr.split('-');
  const y = parseInt(yStr, 10);
  const m = parseInt(mStr, 10) - 1;
  viewingYearMonth = { year: y, month: m };

  // Set 'by_date' as active button
  ['month', 'prev_month', 'year', 'by_date'].forEach(p => {
    const btn = document.getElementById(`filter-btn-${p}`);
    if (btn) {
      btn.className = (p === 'by_date')
        ? "px-3 py-1.5 rounded-lg bg-teal-800 text-white font-bold shadow-xs text-xs transition"
        : "px-3 py-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition text-xs font-semibold";
    }
  });

  updateDashboardWithFilter();
}

function navigateMonth(offset) {
  viewingYearMonth.month += offset;
  if (viewingYearMonth.month < 0) {
    viewingYearMonth.month = 11;
    viewingYearMonth.year -= 1;
  } else if (viewingYearMonth.month > 11) {
    viewingYearMonth.month = 0;
    viewingYearMonth.year += 1;
  }

  const ymStr = `${viewingYearMonth.year}-${String(viewingYearMonth.month + 1).padStart(2, '0')}`;
  const monthInput = document.getElementById("filter-custom-month");
  if (monthInput) monthInput.value = ymStr;

  selectedCustomMonth = ymStr;
  currentPeriod = "custom_month";

  ['month', 'prev_month', 'year', 'by_date'].forEach(p => {
    const btn = document.getElementById(`filter-btn-${p}`);
    if (btn) {
      btn.className = (p === 'by_date')
        ? "px-3 py-1.5 rounded-lg bg-teal-800 text-white font-bold shadow-xs text-xs transition"
        : "px-3 py-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition text-xs font-semibold";
    }
  });

  updateDashboardWithFilter();
}

function applyCustomDateRange() {
  const startInput = document.getElementById("filter-range-start");
  const endInput = document.getElementById("filter-range-end");
  if (!startInput || !endInput || !startInput.value || !endInput.value) {
    alert(currentLang === 'id' ? "Silakan pilih tanggal mulai dan selesai!" : "Please select both start and end dates!");
    return;
  }

  if (startInput.value > endInput.value) {
    alert(currentLang === 'id' ? "Tanggal mulai tidak boleh lebih besar dari tanggal selesai!" : "Start date cannot be after end date!");
    return;
  }

  customStartDate = startInput.value;
  customEndDate = endInput.value;
  currentPeriod = "custom_range";

  ['month', 'prev_month', 'year', 'by_date'].forEach(p => {
    const btn = document.getElementById(`filter-btn-${p}`);
    if (btn) {
      btn.className = (p === 'by_date')
        ? "px-3 py-1.5 rounded-lg bg-teal-800 text-white font-bold shadow-xs text-xs transition"
        : "px-3 py-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition text-xs font-semibold";
    }
  });

  updateDashboardWithFilter();
}

function resetToCurrentMonth() {
  const now = new Date();
  const ymStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthInput = document.getElementById("filter-custom-month");
  if (monthInput) monthInput.value = ymStr;
  setPeriodFilter('month');
}

function updateDashboardWithFilter() {
  const now = new Date();
  let start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  let end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  let labelText = `${formatMonthYearLabel(now.getFullYear(), now.getMonth())} (${currentLang === 'id' ? 'Bulan Ini' : 'This Month'})`;

  if (currentPeriod === "today") {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    labelText = currentLang === 'id' ? 'Hari Ini' : 'Today';
  } else if (currentPeriod === "7days") {
    start = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
    start.setHours(0, 0, 0, 0);
    end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    labelText = currentLang === 'id' ? '7 Hari Terakhir' : 'Last 7 Days';
  } else if (currentPeriod === "prev_month") {
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    start = new Date(prevDate.getFullYear(), prevDate.getMonth(), 1, 0, 0, 0, 0);
    end = new Date(prevDate.getFullYear(), prevDate.getMonth() + 1, 0, 23, 59, 59, 999);
    labelText = `${formatMonthYearLabel(prevDate.getFullYear(), prevDate.getMonth())} (${currentLang === 'id' ? 'Bulan Lalu' : 'Last Month'})`;
  } else if (currentPeriod === "year") {
    start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
    end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
    labelText = `${currentLang === 'id' ? 'Tahun' : 'Year'} ${now.getFullYear()}`;
  } else if (currentPeriod === "custom_month") {
    let ym = selectedCustomMonth;
    if (!ym) {
      ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }
    const [yStr, mStr] = ym.split('-');
    const y = parseInt(yStr, 10);
    const m = parseInt(mStr, 10) - 1;
    start = new Date(y, m, 1, 0, 0, 0, 0);
    end = new Date(y, m + 1, 0, 23, 59, 59, 999);
    labelText = formatMonthYearLabel(y, m);
  } else if (currentPeriod === "custom_range") {
    if (customStartDate && customEndDate) {
      const [sy, sm, sd] = customStartDate.split('-').map(Number);
      const [ey, em, ed] = customEndDate.split('-').map(Number);
      start = new Date(sy, sm - 1, sd, 0, 0, 0, 0);
      end = new Date(ey, em - 1, ed, 23, 59, 59, 999);
      labelText = `${customStartDate} s/d ${customEndDate}`;
    }
  }

  // Update badge dan label tampilan periode
  const badgeEl = document.getElementById("chart-finance-badge");
  const labelEl = document.getElementById("period-display-label");
  const periodBadge = document.getElementById("period-display-badge");
  const navMonthLabel = document.getElementById("nav-month-label");

  if (badgeEl) badgeEl.innerText = labelText;
  if (labelEl) labelEl.innerText = labelText;
  if (periodBadge) periodBadge.innerText = labelText;
  if (navMonthLabel) {
    navMonthLabel.innerText = formatMonthYearLabel(viewingYearMonth.year, viewingYearMonth.month);
  }

  const fin = (typeof getFilteredFinancialData === 'function') 
    ? getFilteredFinancialData() 
    : { totalRev: 0, totalExp: 0, netProfit: 0, revenueItems: [], expenseItems: [] };

  const totalRevenue = fin.totalRev;
  const totalExpense = fin.totalExp;
  const netProfit = fin.netProfit;

  const statRev = document.getElementById("stat-revenue");
  if (statRev) statRev.innerText = "Rp " + totalRevenue.toLocaleString("id-ID");
  const statRevTrx = document.getElementById("stat-revenue-trx");
  if (statRevTrx) statRevTrx.innerText = `${fin.revenueItems.length} ${currentLang === 'id' ? 'Transaksi' : 'Transactions'}`;

  const statExp = document.getElementById("stat-expense");
  if (statExp) statExp.innerText = "Rp " + totalExpense.toLocaleString("id-ID");
  const statExpCnt = document.getElementById("stat-expense-count");
  if (statExpCnt) statExpCnt.innerText = `${fin.expenseItems.length} ${currentLang === 'id' ? 'Catatan' : 'Records'}`;

  const statProfit = document.getElementById("stat-net-profit");
  if (statProfit) {
    statProfit.innerText = "Rp " + netProfit.toLocaleString("id-ID");
    statProfit.className = `text-2xl font-black mt-1 font-mono ${netProfit >= 0 ? 'text-teal-800' : 'text-rose-600'}`;
  }

  const totalRooms = rooms.length || 26;
  const occupied = rooms.filter(r => r.status === "OCCUPIED" && r.tenant).length;
  const vacant = totalRooms - occupied;
  const occupancyRate = ((occupied / totalRooms) * 100).toFixed(1);

  const statOcc = document.getElementById("stat-occupied");
  if (statOcc) statOcc.innerHTML = `${occupied} <span class="text-sm font-normal text-slate-400">/ 26</span>`;
  const statOccRate = document.getElementById("stat-occupancy-rate");
  if (statOccRate) statOccRate.innerText = `${occupancyRate}% ${currentLang === 'id' ? 'Terisi' : 'Occupied'}`;

  renderCharts(totalRevenue, totalExpense, netProfit, occupied, vacant);
}

// ================= RIWAYAT SEWA =================
function renderHistoryTable() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;
  const search = (document.getElementById("history-search-input")?.value || "").toLowerCase();

  const filtered = history.filter(item => 
    (item.roomNumber || "").toLowerCase().includes(search) || 
    (item.name || "").toLowerCase().includes(search) ||
    (item.phone || "").toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center py-8 text-slate-400">${currentLang === 'id' ? 'Belum ada data riwayat.' : 'No history records found.'}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(item => `
    <tr class="hover:bg-slate-50 border-b">
      <td class="p-2.5 font-bold text-slate-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${item.roomNumber}</td>
      <td class="p-2.5"><strong class="text-slate-800">${item.name}</strong></td>
      <td class="p-2.5 font-mono">${item.phone || '-'}</td>
      <td class="p-2.5 font-mono text-slate-600">${item.startDate}</td>
      <td class="p-2.5 font-mono font-bold text-teal-900">${item.endDate}</td>
      <td class="p-2.5 text-center">${item.durationMonths} ${currentLang === 'id' ? 'Bulan' : 'Mo'}</td>
      <td class="p-2.5 text-right font-bold text-emerald-700 font-mono">Rp ${Number(item.totalPayment || 0).toLocaleString('id-ID')}</td>
      <td class="p-2.5 text-center">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.status === 'AKTIF' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">
          ${item.status}
        </span>
      </td>
      <td class="p-2.5 font-mono text-slate-500">${item.checkoutDate || '-'}</td>
    </tr>
  `).join("");
}

// ================= DENAH CEPAT (GRID) =================
function renderQuickGrid() {
  const container = document.getElementById("quick-grid");
  if (!container) return;

  container.innerHTML = rooms.map(r => {
    let bgClass = "bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200";
    if (r.status === "OCCUPIED" && r.tenant) {
      const days = getDaysRemaining(r.tenant.endDate);
      if (days < 0) {
        bgClass = "bg-rose-100 text-rose-800 border-rose-400 font-black animate-pulse hover:bg-rose-200";
      } else if (days <= 3) {
        bgClass = "bg-amber-100 text-amber-800 border-amber-400 font-bold hover:bg-amber-200";
      } else {
        bgClass = "bg-teal-100 text-teal-800 border-teal-300 font-bold hover:bg-teal-200";
      }
    }

    return `
      <button onclick="handleRoomQuickClick('${r.number}')" class="p-2 border rounded-lg text-center text-xs transition ${bgClass}">
        <div class="font-black text-sm">${r.number}</div>
        <div class="text-[9px] truncate opacity-80">${r.status === "OCCUPIED" && r.tenant ? r.tenant.name.split(' ')[0] : (currentLang === 'id' ? 'Kosong' : 'Vacant')}</div>
      </button>
    `;
  }).join("");
}

function handleRoomQuickClick(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (room && room.status === "OCCUPIED" && room.tenant) {
    showRoomDetail(roomNum);
  } else {
    openCheckinModal(roomNum);
  }
}

// ================= BIAYA OPERASIONAL =================
async function handleExpenseSubmit(e) {
  e.preventDefault();
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa menambah pengeluaran!" : "Read-only mode cannot add expenses!");
    return;
  }

  try {
    const category = document.getElementById("expense-category").value;
    const amount = parseInt(document.getElementById("expense-amount").value) || 0;
    const date = document.getElementById("expense-date").value;
    const note = document.getElementById("expense-note").value.trim();

    const newExpense = {
      id: "EXP-" + Date.now(),
      category,
      amount,
      date,
      note: note || "-"
    };
    expenses.unshift(newExpense);
    safeSet("comfyzone_master_expenses", expenses);

    document.getElementById("expense-amount").value = "";
    document.getElementById("expense-note").value = "";
    renderAll();

    sendToCloud({ action: "add_expense", expense: newExpense });
    alert(currentLang === 'id' ? "Biaya Operasional berhasil disimpan!" : "Operating expense saved successfully!");
  } catch (err) {
    alert("Error: " + err.message);
  }
}

function renderExpenses() {
  const tbody = document.getElementById("expense-table-body");
  if (!tbody) return;

  if (expenses.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center py-6 text-slate-400">${currentLang === 'id' ? 'Belum ada pengeluaran.' : 'No expenses recorded.'}</td></tr>`;
    document.getElementById("expense-table-total").innerText = "Rp 0";
    return;
  }

  const isReadOnly = isReadOnlyUser();
  let total = 0;
  tbody.innerHTML = expenses.map(item => {
    total += Number(item.amount || 0);
    return `
      <tr class="hover:bg-slate-50 border-b">
        <td class="p-2.5 font-mono text-[11px] text-slate-600">${item.date}</td>
        <td class="p-2.5 font-bold text-slate-800">${item.category}</td>
        <td class="p-2.5 text-slate-600">${item.note}</td>
        <td class="p-2.5 text-right font-bold text-rose-600 font-mono">Rp ${Number(item.amount).toLocaleString('id-ID')}</td>
        <td class="p-2.5 text-center write-action-col">
          ${!isReadOnly ? `
            <button onclick="deleteExpense('${item.id}')" class="text-slate-400 hover:text-rose-600 p-1" title="Hapus"><i class="fa-solid fa-trash"></i></button>
          ` : '-'}
        </td>
      </tr>
    `;
  }).join("");
  document.getElementById("expense-table-total").innerText = "Rp " + total.toLocaleString('id-ID');
}

async function deleteExpense(id) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa menghapus!" : "Read-only mode cannot delete!");
    return;
  }

  if (confirm(currentLang === 'id' ? "Hapus catatan biaya ini?" : "Delete this expense record?")) {
    expenses = expenses.filter(e => String(e.id) !== String(id));
    safeSet("comfyzone_master_expenses", expenses);
    renderAll();
    sendToCloud({ action: "delete_expense", id: id });
  }
}

// ================= MANAJEMEN PENGGUNA =================
async function handleUserSubmit(e) {
  e.preventDefault();
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa menambah user!" : "Read-only mode cannot add users!");
    return;
  }

  try {
    const name = document.getElementById("user-fullname").value.trim();
    const username = document.getElementById("user-new-username").value.trim().toLowerCase();
    const password = document.getElementById("user-new-password").value.trim();
    const role = document.getElementById("user-new-role").value;

    if (users.some(u => u.username.toLowerCase() === username)) {
      alert(currentLang === 'id' ? "Username sudah digunakan!" : "Username already exists!");
      return;
    }

    const newUser = { username, password, name, role };
    users.push(newUser);
    safeSet("comfyzone_master_users", users);

    document.getElementById("user-fullname").value = "";
    document.getElementById("user-new-username").value = "";
    document.getElementById("user-new-password").value = "";
    renderUsers();

    sendToCloud({ action: "add_user", user: newUser });
    alert(currentLang === 'id' ? `User @${username} berhasil didaftarkan & tersimpan ke Google Sheets!` : `User @${username} registered successfully!`);
  } catch (err) {
    alert("Error: " + err.message);
  }
}

function renderUsers() {
  const tbody = document.getElementById("user-table-body");
  if (!tbody) return;

  tbody.innerHTML = users.map(u => {
    const isSelf = currentUser && u.username === currentUser.username;
    const isAdmin = currentUser && currentUser.role === "Admin";

    let actionBtn = "";
    if (isSelf) {
      actionBtn = `<span class="text-teal-700 font-bold text-[10px]">${currentLang === 'id' ? 'Aktif (Anda)' : 'Active (You)'}</span>`;
    } else if (isAdmin) {
      actionBtn = `<button onclick="deleteUser('${u.username}')" class="text-rose-500 hover:text-rose-700 p-1" title="Hapus"><i class="fa-solid fa-trash"></i></button>`;
    } else {
      actionBtn = `<span class="text-slate-300">-</span>`;
    }

    return `
      <tr class="hover:bg-slate-50 border-b">
        <td class="p-2.5 font-bold text-slate-800">${u.name}</td>
        <td class="p-2.5 font-mono text-slate-600">@${u.username}</td>
        <td class="p-2.5"><span class="px-2 py-0.5 rounded text-[10px] bg-slate-100 font-bold">${u.role}</span></td>
        <td class="p-2.5 text-center">${actionBtn}</td>
      </tr>
    `;
  }).join("");
}

async function deleteUser(username) {
  if (confirm(currentLang === 'id' ? `Hapus pengguna @${username}?` : `Delete user @${username}?`)) {
    users = users.filter(u => u.username !== username);
    safeSet("comfyzone_master_users", users);
    renderUsers();
    sendToCloud({ action: "delete_user", username: username });
  }
}

// ================= TABS & RENDER UTAMA =================
function renderAll() {
  if (!currentUser) return;
  checkExpirations();
  updateDashboardWithFilter();
  renderQuickGrid();
  renderRooms();
  renderHistoryTable();
  renderExpenses();
  renderUsers();
  if (typeof renderMaintenanceTab === 'function') {
    renderMaintenanceTab();
  }
}

function switchTab(tabName) {
  if (!currentUser) return;
  try {
    localStorage.setItem("comfyzone_active_tab", tabName);
  } catch (e) {}

  ['dashboard', 'rooms', 'history', 'expenses', 'users', 'maintenance'].forEach(t => {
    const tabEl = document.getElementById(`tab-${t}`);
    if (tabEl) tabEl.classList.add("hidden");
    const nav = document.getElementById(`nav-${t}`);
    if (nav) {
      if (t === 'expenses') {
        nav.className = "px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition";
      } else {
        nav.className = "px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-teal-700 transition";
      }
    }
  });

  const activeTabEl = document.getElementById(`tab-${tabName}`);
  if (activeTabEl) activeTabEl.classList.remove("hidden");
  const activeNav = document.getElementById(`nav-${tabName}`);
  if (activeNav) activeNav.className = "px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-900 shadow-sm transition";

  if (tabName === "dashboard") updateDashboardWithFilter();
  else if (tabName === "rooms") renderRooms();
  else if (tabName === "history") renderHistoryTable();
  else if (tabName === "expenses") renderExpenses();
  else if (tabName === "users") renderUsers();
  else if (tabName === "maintenance") {
    if (typeof renderMaintenanceTab === 'function') renderMaintenanceTab();
  }
}
