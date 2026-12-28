// ====================================================================
// ACTIONS.JS - KAMUS BAHASA, CHECK-IN, PERPANJANG, EDIT, DETAIL & PENGELOLAAN
// ComfyZone Lombok (Jl. Pesut - Ampenan)
// ====================================================================

const i18nDict = {
  id: {
    usernameLabel: "Username", passwordLabel: "Password", loginError: "Username atau password salah!",
    loginBtn: "Masuk ke Sistem", navDashboard: "Dashboard", navRooms: "Kamar", navHistory: "Riwayat",
    navExpenses: "Operasional", navMaintenance: "Maintenance", navUsers: "Pengguna",
    btnInstall: "Install", btnSync: "Sinkron", syncTitle: "Sinkronkan Ulang",
    syncingText: "Menyinkronkan data dengan Google Sheets...",
    alertTitle: "Perhatian: Jadwal Jatuh Tempo (H-14, H-10, H-7, H-3) & Kamar Nunggak!",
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
    legendOccupied: "Terhuni", legendBooked: "Akan Terhuni", legendH7: "Akan Jatuh Tempo", legendOverdue: "Nunggak", legendVacant: "Kosong",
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
    thName: "Nama", thUser: "Username", thRole: "Role", checkinHeading: "Formulir Check-In / Booking",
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
    alertTitle: "Attention: Leases Due (14, 10, 7, 3 Days) & Overdue Rooms!",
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
    legendOccupied: "Occupied", legendBooked: "Booked", legendH7: "Due Soon", legendOverdue: "Overdue", legendVacant: "Vacant",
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
    thName: "Name", thUser: "Username", thRole: "Role", checkinHeading: "Check-In / Booking Form",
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
    const bookings = Array.isArray(r.bookings) ? r.bookings : [];
    const hasBookings = bookings.length > 0;
    const days = isOccupied ? getDaysRemaining(r.tenant.endDate) : null;
    const hasBalance = isOccupied && Number(r.tenant.balance || 0) > 0;
    const isNunggak = isOccupied && (days < 0 || hasBalance);
    let badge = "";

    if (isOccupied) {
      if (days < 0) {
        badge = `<span class="bg-red-600 text-white font-black px-2 py-0.5 rounded text-[10px]">Nunggak ${Math.abs(days)}h</span>`;
      } else if (days === 0) {
        badge = `<span class="bg-orange-600 text-white font-black px-2 py-0.5 rounded text-[10px]">${currentLang === 'id' ? 'Hari Ini' : 'Today'}</span>`;
      } else if (days <= 3) {
        badge = `<span class="bg-orange-100 text-orange-800 border border-orange-300 font-bold px-2 py-0.5 rounded text-[10px]">H-${days} (${days} ${currentLang === 'id' ? 'Hari' : 'Days'})</span>`;
      } else if (days <= 7) {
        badge = `<span class="bg-amber-100 text-amber-800 border border-amber-300 font-bold px-2 py-0.5 rounded text-[10px]">H-${days} (${days} ${currentLang === 'id' ? 'Hari' : 'Days'})</span>`;
      } else if (days <= 10) {
        badge = `<span class="bg-indigo-100 text-indigo-800 border border-indigo-300 font-bold px-2 py-0.5 rounded text-[10px]">H-${days} (${days} ${currentLang === 'id' ? 'Hari' : 'Days'})</span>`;
      } else if (days <= 14) {
        badge = `<span class="bg-teal-100 text-teal-800 border border-teal-300 font-bold px-2 py-0.5 rounded text-[10px]">H-${days} (${days} ${currentLang === 'id' ? 'Hari' : 'Days'})</span>`;
      }
    }

    const statusBadgeClass = isOccupied
      ? (isNunggak ? 'bg-red-600 text-white' : 'bg-emerald-100 text-emerald-800')
      : (hasBookings ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-500');
    const statusBadgeText = isOccupied
      ? (isNunggak ? (currentLang === 'id' ? 'Nunggak' : 'Overdue') : (currentLang === 'id' ? 'Terhuni' : 'Occupied'))
      : (hasBookings ? (currentLang === 'id' ? 'Akan Terhuni' : 'Booked') : (currentLang === 'id' ? 'Kosong' : 'Vacant'));
    const cardBorderClass = isOccupied
      ? (isNunggak ? 'border-red-400 bg-red-50/25' : 'border-slate-300')
      : (hasBookings ? 'border-sky-300 bg-sky-50/15' : 'border-dashed border-teal-300 bg-teal-50/20');

    const bookingsBlock = hasBookings ? `
      <div class="mt-2.5 space-y-1.5">
        ${bookings.map(b => {
          const bBal = Number(b.balance || 0);
          const bPaid = Number(b.paidAmount || 0);
          const bDep = Number(b.depositAmount || 0);
          return `
            <div class="p-2.5 bg-sky-50/90 rounded-lg text-xs border border-sky-200 space-y-1">
              <div class="flex justify-between items-center gap-1">
                <span class="text-[10px] font-black uppercase tracking-wider text-sky-700">
                  <i class="fa-solid fa-calendar-check mr-1"></i>Booking
                </span>
                <span class="text-[10px] font-mono font-bold text-sky-900">Masuk: ${b.startDate}</span>
              </div>
              <p class="font-bold text-slate-800 truncate">${b.name}</p>
              <div class="flex flex-wrap items-center justify-between gap-1 text-[10px]">
                <span class="text-slate-600 font-mono">DP: Rp ${bPaid.toLocaleString('id-ID')}</span>
                ${bBal > 0
                  ? `<span class="font-bold text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded">Sisa: Rp ${bBal.toLocaleString('id-ID')}</span>`
                  : `<span class="font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Lunas</span>`}
              </div>
              ${bDep > 0 ? `<div class="text-[10px] text-sky-800 font-semibold"><i class="fa-solid fa-vault mr-1"></i>Deposit: Rp ${bDep.toLocaleString('id-ID')}</div>` : ''}
              ${!isReadOnly ? `
                <div class="pt-1.5 border-t border-sky-200/80 flex flex-wrap gap-1">
                  ${!isOccupied ? `
                    <button onclick="confirmBookingCheckin('${r.number}', '${b.id}')" class="flex-1 py-1 px-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[10px] transition">
                      <i class="fa-solid fa-right-to-bracket mr-0.5"></i> Check-In
                    </button>
                  ` : ''}
                  <button onclick="printReceipt('${r.number}', '${b.id}')" class="py-1 px-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold rounded text-[10px]" title="Kuitansi Booking">
                    <i class="fa-solid fa-receipt"></i>
                  </button>
                  <button onclick="openCancelBookingModal('${r.number}', '${b.id}')" class="py-1 px-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold rounded text-[10px]">
                    Batal
                  </button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    ` : '';

    return `
      <div class="bg-white border rounded-xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between p-4 ${cardBorderClass}">
        <div>
          <div class="flex justify-between items-start">
            <div>
              <span class="text-xs font-bold text-slate-400">${currentLang === 'id' ? 'LT' : 'FL'} ${r.floor}</span>
              <h3 class="text-xl font-black text-slate-800 leading-tight">${currentLang === 'id' ? 'Kamar' : 'Room'} ${r.number}</h3>
              <span class="inline-block mt-0.5 px-2 py-0.5 text-[10px] font-bold rounded ${r.type === 'Suite' || r.type === 'Deluxe' ? 'bg-purple-100 text-purple-700' : (r.type === 'Superior+' ? 'bg-teal-100 text-teal-800' : 'bg-blue-100 text-blue-700')}">${r.type === 'Deluxe' ? 'Suite' : r.type}</span>
            </div>
            <span class="px-2.5 py-1 text-xs font-bold rounded-full ${statusBadgeClass}">
              ${statusBadgeText}
            </span>
          </div>
          <div class="mt-3 pt-3 border-t text-[11px] text-slate-500 space-y-1">
            <div><i class="fa-solid fa-bolt text-amber-500 mr-1"></i> ${currentLang === 'id' ? 'Listrik: Penghuni' : 'Electricity: Tenant'}</div>
            <div><i class="fa-solid fa-droplet text-cyan-500 mr-1"></i> ${currentLang === 'id' ? 'Air: Pemilik (Gratis)' : 'Water: Owner (Free)'}</div>
            <div><i class="fa-solid fa-wifi text-teal-600 mr-1"></i> ${currentLang === 'id' ? 'Wi-Fi & Kebersihan: Pemilik (Gratis)' : 'Wi-Fi & Cleaning: Owner (Free)'}</div>
          </div>
          ${isOccupied ? `
            <div class="mt-3 p-2.5 bg-slate-50 rounded-lg text-xs border border-slate-200">
              <p class="font-bold text-slate-800 truncate"><i class="fa-solid fa-user mr-1 text-slate-400"></i> ${r.tenant.name}</p>
              <p class="text-[11px] text-slate-500 mt-1 font-mono">s/d ${r.tenant.endDate}</p>
              ${Number(r.tenant.depositAmount || 0) > 0 ? `
                <p class="text-[10px] text-sky-700 font-semibold mt-1"><i class="fa-solid fa-vault mr-1"></i>Deposit: Rp ${Number(r.tenant.depositAmount).toLocaleString('id-ID')}</p>
              ` : ''}
              <div class="mt-2 flex flex-wrap justify-between items-center gap-1">
                <div>${badge}</div>
                ${Number(r.tenant.balance) > 0 ? `
                  <span class="text-[10px] font-black text-white bg-red-600 px-1.5 py-0.5 rounded border border-red-700" title="${currentLang === 'id' ? 'Nunggak / Sisa Belum Lunas' : 'Remaining Balance'}">
                    ${currentLang === 'id' ? 'Nunggak:' : 'Bal:'} Rp ${Number(r.tenant.balance).toLocaleString('id-ID')}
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
          ` : (!hasBookings ? `
            <div class="mt-4 text-center py-3 bg-teal-50/40 rounded-lg border border-dashed border-teal-200 text-xs text-teal-800 font-semibold flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-door-open text-teal-600"></i>
              <span>${currentLang === 'id' ? 'Kamar Kosong (Siap Disewa)' : 'Vacant (Ready to Lease)'}</span>
            </div>
          ` : `
            <div class="mt-2.5 text-center py-1.5 px-2 bg-teal-50/60 rounded-lg border border-dashed border-teal-200 text-[10px] text-teal-800 font-semibold">
              <i class="fa-solid fa-clock mr-1"></i> Tersedia dihuni sebelum tgl ${bookings[0].startDate}
            </div>
          `)}
          ${bookingsBlock}
        </div>
        <div class="mt-4 pt-3 border-t space-y-1.5">
          ${isOccupied ? `
            <div class="grid grid-cols-2 gap-2">
              <button onclick="printReceipt('${r.number}')" class="py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-1"><i class="fa-solid fa-receipt text-[11px]"></i> ${currentLang === 'id' ? 'Kuitansi' : 'Receipt'}</button>
              <button onclick="showRoomDetail('${r.number}')" class="py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold rounded-lg text-xs flex items-center justify-center gap-1"><i class="fa-solid fa-circle-info text-[11px]"></i> ${currentLang === 'id' ? 'Detail' : 'Details'}</button>
            </div>
            ${!isReadOnly ? `
              <button onclick="openBookingModal('${r.number}')" class="w-full py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold rounded-lg text-[11px] transition flex items-center justify-center gap-1">
                <i class="fa-solid fa-calendar-plus"></i> ${currentLang === 'id' ? '+ Booking Bulan Depan / Berikutnya' : '+ Add Next Booking'}
              </button>
            ` : ''}
          ` : (hasBookings ? `
            <div class="grid grid-cols-2 gap-2">
              <button onclick="showRoomDetail('${r.number}')" class="py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold rounded-lg text-xs flex items-center justify-center gap-1 border border-sky-200"><i class="fa-solid fa-circle-info text-[11px]"></i> Detail</button>
              ${!isReadOnly ? `
                <button onclick="openCheckinModal('${r.number}')" class="py-1.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-lg text-xs shadow-xs transition flex items-center justify-center gap-1"><i class="fa-solid fa-plus"></i> Check-In</button>
              ` : `<div class="py-1.5 text-center text-slate-400 text-xs font-semibold">Booked</div>`}
            </div>
          ` : `
            ${!isReadOnly ? `
              <button onclick="openCheckinModal('${r.number}')" class="w-full py-1.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-lg text-xs shadow-xs transition flex items-center justify-center gap-1"><i class="fa-solid fa-plus mr-1"></i> Check-In / Booking</button>
            ` : `<div class="w-full py-1.5 text-center text-slate-400 text-xs font-semibold">${currentLang === 'id' ? 'Siap Disewa' : 'Available'}</div>`}
          `)}
        </div>
      </div>
    `;
  };

  f1.innerHTML = rooms.filter(r => Number(r.floor) === 1).map(createCard).join("");
  f2.innerHTML = rooms.filter(r => Number(r.floor) === 2).map(createCard).join("");
}

// ================= CHECK-IN / BOOKING MODAL (DENGAN DP & DEPOSIT) =================
function openBookingModal(roomNum) {
  openCheckinModal(roomNum, true);
}

function openCheckinModal(roomNum, forceBookingMode = false) {
  try {
    if (isReadOnlyUser()) { 
      alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa Check-In!" : "Read-only mode cannot Check-In!"); 
      return; 
    }
    const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
    if (!room) return;

    const isOccupied = Boolean(room.status === "OCCUPIED" && room.tenant);
    const shouldBook = Boolean(forceBookingMode || isOccupied);

    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    setVal("checkin-room-num", String(room.number));
    setVal("checkin-force-booking", shouldBook ? "1" : "0");
    const lbl = document.getElementById("modal-room-label");
    if (lbl) lbl.innerText = `${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number} - ${room.type}`;
    
    setVal("checkin-price", (room.price && room.price > 0) ? room.price : "");
    setVal("checkin-name", "");
    setVal("checkin-phone", "");
    setVal("checkin-email", "");
    setVal("checkin-nik", "");
    setVal("checkin-ktp-file", "");

    const defaultStartDate = isOccupied && room.tenant?.endDate
      ? addDaysToDateStr(room.tenant.endDate, 1)
      : getTodayLocalStr();
    setVal("checkin-start-date", defaultStartDate);
    setVal("checkin-duration", 1);
    setVal("checkin-pay-type", shouldBook ? "dp" : "full");
    setVal("checkin-paid-amount", "");
    setVal("checkin-deposit", "0");
    setVal("checkin-deposit-note", "");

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

function setCheckinBookingMode(isBook) {
  const roomNum = document.getElementById("checkin-room-num")?.value?.trim() || "";
  const room = rooms.find(r => String(r.number).trim() === roomNum);
  const isOccupied = Boolean(room && room.status === "OCCUPIED" && room.tenant);
  if (!isBook && isOccupied) {
    alert(currentLang === 'id'
      ? `Kamar ${roomNum} sedang terhuni oleh ${room.tenant.name}. Hanya mode Booking (Akan Terhuni) yang tersedia.`
      : `Room ${roomNum} is currently occupied. Only Booking mode is available.`);
    return;
  }
  const forceEl = document.getElementById("checkin-force-booking");
  if (forceEl) forceEl.value = isBook ? "1" : "0";
  const startEl = document.getElementById("checkin-start-date");
  const todayStr = getTodayLocalStr();
  if (!isBook && startEl && startEl.value > todayStr) {
    startEl.value = todayStr;
  }
  const payTypeEl = document.getElementById("checkin-pay-type");
  if (payTypeEl && isBook) {
    payTypeEl.value = "dp";
  }
  calcCheckinTotals();
}

function calcCheckinTotals() {
  const roomNum = document.getElementById("checkin-room-num")?.value?.trim() || "";
  const room = rooms.find(r => String(r.number).trim() === roomNum);
  const isOccupied = Boolean(room && room.status === "OCCUPIED" && room.tenant);
  const forceBooking = document.getElementById("checkin-force-booking")?.value === "1";
  const startDate = document.getElementById("checkin-start-date")?.value || "";
  const todayStr = getTodayLocalStr();
  const isBooking = forceBooking || isOccupied || (Boolean(startDate) && startDate > todayStr);

  const btnCheckinMode = document.getElementById("mode-btn-checkin");
  const btnBookingMode = document.getElementById("mode-btn-booking");
  if (btnCheckinMode && btnBookingMode) {
    if (isBooking) {
      btnCheckinMode.className = "py-1.5 px-2 rounded-md text-[11px] font-semibold transition text-slate-600 hover:bg-slate-200";
      btnBookingMode.className = "py-1.5 px-2 rounded-md text-[11px] font-bold transition bg-sky-700 text-white shadow-xs";
    } else {
      btnCheckinMode.className = "py-1.5 px-2 rounded-md text-[11px] font-bold transition bg-teal-800 text-white shadow-xs";
      btnBookingMode.className = "py-1.5 px-2 rounded-md text-[11px] font-semibold transition text-slate-600 hover:bg-slate-200";
    }
  }

  const banner = document.getElementById("checkin-mode-banner");
  const submitLabel = document.getElementById("btn-checkin-submit-label");
  const submitBtn = document.getElementById("btn-checkin-submit");

  if (banner) {
    banner.classList.remove("hidden");
    if (isBooking) {
      banner.className = "p-2.5 rounded-lg border text-[11px] font-semibold bg-sky-50 border-sky-200 text-sky-900";
      banner.innerHTML = isOccupied
        ? `<i class="fa-solid fa-calendar-plus text-sky-600 mr-1"></i> Mode <strong>BOOKING (Akan Terhuni)</strong> — Kamar sedang terhuni s/d ${room.tenant.endDate}. DP tidak masuk Revenue sebelum tamu Check-In aktual dan tetap bisa dibatalkan/refund.`
        : `<i class="fa-solid fa-calendar-check text-sky-600 mr-1"></i> Mode <strong>BOOKING (Akan Terhuni)</strong> — DP belum masuk Revenue sebelum Check-In, kamar tetap bisa disewa sebelum tgl masuk, dan tersedia opsi <strong>Batalkan / Refund DP</strong>.`;
      if (submitLabel) submitLabel.innerText = currentLang === 'id' ? "Simpan Booking" : "Save Booking";
      if (submitBtn) submitBtn.className = "px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-lg shadow-sm transition";
    } else {
      banner.className = "p-2.5 rounded-lg border text-[11px] font-semibold bg-emerald-50 border-emerald-200 text-emerald-900";
      banner.innerHTML = `<i class="fa-solid fa-right-to-bracket text-emerald-600 mr-1"></i> Mode <strong>CHECK-IN LANGSUNG (Terhuni)</strong> — Sewa/DP terbayar dialokasikan ke masing-masing bulan sewa. Deposit (jika ada) ditahan sebagai titipan.`;
      if (submitLabel) submitLabel.innerText = currentLang === 'id' ? "Simpan Check-In" : "Save Check-In";
      if (submitBtn) submitBtn.className = "px-5 py-2 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-lg shadow-sm transition";
    }
  }

  const price = parseInt(document.getElementById("checkin-price")?.value, 10) || 0;
  const dur = parseInt(document.getElementById("checkin-duration")?.value, 10) || 1;
  const totalRent = price * dur;
  const payType = document.getElementById("checkin-pay-type")?.value || "full";
  const paidWrapper = document.getElementById("checkin-paid-amount-wrapper");
  const paidInput = document.getElementById("checkin-paid-amount");
  const depositVal = Math.max(0, parseInt(document.getElementById("checkin-deposit")?.value, 10) || 0);

  const previewTotal = document.getElementById("checkin-total-rent-preview");
  const previewPaid = document.getElementById("checkin-rent-paid-preview");
  const previewDep = document.getElementById("checkin-deposit-preview");
  const previewBalance = document.getElementById("checkin-balance-preview");
  const previewCash = document.getElementById("checkin-total-cash-preview");

  if (previewTotal) previewTotal.innerText = "Rp " + totalRent.toLocaleString("id-ID");

  let paidRent = totalRent;
  if (payType === "full") {
    if (paidWrapper) paidWrapper.classList.add("hidden");
    if (paidInput) paidInput.value = totalRent;
    paidRent = totalRent;
  } else {
    if (paidWrapper) paidWrapper.classList.remove("hidden");
    paidRent = Math.max(0, parseInt(paidInput?.value, 10) || 0);
  }

  const balance = Math.max(0, totalRent - paidRent);
  const totalCash = paidRent + depositVal;

  if (previewPaid) previewPaid.innerText = "Rp " + paidRent.toLocaleString("id-ID");
  if (previewDep) previewDep.innerText = "Rp " + depositVal.toLocaleString("id-ID");
  if (previewCash) previewCash.innerText = "Rp " + totalCash.toLocaleString("id-ID");
  if (previewBalance) {
    previewBalance.innerHTML = balance > 0
      ? `<span class="text-rose-600 font-black">Rp ${balance.toLocaleString('id-ID')} (BELUM LUNAS)</span>`
      : `<span class="text-emerald-700 font-bold">Rp 0 (LUNAS)</span>`;
  }
}

async function handleCheckinSubmit(e) {
  e.preventDefault();
  try {
    const roomNum = document.getElementById("checkin-room-num").value.trim();
    const forceBooking = document.getElementById("checkin-force-booking")?.value === "1";
    const name = document.getElementById("checkin-name").value.trim();
    const phone = document.getElementById("checkin-phone").value.trim();
    const email = document.getElementById("checkin-email").value.trim();
    const nik = document.getElementById("checkin-nik").value.trim();
    const startDate = document.getElementById("checkin-start-date").value;
    const duration = parseInt(document.getElementById("checkin-duration").value, 10) || 1;
    const price = parseInt(document.getElementById("checkin-price").value, 10) || 0;
    const payType = document.getElementById("checkin-pay-type").value;
    const depositAmount = Math.max(0, parseInt(document.getElementById("checkin-deposit")?.value, 10) || 0);
    const depositNote = (document.getElementById("checkin-deposit-note")?.value || "").trim();

    if (price <= 0) {
      alert(currentLang === 'id' ? "Harap masukkan harga sewa yang valid!" : "Please enter a valid rental price!");
      return;
    }

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === String(roomNum).trim());
    if (roomIndex === -1) return;

    const todayStr = getTodayLocalStr();
    const roomIsOccupied = Boolean(rooms[roomIndex].status === "OCCUPIED" && rooms[roomIndex].tenant);
    const isBooking = forceBooking || roomIsOccupied || (startDate > todayStr);

    if (!isBooking && roomIsOccupied) {
      alert(currentLang === 'id'
        ? "Kamar sedang terhuni! Silakan pilih tanggal mulai di masa depan untuk Booking atau Check-Out penghuni saat ini terlebih dahulu."
        : "Room is currently occupied! Please select a future start date for Booking or Check-Out current tenant first.");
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
      : Math.max(0, parseInt(document.getElementById("checkin-paid-amount").value, 10) || 0);
    const balance = Math.max(0, totalRent - paidAmount);
    const paymentStatus = balance === 0 ? "LUNAS" : "BELUM LUNAS";
    const paymentTypeLabel = (payType === "full") ? "Lunas Penuh" : "Down Payment (DP)";

    if (isBooking) {
      const bookingId = "BKG-" + Date.now();
      const bookingData = {
        id: bookingId,
        trxId,
        roomNumber: String(roomNum),
        name,
        phone,
        email: email || "comfyzone360@gmail.com",
        nik,
        ktpPhoto: base64KTP || "",
        startDate,
        endDate: endDateStr,
        durationMonths: duration,
        pricePerMonth: price,
        totalRent,
        paidAmount,
        balance,
        depositAmount,
        depositNote,
        paymentStatus,
        paymentType: paymentTypeLabel,
        checkedIn: false,
        bookingStatus: "BOOKED",
        createdAt: todayStr,
        notes: `Booking Masuk ${startDate} (DP Rp ${paidAmount.toLocaleString('id-ID')}${depositAmount > 0 ? `, Deposit Rp ${depositAmount.toLocaleString('id-ID')}` : ''})`
      };

      if (!Array.isArray(rooms[roomIndex].bookings)) rooms[roomIndex].bookings = [];
      rooms[roomIndex].bookings.push(bookingData);
      rooms[roomIndex].bookings.sort((a, b) => (a.startDate || "").localeCompare(b.startDate || ""));
      if (!rooms[roomIndex].price) rooms[roomIndex].price = price;
      safeSet("comfyzone_master_rooms", rooms);

      const newHist = {
        trxId,
        bookingId,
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
        depositAmount,
        depositNote,
        paymentStatus,
        paymentType: paymentTypeLabel,
        checkinDate: "",
        checkedIn: false,
        status: "BOOKING",
        checkoutDate: "",
        notes: bookingData.notes
      };
      history.unshift(newHist);
      safeSet("comfyzone_master_history", history);

      if (paidAmount > 0) {
        payments.unshift({
          id: "PAY-" + Date.now(),
          trxId,
          bookingId,
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: String(roomNum),
          tenantName: name,
          amount: paidAmount,
          type: payType === "full" ? "DP Booking (Penuh)" : "DP Booking",
          category: "rent",
          checkedIn: false,
          isBooking: true,
          method: "Transfer / Tunai",
          notes: `Titipan DP Booking Kamar ${roomNum} (Check-in ${startDate})`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
      if (depositAmount > 0) {
        payments.unshift({
          id: "PAY-DEP-" + (Date.now() + 1),
          trxId,
          bookingId,
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: String(roomNum),
          tenantName: name,
          amount: depositAmount,
          type: "Deposit / Jaminan",
          category: "deposit",
          checkedIn: false,
          isBooking: true,
          method: "Transfer / Tunai",
          notes: depositNote || `Titipan Deposit Booking Kamar ${roomNum}`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
      safeSet("comfyzone_master_payments", payments);

      closeCheckinModal();
      renderAll();

      sendToCloud({
        action: "add_booking",
        roomNumber: String(roomNum),
        booking: bookingData,
        trxId
      });

      const askPrint = confirm(currentLang === 'id'
        ? `Booking Kamar ${roomNum} (${name}) untuk Tgl ${startDate} Berhasil dicatat!\nDP Titipan: Rp ${paidAmount.toLocaleString('id-ID')}${depositAmount > 0 ? `\nDeposit: Rp ${depositAmount.toLocaleString('id-ID')}` : ''}\n(Dana belum masuk Revenue sebelum tamu Check-In).\n\nCetak Kuitansi Booking?`
        : `Booking for Room ${roomNum} (${name}) saved! Print Booking Receipt now?`);
      if (askPrint) {
        printReceipt(roomNum, bookingId);
      }
      return;
    }

    // MODE CHECK-IN LANGSUNG (TERHUNI)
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
      depositAmount,
      depositNote,
      paymentStatus,
      paymentType: paymentTypeLabel,
      checkedIn: true,
      checkinDate: todayStr,
      trxId
    };

    rooms[roomIndex].status = "OCCUPIED";
    rooms[roomIndex].price = price;
    rooms[roomIndex].tenant = tenantData;
    safeSet("comfyzone_master_rooms", rooms);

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
      depositAmount,
      depositNote,
      paymentStatus,
      paymentType: paymentTypeLabel,
      checkinDate: todayStr,
      checkedIn: true,
      status: "AKTIF",
      checkoutDate: "",
      notes: (payType === "full" ? "Check-In Baru (Lunas)" : `Check-In Baru (DP Rp ${paidAmount.toLocaleString('id-ID')})`) + (depositAmount > 0 ? ` + Deposit Rp ${depositAmount.toLocaleString('id-ID')}` : "")
    };
    history.unshift(newHist);
    safeSet("comfyzone_master_history", history);

    if (paidAmount > 0) {
      payments.unshift({
        id: "PAY-" + Date.now(),
        trxId,
        date: todayStr,
        effectiveDate: todayStr,
        roomNumber: String(roomNum),
        tenantName: name,
        amount: paidAmount,
        type: paymentTypeLabel,
        category: "rent",
        checkedIn: true,
        isBooking: false,
        method: "Transfer / Tunai",
        notes: `Pembayaran awal sewa Kamar ${roomNum}`,
        recordedBy: currentUser ? currentUser.name : "Admin"
      });
    }
    if (depositAmount > 0) {
      payments.unshift({
        id: "PAY-DEP-" + (Date.now() + 1),
        trxId,
        date: todayStr,
        effectiveDate: todayStr,
        roomNumber: String(roomNum),
        tenantName: name,
        amount: depositAmount,
        type: "Deposit / Jaminan",
        category: "deposit",
        checkedIn: true,
        isBooking: false,
        method: "Transfer / Tunai",
        notes: depositNote || `Uang Deposit / Jaminan Kamar ${roomNum}`,
        recordedBy: currentUser ? currentUser.name : "Admin"
      });
    }
    safeSet("comfyzone_master_payments", payments);

    closeCheckinModal();
    renderAll();

    sendToCloud({
      action: "checkin",
      roomNumber: String(roomNum),
      tenant: tenantData,
      trxId: trxId,
      totalPayment: totalRent,
      paidAmount: paidAmount,
      balance: balance,
      depositAmount: depositAmount,
      depositNote: depositNote,
      paymentStatus: paymentStatus
    });

    const askPrint = confirm(currentLang === 'id' 
      ? `Check-in Kamar ${roomNum} (${name}) Berhasil!\nStatus: ${paymentStatus} (Sewa Dibayar: Rp ${paidAmount.toLocaleString('id-ID')}${balance > 0 ? `, Sisa: Rp ${balance.toLocaleString('id-ID')}` : ''}${depositAmount > 0 ? `, Deposit: Rp ${depositAmount.toLocaleString('id-ID')}` : ''}).\n\nApakah ingin langsung mencetak Kuitansi Pembayaran?` 
      : `Check-in Room ${roomNum} (${name}) Successful!\n\nWould you like to print the Payment Receipt now?`);
    if (askPrint) {
      printReceipt(roomNum);
    }
  } catch (err) {
    alert("Gagal: " + err.message);
  }
}

// ================= KONFIRMASI CHECK-IN DARI BOOKING =================
function confirmBookingCheckin(roomNum, bookingId) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa Check-In!" : "Read-only mode cannot Check-In!");
    return;
  }

  const roomIndex = rooms.findIndex(r => String(r.number).trim() === String(roomNum).trim());
  if (roomIndex === -1) return;
  const room = rooms[roomIndex];

  if (room.status === "OCCUPIED" && room.tenant) {
    alert(currentLang === 'id'
      ? `Kamar ${room.number} masih ditempati oleh ${room.tenant.name}. Harap proses Check-Out penghuni saat ini terlebih dahulu.`
      : `Room ${room.number} is still occupied by ${room.tenant.name}. Please Check-Out current tenant first.`);
    return;
  }

  const bookings = Array.isArray(room.bookings) ? room.bookings : [];
  const bIndex = bookings.findIndex(b => String(b.id) === String(bookingId));
  if (bIndex === -1) return;
  const booking = bookings[bIndex];

  const todayStr = getTodayLocalStr();
  const confirmMsg = currentLang === 'id'
    ? `Konfirmasi Check-In untuk Booking ${booking.name} di Kamar ${room.number}?\n\nDP masuk sebesar Rp ${Number(booking.paidAmount || 0).toLocaleString('id-ID')} akan otomatis dicatat sebagai Revenue.`
    : `Confirm Check-In for ${booking.name} in Room ${room.number}?`;
  if (!confirm(confirmMsg)) return;

  const tenantData = {
    name: booking.name,
    phone: booking.phone || "",
    email: booking.email || "comfyzone360@gmail.com",
    nik: booking.nik || "",
    ktpPhoto: booking.ktpPhoto || "",
    startDate: booking.startDate,
    endDate: booking.endDate,
    durationMonths: Number(booking.durationMonths) || 1,
    pricePerMonth: Number(booking.pricePerMonth) || Number(room.price) || 0,
    totalRent: Number(booking.totalRent) || 0,
    paidAmount: Number(booking.paidAmount) || 0,
    balance: Number(booking.balance) || 0,
    depositAmount: Number(booking.depositAmount) || 0,
    depositNote: booking.depositNote || "",
    paymentStatus: booking.paymentStatus || (Number(booking.balance) > 0 ? "BELUM LUNAS" : "LUNAS"),
    paymentType: booking.paymentType || "Down Payment (DP)",
    checkedIn: true,
    manualCheckin: true,
    checkinDate: todayStr,
    trxId: booking.trxId || ("TRX-" + Date.now())
  };

  rooms[roomIndex].status = "OCCUPIED";
  rooms[roomIndex].price = tenantData.pricePerMonth || rooms[roomIndex].price;
  rooms[roomIndex].tenant = tenantData;
  rooms[roomIndex].bookings.splice(bIndex, 1);
  safeSet("comfyzone_master_rooms", rooms);

  const histIdx = history.findIndex(h =>
    (booking.trxId && h.trxId === booking.trxId) ||
    (booking.id && h.bookingId === booking.id) ||
    (String(h.roomNumber).trim() === String(roomNum).trim() && h.name === booking.name && h.status === "BOOKING")
  );
  if (histIdx !== -1) {
    history[histIdx].status = "AKTIF";
    history[histIdx].checkedIn = true;
    history[histIdx].checkinDate = todayStr;
    safeSet("comfyzone_master_history", history);
  }

  let matchedPay = false;
  payments.forEach(p => {
    const sameTrx = (booking.trxId && p.trxId === booking.trxId) || (booking.id && p.bookingId === booking.id);
    const sameGuest = String(p.roomNumber).trim() === String(roomNum).trim() && p.tenantName === booking.name && !p.canceled && p.checkedIn === false;
    if (sameTrx || sameGuest) {
      p.checkedIn = true;
      p.isBooking = false;
      if (p.category !== "deposit") {
        p.effectiveDate = todayStr;
        matchedPay = true;
      }
    }
  });
  if (!matchedPay && tenantData.paidAmount > 0) {
    payments.unshift({
      id: "PAY-" + Date.now(),
      trxId: tenantData.trxId,
      date: todayStr,
      effectiveDate: todayStr,
      roomNumber: String(roomNum),
      tenantName: tenantData.name,
      amount: tenantData.paidAmount,
      type: tenantData.paymentType || "Down Payment (DP)",
      category: "rent",
      checkedIn: true,
      isBooking: false,
      method: "Transfer / Tunai",
      notes: `DP masuk Revenue saat Check-In Kamar ${roomNum}`,
      recordedBy: currentUser ? currentUser.name : "Admin"
    });
  }
  safeSet("comfyzone_master_payments", payments);

  closeDetailModal();
  renderAll();

  sendToCloud({
    action: "confirm_booking_checkin",
    roomNumber: String(roomNum),
    bookingId: booking.id,
    trxId: tenantData.trxId,
    checkinDate: todayStr,
    tenant: tenantData
  });

  showSyncToast(currentLang === 'id' ? `Check-In Kamar ${roomNum} (${tenantData.name}) berhasil! DP resmi masuk Revenue.` : `Check-In confirmed for Room ${roomNum}!`);
}

// ================= BATALKAN BOOKING / SEWA DP (REFUND / HANGUS DP & DEPOSIT) =================
let isCancelingBooking = false;

function setCancelRefundMode(mode) {
  const roomNum = document.getElementById("cancel-booking-room")?.value?.trim();
  const bookingId = document.getElementById("cancel-booking-id")?.value?.trim();
  const room = rooms.find(r => String(r.number).trim() === roomNum);
  const target = room
    ? (bookingId
        ? (Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === bookingId) : null)
        : room.tenant)
    : null;
  if (!target) return;
  const refundInput = document.getElementById("cancel-dp-refund-input");
  if (!refundInput) return;
  refundInput.value = mode === "full" ? String(Math.max(0, Number(target.paidAmount || 0))) : "0";
  calcCancelBookingPreview();
}

function openCancelBookingModal(roomNum, bookingId = "") {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa melakukan pembatalan!" : "Read-only mode cannot cancel!");
    return;
  }

  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room) return;

  const target = bookingId
    ? (Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === String(bookingId)) : null)
    : room.tenant;
  if (!target) return;

  const dpPaid = Number(target.paidAmount || 0);
  const depHeld = Number(target.depositAmount || 0);

  document.getElementById("cancel-booking-room").value = String(room.number);
  document.getElementById("cancel-booking-id").value = bookingId ? String(bookingId) : "";
  document.getElementById("cancel-booking-info-room").innerText = `Kamar ${room.number} (${room.type})${bookingId ? '' : ' • Pembatalan Sewa'}`;
  document.getElementById("cancel-booking-info-name").innerText = target.name || "-";
  document.getElementById("cancel-booking-info-period").innerText = `${target.startDate || '-'} s/d ${target.endDate || '-'}`;
  document.getElementById("cancel-booking-dp-paid").innerText = `Rp ${dpPaid.toLocaleString('id-ID')}`;
  document.getElementById("cancel-booking-deposit-held").innerText = `Rp ${depHeld.toLocaleString('id-ID')}`;

  const warnBox = document.getElementById("cancel-active-tenant-warning");
  if (warnBox) {
    if (!bookingId) warnBox.classList.remove("hidden");
    else warnBox.classList.add("hidden");
  }

  const refundInput = document.getElementById("cancel-dp-refund-input");
  if (refundInput) {
    refundInput.value = "0";
    refundInput.max = dpPaid;
  }
  const reasonEl = document.getElementById("cancel-booking-reason");
  if (reasonEl) reasonEl.value = "";

  const submitBtn = document.getElementById("btn-confirm-cancel-booking");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.classList.remove("opacity-60", "pointer-events-none");
  }
  isCancelingBooking = false;

  calcCancelBookingPreview();
  closeDetailModal();

  const modal = document.getElementById("cancel-booking-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function closeCancelBookingModal() {
  const modal = document.getElementById("cancel-booking-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function calcCancelBookingPreview() {
  const roomNum = document.getElementById("cancel-booking-room")?.value?.trim();
  const bookingId = document.getElementById("cancel-booking-id")?.value?.trim();
  const room = rooms.find(r => String(r.number).trim() === roomNum);
  const target = room
    ? (bookingId
        ? (Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === bookingId) : null)
        : room.tenant)
    : null;
  if (!target) return;

  const dpPaid = Number(target.paidAmount || 0);
  const depHeld = Number(target.depositAmount || 0);
  let dpRefund = parseInt(document.getElementById("cancel-dp-refund-input")?.value, 10) || 0;
  if (dpRefund < 0) dpRefund = 0;
  if (dpRefund > dpPaid) dpRefund = dpPaid;
  const dpForfeited = Math.max(0, dpPaid - dpRefund);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.innerText = v; };
  setTxt("cancel-dp-refund-preview", `Rp ${dpRefund.toLocaleString('id-ID')}`);
  setTxt("cancel-dp-forfeit-preview", `Rp ${dpForfeited.toLocaleString('id-ID')}`);
  setTxt("cancel-deposit-refund-preview", `Rp ${depHeld.toLocaleString('id-ID')}`);
}

async function handleCancelBookingSubmit(e) {
  e.preventDefault();
  if (isCancelingBooking) return;
  const submitBtn = document.getElementById("btn-confirm-cancel-booking");
  try {
    const roomNum = document.getElementById("cancel-booking-room").value.trim();
    const bookingId = (document.getElementById("cancel-booking-id").value || "").trim();
    const reason = (document.getElementById("cancel-booking-reason")?.value || "").trim();

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === roomNum);
    if (roomIndex === -1) return;

    const isBookingTarget = Boolean(bookingId);
    let bIndex = -1;
    let target = null;
    if (isBookingTarget) {
      if (!Array.isArray(rooms[roomIndex].bookings)) return;
      bIndex = rooms[roomIndex].bookings.findIndex(b => String(b.id) === bookingId);
      if (bIndex === -1) return;
      target = rooms[roomIndex].bookings[bIndex];
    } else {
      target = rooms[roomIndex].tenant;
      if (!target) return;
    }

    const dpPaid = Number(target.paidAmount || 0);
    const depHeld = Number(target.depositAmount || 0);

    let dpRefund = parseInt(document.getElementById("cancel-dp-refund-input").value, 10) || 0;
    if (dpRefund < 0) dpRefund = 0;
    if (dpRefund > dpPaid) {
      alert(`Jumlah DP dikembalikan tidak boleh melebihi dana DP/sewa yang dibayar (Rp ${dpPaid.toLocaleString('id-ID')})`);
      return;
    }
    const dpForfeited = Math.max(0, dpPaid - dpRefund);
    const todayStr = getTodayLocalStr();

    isCancelingBooking = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("opacity-60", "pointer-events-none");
    }

    // 1. Hapus booking atau kosongkan kamar jika targetnya penghuni berjalan
    if (isBookingTarget) {
      rooms[roomIndex].bookings.splice(bIndex, 1);
    } else {
      rooms[roomIndex].status = "VACANT";
      rooms[roomIndex].tenant = null;
    }
    safeSet("comfyzone_master_rooms", rooms);

    // 2. Tandai History sebagai DIBATALKAN (prioritaskan kecocokan trxId)
    let histIdx = target.trxId ? history.findIndex(h => h.trxId === target.trxId) : -1;
    if (histIdx === -1 && isBookingTarget && target.id) {
      histIdx = history.findIndex(h => h.bookingId === target.id);
    }
    if (histIdx === -1) {
      histIdx = history.findIndex(h =>
        String(h.roomNumber).trim() === roomNum && h.name === target.name &&
        (isBookingTarget ? h.status === "BOOKING" : (h.status === "AKTIF" || h.status === "BOOKING"))
      );
    }
    const cancelNote = `${isBookingTarget ? 'Booking' : 'Sewa'} Dibatalkan (${reason || 'Tanpa keterangan'}) • DP Kembali: Rp ${dpRefund.toLocaleString('id-ID')}, Hangus: Rp ${dpForfeited.toLocaleString('id-ID')}${depHeld > 0 ? `, Deposit Kembali: Rp ${depHeld.toLocaleString('id-ID')}` : ''}`;
    if (histIdx !== -1) {
      history[histIdx].status = "DIBATALKAN";
      history[histIdx].checkedIn = false;
      history[histIdx].checkoutDate = todayStr;
      history[histIdx].paidAmount = dpForfeited;
      history[histIdx].totalPayment = dpForfeited;
      history[histIdx].balance = 0;
      history[histIdx].dpRefunded = dpRefund;
      history[histIdx].dpForfeited = dpForfeited;
      history[histIdx].depositRefunded = depHeld;
      history[histIdx].notes = cancelNote;
      safeSet("comfyzone_master_history", history);
    }

    // 3. Tandai payment DP/Sewa/Deposit terkait sebagai canceled (ketat berdasarkan trxId bila tersedia)
    let existingForfeitIdx = -1;
    let existingRefundIdx = -1;
    let existingDepRefundIdx = -1;
    payments.forEach((p, idx) => {
      const cat = String(p.category || "").toLowerCase();
      const sameTrx = (target.trxId && p.trxId === target.trxId) || (isBookingTarget && target.id && p.bookingId === target.id);
      const sameGuestDate = String(p.roomNumber).trim() === roomNum && p.tenantName === target.name && (p.effectiveDate || p.date) === todayStr;

      if (cat === "forfeited_dp") {
        if (sameTrx || (sameGuestDate && Number(p.amount || 0) === dpForfeited)) existingForfeitIdx = idx;
        return;
      }
      if (cat === "dp_refund") {
        if (sameTrx || (sameGuestDate && Number(p.amount || 0) === dpRefund)) existingRefundIdx = idx;
        return;
      }
      if (cat === "deposit_refund") {
        if (sameTrx || (sameGuestDate && Number(p.amount || 0) === depHeld)) existingDepRefundIdx = idx;
        return;
      }

      const shouldCancel = target.trxId
        ? sameTrx
        : (String(p.roomNumber).trim() === roomNum && p.tenantName === target.name && !p.canceled && (p.checkedIn === false || !isBookingTarget));
      if (shouldCancel) {
        p.canceled = true;
        p.checkedIn = false;
      }
    });

    if (dpForfeited > 0) {
      if (existingForfeitIdx !== -1) {
        payments[existingForfeitIdx].amount = dpForfeited;
        payments[existingForfeitIdx].notes = cancelNote;
        payments[existingForfeitIdx].canceled = false;
      } else {
        payments.unshift({
          id: "PAY-FRF-" + Date.now(),
          trxId: target.trxId || "",
          bookingId: isBookingTarget ? target.id : "",
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: roomNum,
          tenantName: target.name,
          amount: dpForfeited,
          type: "DP Hangus (Batal Booking)",
          category: "forfeited_dp",
          checkedIn: true,
          isBooking: false,
          method: "Transfer / Tunai",
          notes: cancelNote,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
    } else if (existingForfeitIdx !== -1) {
      payments.splice(existingForfeitIdx, 1);
    }

    if (dpRefund > 0) {
      if (existingRefundIdx !== -1) {
        payments[existingRefundIdx].amount = dpRefund;
      } else {
        payments.unshift({
          id: "PAY-RFD-" + (Date.now() + 1),
          trxId: target.trxId || "",
          bookingId: isBookingTarget ? target.id : "",
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: roomNum,
          tenantName: target.name,
          amount: dpRefund,
          type: "Pengembalian DP",
          category: "dp_refund",
          checkedIn: false,
          method: "Transfer / Tunai",
          notes: `Refund DP pembatalan Kamar ${roomNum}`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
    }
    if (depHeld > 0 && existingDepRefundIdx === -1) {
      payments.unshift({
        id: "PAY-DRF-" + (Date.now() + 2),
        trxId: target.trxId || "",
        bookingId: isBookingTarget ? target.id : "",
        date: todayStr,
        effectiveDate: todayStr,
        roomNumber: roomNum,
        tenantName: target.name,
        amount: depHeld,
        type: "Pengembalian Deposit",
        category: "deposit_refund",
        checkedIn: false,
        method: "Transfer / Tunai",
        notes: `Pengembalian deposit pembatalan Kamar ${roomNum}`,
        recordedBy: currentUser ? currentUser.name : "Admin"
      });
    }
    safeSet("comfyzone_master_payments", payments);

    closeCancelBookingModal();
    renderAll();

    sendToCloud({
      action: "cancel_booking",
      isTenantCancel: !isBookingTarget,
      roomNumber: roomNum,
      bookingId: isBookingTarget ? target.id : "",
      trxId: target.trxId || "",
      tenantName: target.name,
      cancelDate: todayStr,
      dpPaid,
      dpRefunded: dpRefund,
      dpForfeited,
      depositRefunded: depHeld,
      reason: reason || (isBookingTarget ? "Batal Booking" : "Batal Sewa / Refund DP")
    });

    showSyncToast(
      dpForfeited > 0
        ? `Pembatalan ${target.name} berhasil. DP hangus Rp ${dpForfeited.toLocaleString('id-ID')} masuk Revenue${dpRefund > 0 ? `, DP kembali Rp ${dpRefund.toLocaleString('id-ID')}` : ''}.`
        : `Pembatalan ${target.name} berhasil & dana dikembalikan penuh.`
    );
  } catch (err) {
    alert("Error: " + err.message);
  } finally {
    isCancelingBooking = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove("opacity-60", "pointer-events-none");
    }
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
      const todayStr = getTodayLocalStr();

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
        paidAmount: renewPayment,
        balance: 0,
        paymentStatus: "LUNAS",
        checkinDate: todayStr,
        checkedIn: true,
        status: "AKTIF",
        checkoutDate: "",
        notes: `Perpanjangan +${addMonths} Bulan`
      };
      history.unshift(renewHist);
      safeSet("comfyzone_master_history", history);

      // 2. Catat pembayaran perpanjangan ke tabel Payments agar langsung terhitung di Revenue berbasis kas
      if (renewPayment > 0) {
        payments.unshift({
          id: "PAY-RNW-" + Date.now(),
          trxId: renewTrxId,
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: String(roomNum),
          tenantName: rooms[roomIndex].tenant.name,
          amount: renewPayment,
          type: "Perpanjangan Sewa",
          category: "extension",
          checkedIn: true,
          isBooking: false,
          method: "Transfer / Tunai",
          notes: `Perpanjangan sewa Kamar ${roomNum} (+${addMonths} Bulan s/d ${newEndDateStr})`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
        safeSet("comfyzone_master_payments", payments);
      }

      // 3. Update status kamar
      rooms[roomIndex].tenant.endDate = newEndDateStr;
      rooms[roomIndex].tenant.durationMonths = newDuration;
      rooms[roomIndex].tenant.totalRent = (Number(rooms[roomIndex].tenant.totalRent) || 0) + renewPayment;
      rooms[roomIndex].tenant.paidAmount = (Number(rooms[roomIndex].tenant.paidAmount) || 0) + renewPayment;
      rooms[roomIndex].tenant.trxId = renewTrxId;
      safeSet("comfyzone_master_rooms", rooms);

      closeRenewModal();
      renderAll();

      // 4. Sinkronkan ke Google Sheets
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

// ================= CHECK-OUT (TERMASUK PENCAIRAN DEPOSIT) =================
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

    const unpaidWarn = document.getElementById("checkout-unpaid-warning");
    const bal = Number(room.tenant.balance || 0);
    if (unpaidWarn) {
      if (bal > 0) {
        unpaidWarn.classList.remove("hidden");
        unpaidWarn.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1"></i> Penghuni masih memiliki sisa tagihan sewa sebesar <strong>Rp ${bal.toLocaleString('id-ID')}</strong>.`;
      } else {
        unpaidWarn.classList.add("hidden");
      }
    }

    const depSection = document.getElementById("checkout-deposit-section");
    const depHeld = Number(room.tenant.depositAmount || 0);
    const dedInput = document.getElementById("checkout-deposit-deduction");
    const depNoteInput = document.getElementById("checkout-deposit-note");
    if (depSection) {
      if (depHeld > 0) {
        depSection.classList.remove("hidden");
        const heldEl = document.getElementById("checkout-deposit-held");
        if (heldEl) heldEl.innerText = `Rp ${depHeld.toLocaleString('id-ID')}`;
        if (dedInput) {
          dedInput.value = "0";
          dedInput.max = depHeld;
        }
        if (depNoteInput) depNoteInput.value = "";
        calcCheckoutDeposit();
      } else {
        depSection.classList.add("hidden");
      }
    }

    modal.classList.remove("hidden");
    modal.style.display = "flex";
  } else {
    executeCheckoutConfirm();
  }
}

function calcCheckoutDeposit() {
  if (!pendingCheckoutRoomNum) return;
  const room = rooms.find(r => String(r.number).trim() === String(pendingCheckoutRoomNum).trim());
  const depHeld = Number(room?.tenant?.depositAmount || 0);
  let deduction = parseInt(document.getElementById("checkout-deposit-deduction")?.value, 10) || 0;
  if (deduction < 0) deduction = 0;
  if (deduction > depHeld) deduction = depHeld;
  const refund = Math.max(0, depHeld - deduction);

  const refundEl = document.getElementById("checkout-deposit-refund-preview");
  const claimEl = document.getElementById("checkout-deposit-claim-preview");
  if (refundEl) refundEl.innerText = `Rp ${refund.toLocaleString('id-ID')}`;
  if (claimEl) claimEl.innerText = `Rp ${deduction.toLocaleString('id-ID')}`;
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
    if (roomIndex !== -1 && rooms[roomIndex].tenant) {
      const t = rooms[roomIndex].tenant;
      const trxId = t.trxId;
      const tenantName = t.name || "";
      const todayStr = getTodayLocalStr();
      const depHeld = Number(t.depositAmount || 0);

      let deduction = 0;
      let depNote = "";
      if (depHeld > 0) {
        deduction = parseInt(document.getElementById("checkout-deposit-deduction")?.value, 10) || 0;
        if (deduction < 0) deduction = 0;
        if (deduction > depHeld) deduction = depHeld;
        depNote = (document.getElementById("checkout-deposit-note")?.value || "").trim();
      }
      const depositRefunded = Math.max(0, depHeld - deduction);

      const histIndex = history.findIndex(h => (trxId && h.trxId === trxId) || (String(h.roomNumber).trim() === String(roomNum).trim() && h.status === "AKTIF"));
      if (histIndex !== -1) {
        history[histIndex].status = "SELESAI";
        history[histIndex].checkoutDate = todayStr;
        if (depHeld > 0) {
          history[histIndex].depositAmount = depHeld;
          history[histIndex].depositRefunded = depositRefunded;
          history[histIndex].depositForfeited = deduction;
          const settlementNote = `Deposit Rp ${depHeld.toLocaleString('id-ID')} (Kembali: Rp ${depositRefunded.toLocaleString('id-ID')}${deduction > 0 ? `, Potongan/Klaim: Rp ${deduction.toLocaleString('id-ID')}` : ''}${depNote ? ` - ${depNote}` : ''})`;
          history[histIndex].notes = history[histIndex].notes ? `${history[histIndex].notes} | ${settlementNote}` : settlementNote;
        }
        safeSet("comfyzone_master_history", history);
      }

      if (deduction > 0) {
        payments.unshift({
          id: "PAY-CLM-" + Date.now(),
          trxId: trxId || "",
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: String(roomNum),
          tenantName,
          amount: deduction,
          type: "Potongan Deposit (Check-Out)",
          category: "deposit_claim",
          checkedIn: true,
          method: "Potong Deposit",
          notes: depNote || `Klaim/potongan deposit saat Check-Out Kamar ${roomNum}`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
      if (depositRefunded > 0) {
        payments.unshift({
          id: "PAY-DRF-" + (Date.now() + 1),
          trxId: trxId || "",
          date: todayStr,
          effectiveDate: todayStr,
          roomNumber: String(roomNum),
          tenantName,
          amount: depositRefunded,
          type: "Pengembalian Deposit",
          category: "deposit_refund",
          checkedIn: true,
          method: "Transfer / Tunai",
          notes: depNote || `Pengembalian deposit Check-Out Kamar ${roomNum}`,
          recordedBy: currentUser ? currentUser.name : "Admin"
        });
      }
      if (deduction > 0 || depositRefunded > 0) {
        safeSet("comfyzone_master_payments", payments);
      }

      rooms[roomIndex].status = "VACANT";
      rooms[roomIndex].tenant = null;
      safeSet("comfyzone_master_rooms", rooms);

      const nextBookings = Array.isArray(rooms[roomIndex].bookings) ? rooms[roomIndex].bookings : [];

      closeCheckoutConfirmModal();
      closeDetailModal();
      renderAll();

      sendToCloud({
        action: "checkout",
        roomNumber: String(roomNum),
        trxId: trxId || "",
        checkoutDate: todayStr,
        tenantName,
        depositAmount: depHeld,
        depositRefunded,
        depositForfeited: deduction,
        depositNote: depNote
      });

      const depInfo = depHeld > 0
        ? ` Deposit kembali: Rp ${depositRefunded.toLocaleString('id-ID')}${deduction > 0 ? `, Klaim Revenue: Rp ${deduction.toLocaleString('id-ID')}` : ''}.`
        : '';
      const nextInfo = nextBookings.length > 0
        ? ` (Terdapat booking berikutnya: ${nextBookings[0].name} tgl ${nextBookings[0].startDate})`
        : '';
      showSyncToast(currentLang === 'id' ? `Check-Out Kamar ${roomNum} (${tenantName}) berhasil!${depInfo}${nextInfo}` : `Room ${roomNum} is now VACANT!`);
    }
  } catch (err) {
    console.error("Checkout error:", err);
  }
}

// ================= EDIT DATA PENGHUNI / BOOKING =================
function openEditTenantModal(roomNum, bookingId = "") {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mengubah data!" : "Read-only mode cannot edit data!");
    return;
  }
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room) return;

  let target = null;
  if (bookingId) {
    target = Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === String(bookingId)) : null;
  } else {
    target = room.tenant;
  }

  if (!target) {
    alert(currentLang === 'id' ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }

  document.getElementById("edit-tenant-room-num").value = String(room.number);
  const bIdEl = document.getElementById("edit-tenant-booking-id");
  if (bIdEl) bIdEl.value = bookingId ? String(bookingId) : "";
  document.getElementById("edit-tenant-room-label").innerText = `${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number} (${room.type})${bookingId ? ' — Booking' : ''}`;
  document.getElementById("edit-tenant-name").value = target.name || "";
  document.getElementById("edit-tenant-phone").value = target.phone || "";
  document.getElementById("edit-tenant-email").value = target.email || "";
  document.getElementById("edit-tenant-nik").value = target.nik || "";
  document.getElementById("edit-tenant-start-date").value = target.startDate || getTodayLocalStr();
  document.getElementById("edit-tenant-duration").value = Number(target.durationMonths) || 1;
  document.getElementById("edit-tenant-price").value = Number(target.pricePerMonth || room.price) || 0;
  const depEl = document.getElementById("edit-tenant-deposit");
  if (depEl) depEl.value = Number(target.depositAmount) || 0;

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
    const bookingId = (document.getElementById("edit-tenant-booking-id")?.value || "").trim();
    const name = document.getElementById("edit-tenant-name").value.trim();
    const phone = document.getElementById("edit-tenant-phone").value.trim();
    const email = document.getElementById("edit-tenant-email").value.trim();
    const nik = document.getElementById("edit-tenant-nik").value.trim();
    const startDate = document.getElementById("edit-tenant-start-date").value;
    const durationMonths = parseInt(document.getElementById("edit-tenant-duration").value) || 1;
    const pricePerMonth = parseInt(document.getElementById("edit-tenant-price").value) || 0;
    const depositAmount = Math.max(0, parseInt(document.getElementById("edit-tenant-deposit")?.value, 10) || 0);

    const parts = startDate.split("-");
    const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    d.setMonth(d.getMonth() + durationMonths);
    const endDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const totalRent = pricePerMonth * durationMonths;

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === roomNum);
    if (roomIndex === -1) {
      alert("Kamar tidak ditemukan!");
      return;
    }

    if (bookingId) {
      const bookings = Array.isArray(rooms[roomIndex].bookings) ? rooms[roomIndex].bookings : [];
      const bIndex = bookings.findIndex(b => String(b.id) === bookingId);
      if (bIndex === -1) {
        alert("Data booking tidak ditemukan!");
        return;
      }
      const prevPaid = Number(bookings[bIndex].paidAmount || 0);
      const newBalance = Math.max(0, totalRent - prevPaid);
      const newPayStatus = newBalance === 0 ? "LUNAS" : "BELUM LUNAS";
      const trxId = bookings[bIndex].trxId || "";

      bookings[bIndex] = {
        ...bookings[bIndex],
        name, phone, email, nik, startDate, durationMonths, endDate, pricePerMonth,
        totalRent, balance: newBalance, paymentStatus: newPayStatus, depositAmount
      };
      safeSet("comfyzone_master_rooms", rooms);

      const histIndex = history.findIndex(h => (trxId && h.trxId === trxId) || (h.bookingId && h.bookingId === bookingId));
      if (histIndex !== -1) {
        history[histIndex] = {
          ...history[histIndex],
          name, phone, email, nik, startDate, durationMonths, endDate, pricePerMonth,
          totalPayment: totalRent, balance: newBalance, paymentStatus: newPayStatus, depositAmount
        };
        safeSet("comfyzone_master_history", history);
      }

      closeEditTenantModal();
      renderAll();

      sendToCloud({
        action: "update_booking",
        roomNumber: roomNum,
        bookingId,
        booking: bookings[bIndex]
      });

      alert(currentLang === 'id' ? `Data booking Kamar ${roomNum} berhasil diperbarui!` : `Booking data updated!`);
      return;
    }

    if (!rooms[roomIndex].tenant) {
      alert("Penghuni kamar tidak ditemukan!");
      return;
    }

    const trxId = rooms[roomIndex].tenant.trxId;
    const prevPaid = Number(rooms[roomIndex].tenant.paidAmount != null ? rooms[roomIndex].tenant.paidAmount : totalRent);
    const newBalance = Math.max(0, totalRent - prevPaid);
    const newPayStatus = newBalance === 0 ? "LUNAS" : "BELUM LUNAS";

    rooms[roomIndex].tenant = {
      ...rooms[roomIndex].tenant,
      name,
      phone,
      email,
      nik,
      startDate,
      durationMonths,
      endDate,
      pricePerMonth,
      totalRent,
      balance: newBalance,
      paymentStatus: newPayStatus,
      depositAmount
    };
    rooms[roomIndex].price = pricePerMonth;
    safeSet("comfyzone_master_rooms", rooms);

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
      history[histIndex].totalPayment = totalRent;
      history[histIndex].balance = newBalance;
      history[histIndex].paymentStatus = newPayStatus;
      history[histIndex].depositAmount = depositAmount;
      safeSet("comfyzone_master_history", history);
    }

    closeEditTenantModal();
    renderAll();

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
        totalPayment: totalRent,
        balance: newBalance,
        paymentStatus: newPayStatus,
        depositAmount,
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
  if (!room) return;
  const hasTenant = Boolean(room.status === "OCCUPIED" && room.tenant);
  const bookings = Array.isArray(room.bookings) ? room.bookings : [];
  if (!hasTenant && bookings.length === 0) return;

  const isReadOnly = isReadOnlyUser();
  const titleEl = document.getElementById("detail-room-title");
  const typeEl = document.getElementById("detail-room-type");
  if (titleEl) titleEl.innerText = `${currentLang === 'id' ? 'Detail Kamar' : 'Room Details'} ${room.number}`;
  if (typeEl) typeEl.innerText = `${room.type} (${currentLang === 'id' ? 'Lantai' : 'Floor'} ${room.floor})`;

  let bodyHtml = `<div class="space-y-4">`;

  if (hasTenant) {
    const t = room.tenant;
    const days = getDaysRemaining(t.endDate);
    let expiryBadge = "";
    if (days < 0) {
      expiryBadge = `<span class="px-2 py-0.5 rounded bg-red-600 text-white font-black">Nunggak ${Math.abs(days)} ${currentLang === 'id' ? 'hari' : 'days'}</span>`;
    } else if (days <= 3) {
      expiryBadge = `<span class="px-2 py-0.5 rounded bg-orange-100 text-orange-800 font-bold">H-${days} (${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'})</span>`;
    } else if (days <= 7) {
      expiryBadge = `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">H-${days} (${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'})</span>`;
    } else if (days <= 14) {
      expiryBadge = `<span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">H-${days} (${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'})</span>`;
    } else {
      expiryBadge = `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'}</span>`;
    }
    const depAmt = Number(t.depositAmount || 0);

    bodyHtml += `
      <div class="space-y-3">
        <div class="p-3 bg-teal-50/50 rounded-xl border border-teal-100 flex justify-between items-center">
          <div>
            <span class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">${currentLang === 'id' ? 'Penyewa Aktif (Terhuni)' : 'Active Tenant'}</span>
            <strong class="text-slate-900 text-base block mt-0.5">${t.name}</strong>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">AKTIF</span>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="p-2.5 rounded-lg bg-slate-50 border">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">WhatsApp:</span>
            <p class="font-semibold text-slate-800 flex items-center gap-1 mt-0.5 font-mono">
              <i class="fa-brands fa-whatsapp text-emerald-600"></i> ${t.phone || '-'}
            </p>
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 border">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">NIK / KTP:</span>
            <p class="font-semibold text-slate-800 mt-0.5 font-mono">${t.nik || '-'}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="p-2.5 rounded-lg bg-slate-50 border">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Mulai Sewa:' : 'Start Date:'}</span>
            <p class="font-semibold text-slate-800 mt-0.5 font-mono">${t.startDate}</p>
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 border">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Jatuh Tempo:' : 'Due Date:'}</span>
            <p class="font-bold text-teal-800 mt-0.5 font-mono">${t.endDate}</p>
          </div>
        </div>

        <div class="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border text-xs">
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Status Masa Sewa' : 'Lease Status'}</span>
            <div class="mt-1">${expiryBadge}</div>
          </div>
          <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Tarif Bulanan' : 'Monthly Rate'}</span>
            <p class="text-sm font-black text-teal-800 font-mono mt-0.5">Rp ${Number(t.pricePerMonth || room.price).toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div class="p-3 rounded-xl bg-slate-50 border text-xs space-y-1.5">
          <div class="flex justify-between items-center">
            <span class="text-slate-500 font-semibold">${currentLang === 'id' ? 'Total Biaya Sewa:' : 'Total Rent:'}</span>
            <span class="font-bold text-slate-800 font-mono">Rp ${Number(t.totalRent || (t.pricePerMonth * t.durationMonths)).toLocaleString('id-ID')}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-slate-500 font-semibold">${currentLang === 'id' ? 'Telah Dibayar (Masuk Revenue):' : 'Paid Rent:'}</span>
            <span class="font-bold text-emerald-700 font-mono">Rp ${Number(t.paidAmount || 0).toLocaleString('id-ID')}</span>
          </div>
          ${depAmt > 0 ? `
            <div class="flex justify-between items-center text-sky-800">
              <span class="font-semibold"><i class="fa-solid fa-vault mr-1"></i> Deposit / Jaminan (Titipan):</span>
              <span class="font-bold font-mono">Rp ${depAmt.toLocaleString('id-ID')}</span>
            </div>
          ` : ''}
          <div class="flex justify-between items-center pt-1.5 border-t border-slate-200">
            <span class="font-bold ${Number(t.balance) > 0 ? 'text-rose-700' : 'text-slate-700'}">${currentLang === 'id' ? 'Sisa Tagihan:' : 'Balance:'}</span>
            <div class="text-right">
              <span class="font-black font-mono text-sm ${Number(t.balance) > 0 ? 'text-rose-600' : 'text-emerald-700'}">
                Rp ${Number(t.balance || 0).toLocaleString('id-ID')}
              </span>
              <span class="ml-1 px-2 py-0.5 rounded text-[10px] font-bold ${Number(t.balance) > 0 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}">
                ${Number(t.balance) > 0 ? (currentLang === 'id' ? 'BELUM LUNAS' : 'UNPAID') : (currentLang === 'id' ? 'LUNAS' : 'PAID')}
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (bookings.length > 0) {
    bodyHtml += `
      <div class="space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-[11px] font-black uppercase tracking-wider text-sky-800">
            <i class="fa-solid fa-calendar-check mr-1"></i> Daftar Booking (Akan Terhuni)
          </span>
          ${!isReadOnly ? `
            <button onclick="closeDetailModal(); openBookingModal('${room.number}')" class="text-[11px] font-bold text-sky-700 hover:underline">+ Tambah Booking</button>
          ` : ''}
        </div>
        ${bookings.map(b => {
          const bBal = Number(b.balance || 0);
          const bPaid = Number(b.paidAmount || 0);
          const bDep = Number(b.depositAmount || 0);
          return `
            <div class="p-3 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
              <div class="flex justify-between items-start">
                <div>
                  <strong class="text-sm text-slate-900">${b.name}</strong>
                  <p class="text-[11px] text-slate-600 font-mono">${b.phone || '-'} • NIK: ${b.nik || '-'}</p>
                  <p class="text-[11px] text-sky-900 font-mono font-bold mt-0.5">Jadwal: ${b.startDate} s/d ${b.endDate} (${b.durationMonths} Bln)</p>
                </div>
                <span class="px-2 py-0.5 rounded bg-sky-200 text-sky-900 font-black text-[10px]">BOOKED</span>
              </div>
              <div class="grid grid-cols-3 gap-1.5 text-[11px] bg-white p-2 rounded-lg border border-sky-100">
                <div><span class="text-slate-400 block text-[10px]">DP Titipan</span><strong class="font-mono text-slate-800">Rp ${bPaid.toLocaleString('id-ID')}</strong></div>
                <div><span class="text-slate-400 block text-[10px]">Sisa Sewa</span><strong class="font-mono ${bBal > 0 ? 'text-rose-600' : 'text-emerald-700'}">Rp ${bBal.toLocaleString('id-ID')}</strong></div>
                <div><span class="text-sky-700 block text-[10px]">Deposit</span><strong class="font-mono text-sky-800">Rp ${bDep.toLocaleString('id-ID')}</strong></div>
              </div>
              <div class="flex flex-wrap gap-1.5 justify-end">
                <button onclick="printReceipt('${room.number}', '${b.id}')" class="px-2.5 py-1 bg-slate-700 hover:bg-slate-800 text-white rounded text-[11px] font-bold">
                  <i class="fa-solid fa-receipt mr-1"></i> Kuitansi
                </button>
                ${!isReadOnly ? `
                  ${bBal > 0 ? `
                    <button onclick="closeDetailModal(); openInstallmentModal('${room.number}', '${b.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-bold">
                      <i class="fa-solid fa-wallet mr-1"></i> Pelunasan
                    </button>
                  ` : ''}
                  <button onclick="openEditTenantModal('${room.number}', '${b.id}')" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-bold">
                    <i class="fa-solid fa-pen-to-square mr-1"></i> Edit
                  </button>
                  ${!hasTenant ? `
                    <button onclick="confirmBookingCheckin('${room.number}', '${b.id}')" class="px-2.5 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded text-[11px] font-bold">
                      <i class="fa-solid fa-right-to-bracket mr-1"></i> Check-In Sekarang
                    </button>
                  ` : ''}
                  <button onclick="openCancelBookingModal('${room.number}', '${b.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-bold">
                    <i class="fa-solid fa-ban mr-1"></i> Batalkan
                  </button>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (hasTenant && !isReadOnly) {
    bodyHtml += `
      <button onclick="closeDetailModal(); openBookingModal('${room.number}')" class="w-full py-2 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold rounded-lg text-xs transition flex items-center justify-center gap-1.5">
        <i class="fa-solid fa-calendar-plus"></i> Tambah Booking Berikutnya (Setelah ${room.tenant.endDate})
      </button>
    `;
  }

  bodyHtml += `</div>`;
  document.getElementById("detail-modal-body").innerHTML = bodyHtml;

  const toggleBtn = (id, show, fn) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (show) {
      el.classList.remove("hidden");
      if (fn) el.onclick = fn;
    } else {
      el.classList.add("hidden");
    }
  };

  toggleBtn("btn-print-receipt", hasTenant, () => printReceipt(room.number));
  toggleBtn("btn-open-edit", hasTenant && !isReadOnly, () => openEditTenantModal(room.number));
  toggleBtn("btn-open-renew", hasTenant && !isReadOnly, () => openRenewModal(room.number));
  toggleBtn("btn-cancel-tenant-action", hasTenant && !isReadOnly, () => openCancelBookingModal(room.number, ""));
  toggleBtn("btn-checkout-action", hasTenant && !isReadOnly, () => processCheckout(room.number));
  toggleBtn("btn-open-installment", hasTenant && !isReadOnly && Number(room.tenant.balance) > 0, () => {
    closeDetailModal();
    openInstallmentModal(room.number);
  });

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
function openInstallmentModal(roomNum, bookingId = "") {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mencatat pembayaran!" : "Read-only mode cannot record payments!");
    return;
  }
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room) return;

  const target = bookingId
    ? (Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === String(bookingId)) : null)
    : room.tenant;

  if (!target) {
    alert(currentLang === 'id' ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }

  const balance = Number(target.balance || 0);

  const setEl = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
  setEl("inst-modal-room", `Kamar ${room.number} (${room.type})${bookingId ? ' - Booking' : ''}`);
  setEl("inst-modal-tenant", target.name);
  setEl("inst-modal-total-rent", `Rp ${Number(target.totalRent || (target.pricePerMonth * target.durationMonths)).toLocaleString('id-ID')}`);
  setEl("inst-modal-paid", `Rp ${Number(target.paidAmount || 0).toLocaleString('id-ID')}`);
  setEl("inst-modal-balance", `Rp ${balance.toLocaleString('id-ID')}`);

  const roomInput = document.getElementById("inst-room-num");
  if (roomInput) roomInput.value = String(room.number);
  const bInput = document.getElementById("inst-booking-id");
  if (bInput) bInput.value = bookingId ? String(bookingId) : "";

  const amountInput = document.getElementById("inst-amount-input");
  if (amountInput) {
    amountInput.value = balance > 0 ? balance : "";
    amountInput.max = balance > 0 ? balance : 999999999;
  }

  const dateInput = document.getElementById("inst-date-input");
  if (dateInput) dateInput.value = getTodayLocalStr();

  const noteInput = document.getElementById("inst-note-input");
  if (noteInput) noteInput.value = "";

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
    const bookingId = (document.getElementById("inst-booking-id")?.value || "").trim();
    const payAmount = parseInt(document.getElementById("inst-amount-input").value, 10) || 0;
    const payDate = document.getElementById("inst-date-input").value;
    const payMethod = document.getElementById("inst-method-input").value;
    const payNote = document.getElementById("inst-note-input").value.trim();

    if (payAmount <= 0) {
      alert(currentLang === 'id' ? "Nominal pembayaran harus lebih besar dari 0!" : "Amount must be greater than 0!");
      return;
    }

    const roomIndex = rooms.findIndex(r => String(r.number).trim() === roomNum);
    if (roomIndex === -1) return;

    const isBookingTarget = Boolean(bookingId);
    const target = isBookingTarget
      ? (Array.isArray(rooms[roomIndex].bookings) ? rooms[roomIndex].bookings.find(b => String(b.id) === bookingId) : null)
      : rooms[roomIndex].tenant;
    if (!target) return;

    const prevBalance = Number(target.balance || 0);
    const newPaid = Number(target.paidAmount || 0) + payAmount;
    const newBalance = Math.max(0, prevBalance - payAmount);
    const newStatus = (newBalance === 0) ? "LUNAS" : "BELUM LUNAS";
    const paymentId = "PAY-" + Date.now();

    target.paidAmount = newPaid;
    target.balance = newBalance;
    target.paymentStatus = newStatus;
    safeSet("comfyzone_master_rooms", rooms);

    const paymentRecord = {
      id: paymentId,
      trxId: target.trxId || "",
      bookingId: isBookingTarget ? bookingId : "",
      date: payDate,
      effectiveDate: payDate,
      roomNumber: String(roomNum),
      tenantName: target.name,
      amount: payAmount,
      method: payMethod,
      type: newBalance === 0 ? "Pelunasan" : "Pembayaran Bertahap",
      category: "rent",
      checkedIn: !isBookingTarget,
      isBooking: isBookingTarget,
      notes: payNote || (newBalance === 0 ? "Pelunasan Penuh" : `Cicilan (Sisa Rp ${newBalance.toLocaleString('id-ID')})`),
      recordedBy: currentUser ? currentUser.name : "Admin"
    };
    payments.unshift(paymentRecord);
    safeSet("comfyzone_master_payments", payments);

    const histIdx = history.findIndex(h =>
      (target.trxId && h.trxId === target.trxId) ||
      (isBookingTarget && h.bookingId === bookingId) ||
      (String(h.roomNumber) === roomNum && h.status === (isBookingTarget ? "BOOKING" : "AKTIF"))
    );
    if (histIdx !== -1) {
      history[histIdx].paidAmount = newPaid;
      history[histIdx].balance = newBalance;
      history[histIdx].paymentStatus = newStatus;
      safeSet("comfyzone_master_history", history);
    }

    closeInstallmentModal();
    renderAll();

    sendToCloud({
      action: isBookingTarget ? "booking_payment" : "payment",
      roomNumber: String(roomNum),
      bookingId: isBookingTarget ? bookingId : "",
      payment: paymentRecord,
      newPaidAmount: newPaid,
      newBalance: newBalance,
      paymentStatus: newStatus
    });

    const askPrint = confirm(currentLang === 'id'
      ? `Pembayaran Rp ${payAmount.toLocaleString('id-ID')} untuk Kamar ${roomNum} (${target.name}) BERHASIL dicatat!\nStatus: ${newStatus}${newBalance > 0 ? ` (Sisa Rp ${newBalance.toLocaleString('id-ID')})` : ''}.\n\nCetak Kuitansi Pembayaran?`
      : `Payment recorded successfully! Print receipt now?`);
    if (askPrint) {
      printReceipt(roomNum, bookingId || null);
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
    : { totalRev: 0, totalExp: 0, netProfit: 0, revenueItems: [], expenseItems: [], totalHeldFunds: 0 };

  const totalRevenue = fin.totalRev;
  const totalExpense = fin.totalExp;
  const netProfit = fin.netProfit;

  const statRev = document.getElementById("stat-revenue");
  if (statRev) statRev.innerText = "Rp " + totalRevenue.toLocaleString("id-ID");
  const statRevTrx = document.getElementById("stat-revenue-trx");
  if (statRevTrx) statRevTrx.innerText = `${fin.revenueItems.length} ${currentLang === 'id' ? 'Transaksi' : 'Transactions'}`;
  const statHeldDep = document.getElementById("stat-held-deposits");
  if (statHeldDep) {
    const held = Number(fin.totalHeldFunds || 0);
    statHeldDep.innerText = `${currentLang === 'id' ? 'Titipan DP & Deposit:' : 'Held DP & Deposit:'} Rp ${held.toLocaleString("id-ID")}`;
  }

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
  const bookedCount = rooms.filter(r => Array.isArray(r.bookings) && r.bookings.length > 0).length;
  const vacant = totalRooms - occupied;
  const occupancyRate = ((occupied / totalRooms) * 100).toFixed(1);

  const statOcc = document.getElementById("stat-occupied");
  if (statOcc) statOcc.innerHTML = `${occupied} <span class="text-sm font-normal text-slate-400">/ 26</span>`;
  const statOccRate = document.getElementById("stat-occupancy-rate");
  if (statOccRate) {
    statOccRate.innerText = `${occupancyRate}% ${currentLang === 'id' ? 'Terisi' : 'Occupied'}` + (bookedCount > 0 ? ` (+${bookedCount} Booking)` : '');
  }

  renderCharts(totalRevenue, totalExpense, netProfit, occupied, vacant);
}

// ================= RIWAYAT SEWA =================
function renderHistoryTable() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;
  const search = (document.getElementById("history-search-input")?.value || "").toLowerCase();
  const canEdit = !isReadOnlyUser();

  const indexed = history.map((item, idx) => ({ item, idx }));
  const filtered = indexed.filter(({ item }) =>
    (item.roomNumber || "").toLowerCase().includes(search) ||
    (item.name || "").toLowerCase().includes(search) ||
    (item.phone || "").toLowerCase().includes(search) ||
    (item.trxId || "").toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${canEdit ? 10 : 9}" class="text-center py-8 text-slate-400">${currentLang === 'id' ? 'Belum ada data riwayat.' : 'No history records found.'}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(({ item, idx }) => {
    const st = String(item.status || "AKTIF").toUpperCase();
    const statusBadge = st === 'AKTIF'
      ? 'bg-emerald-100 text-emerald-800'
      : (st === 'BOOKING' ? 'bg-sky-100 text-sky-800' : (st === 'DIBATALKAN' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'));
    const shownAmount = Number(item.paidAmount !== undefined ? item.paidAmount : (item.totalPayment || 0));
    const depAmount = Number(item.depositAmount || 0);
    const isErrPhone = String(item.phone || "").trim() === "#ERROR!";
    const phoneHtml = isErrPhone
      ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold" title="Format nomor +62 terbaca rumus oleh Sheets — klik Edit untuk memperbaiki">#ERROR! (Edit)</span>`
      : (item.phone || '-');
    const dpForf = Number(item.dpForfeited || 0);
    const dpRef = Number(item.dpRefunded || 0);

    return `
      <tr class="hover:bg-slate-50 border-b">
        <td class="p-2.5 font-bold text-slate-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${item.roomNumber}</td>
        <td class="p-2.5">
          <strong class="text-slate-800">${item.name}</strong>
          ${item.notes ? `<div class="text-[10px] text-slate-400 truncate max-w-[200px]" title="${String(item.notes).replace(/"/g, '&quot;')}">${item.notes}</div>` : ''}
        </td>
        <td class="p-2.5 font-mono">${phoneHtml}</td>
        <td class="p-2.5 font-mono text-slate-600">${item.startDate}</td>
        <td class="p-2.5 font-mono font-bold text-teal-900">${item.endDate}</td>
        <td class="p-2.5 text-center">${item.durationMonths} ${currentLang === 'id' ? 'Bulan' : 'Mo'}</td>
        <td class="p-2.5 text-right font-bold text-emerald-700 font-mono">
          Rp ${shownAmount.toLocaleString('id-ID')}
          ${depAmount > 0 ? `<div class="text-[10px] text-sky-700 font-normal">+Dep Rp ${depAmount.toLocaleString('id-ID')}</div>` : ''}
          ${st === 'DIBATALKAN' && (dpForf > 0 || dpRef > 0) ? `<div class="text-[10px] text-slate-500 font-normal">Hangus: ${dpForf.toLocaleString('id-ID')} • Kembali: ${dpRef.toLocaleString('id-ID')}</div>` : ''}
        </td>
        <td class="p-2.5 text-center">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusBadge}">
            ${st}
          </span>
        </td>
        <td class="p-2.5 font-mono text-slate-500">${item.checkoutDate || '-'}</td>
        ${canEdit ? `
          <td class="p-2.5 text-center whitespace-nowrap">
            <button type="button" onclick="openEditHistoryModal(${idx})" class="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded text-[10px] font-bold mr-1" title="Edit Riwayat">
              <i class="fa-solid fa-pen"></i> Edit
            </button>
            <button type="button" onclick="deleteHistoryRecord(${idx})" class="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] font-bold" title="Hapus Riwayat">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        ` : ''}
      </tr>
    `;
  }).join("");
}

// ================= DENAH CEPAT (GRID) =================
function renderQuickGrid() {
  const container = document.getElementById("quick-grid");
  if (!container) return;

  container.innerHTML = rooms.map(r => {
    const isOccupied = (r.status === "OCCUPIED" && Boolean(r.tenant));
    const bookings = Array.isArray(r.bookings) ? r.bookings : [];
    const hasBookings = bookings.length > 0;
    let bgClass = "bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200";
    let subLabel = currentLang === 'id' ? 'Kosong' : 'Vacant';

    if (isOccupied) {
      subLabel = r.tenant.name.split(' ')[0];
      const days = getDaysRemaining(r.tenant.endDate);
      const hasBalance = Number(r.tenant.balance || 0) > 0;
      if (days < 0) {
        bgClass = "bg-red-100 text-red-800 border-red-500 font-black animate-pulse hover:bg-red-200";
      } else if (hasBalance) {
        bgClass = "bg-red-100 text-red-800 border-red-400 font-black hover:bg-red-200";
      } else if (days <= 3) {
        bgClass = "bg-orange-100 text-orange-800 border-orange-400 font-bold hover:bg-orange-200";
      } else if (days <= 14) {
        bgClass = "bg-amber-100 text-amber-800 border-amber-400 font-bold hover:bg-amber-200";
      } else {
        bgClass = "bg-teal-100 text-teal-800 border-teal-300 font-bold hover:bg-teal-200";
      }
    } else if (hasBookings) {
      bgClass = "bg-sky-100 text-sky-800 border-sky-300 font-bold hover:bg-sky-200";
      subLabel = `${bookings[0].name.split(' ')[0]}`;
    }

    return `
      <button onclick="handleRoomQuickClick('${r.number}')" class="p-2 border rounded-lg text-center text-xs transition relative ${bgClass}">
        <div class="font-black text-sm">${r.number}</div>
        <div class="text-[9px] truncate opacity-80">${subLabel}</div>
        ${isOccupied && hasBookings ? `<span class="absolute top-1 right-1 w-2 h-2 rounded-full bg-sky-500" title="Ada Booking Berikutnya"></span>` : ''}
      </button>
    `;
  }).join("");
}

function handleRoomQuickClick(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  const hasTenant = Boolean(room && room.status === "OCCUPIED" && room.tenant);
  const hasBookings = Boolean(room && Array.isArray(room.bookings) && room.bookings.length > 0);
  if (hasTenant || hasBookings) {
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

// ================= ADMIN: EDIT / HAPUS RIWAYAT & PEMBAYARAN =================
function refreshActiveDrilldownIfOpen() {
  const drillModal = document.getElementById("financial-drilldown-modal");
  const isOpen = drillModal && (drillModal.style.display === "flex" || (!drillModal.classList.contains("hidden") && drillModal.style.display !== "none"));
  if (isOpen && typeof openFinancialDrilldown === "function") {
    const cat = (typeof activeDrilldownCategory !== "undefined" && activeDrilldownCategory) ? activeDrilldownCategory : "revenue";
    openFinancialDrilldown(cat);
  }
}

function jumpToEditHistory(trxId, roomNumber, name) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat mengedit data!" : "Read-only mode cannot edit records!");
    return;
  }
  if (typeof closeFinancialDrilldownModal === "function") {
    closeFinancialDrilldownModal();
  }
  switchTab("history");

  const tId = String(trxId || "").trim();
  const rNum = String(roomNumber || "").trim();
  const tName = String(name || "").trim().toLowerCase();

  let foundIdx = -1;
  if (tId) {
    foundIdx = history.findIndex(h => String(h.trxId || "").trim() === tId);
  }
  if (foundIdx === -1 && rNum) {
    foundIdx = history.findIndex(h =>
      String(h.roomNumber || "").trim() === rNum &&
      (!tName || String(h.name || "").trim().toLowerCase() === tName)
    );
  }

  const searchInput = document.getElementById("history-search-input");
  if (searchInput && (rNum || name)) {
    searchInput.value = rNum || name;
    renderHistoryTable();
  }

  if (foundIdx !== -1) {
    openEditHistoryModal(foundIdx);
  } else {
    alert(currentLang === 'id'
      ? `Data riwayat untuk Kamar ${rNum || '-'} (${name || '-'}) tidak ditemukan. Silakan periksa tabel Riwayat.`
      : `History record for Room ${rNum || '-'} (${name || '-'}) was not found. Please check the History table.`);
  }
}

function openEditHistoryModal(idx) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat mengedit riwayat!" : "Read-only mode cannot edit history!");
    return;
  }
  const item = history[idx];
  if (!item) return;

  const modal = document.getElementById("edit-history-modal");
  if (!modal) return;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = (val === undefined || val === null) ? "" : val;
  };

  const rawPhone = String(item.phone || "").trim();
  const cleanPhone = rawPhone === "#ERROR!" ? "" : rawPhone;

  setVal("eh-index", idx);
  setVal("eh-orig-trx", item.trxId || "");
  setVal("eh-orig-room", item.roomNumber || "");
  setVal("eh-orig-name", item.name || "");
  setVal("eh-orig-start", item.startDate || "");
  setVal("eh-room", item.roomNumber || "");
  setVal("eh-name", item.name || "");
  setVal("eh-phone", cleanPhone);
  setVal("eh-email", item.email || "");
  setVal("eh-nik", item.nik || "");
  setVal("eh-start", item.startDate || "");
  setVal("eh-end", item.endDate || "");
  setVal("eh-duration", Number(item.durationMonths) || 1);
  setVal("eh-rate", Number(item.pricePerMonth) || 0);
  setVal("eh-total", Number(item.totalPayment) || 0);
  setVal("eh-paid", Number(item.paidAmount !== undefined ? item.paidAmount : (item.totalPayment || 0)));
  setVal("eh-balance", Number(item.balance) || 0);
  setVal("eh-status", String(item.status || "AKTIF").toUpperCase());
  setVal("eh-checkout", item.checkoutDate || "");
  setVal("eh-dp-forfeit", Number(item.dpForfeited) || 0);
  setVal("eh-dp-refund", Number(item.dpRefunded) || 0);
  setVal("eh-deposit", Number(item.depositAmount) || 0);
  setVal("eh-notes", item.notes || "");

  const trxLabel = document.getElementById("eh-trx-label");
  if (trxLabel) {
    trxLabel.innerText = item.trxId ? `ID Trx: ${item.trxId}` : `Kamar ${item.roomNumber || '-'} • ${item.name || '-'}`;
  }

  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function closeEditHistoryModal() {
  const modal = document.getElementById("edit-history-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

async function handleEditHistorySubmit(e) {
  e.preventDefault();
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat menyimpan perubahan!" : "Read-only mode cannot save changes!");
    return;
  }

  const idx = parseInt(document.getElementById("eh-index")?.value, 10);
  if (isNaN(idx) || !history[idx]) {
    alert(currentLang === 'id' ? "Baris riwayat tidak ditemukan." : "History row not found.");
    return;
  }

  const origTrxId = String(document.getElementById("eh-orig-trx")?.value || "").trim();
  const origRoom = String(document.getElementById("eh-orig-room")?.value || "").trim();
  const origName = String(document.getElementById("eh-orig-name")?.value || "").trim();
  const origStart = String(document.getElementById("eh-orig-start")?.value || "").trim();

  const roomNumber = String(document.getElementById("eh-room")?.value || "").trim();
  const name = String(document.getElementById("eh-name")?.value || "").trim();
  const rawPhone = String(document.getElementById("eh-phone")?.value || "").trim();
  const phone = rawPhone === "#ERROR!" ? "" : rawPhone;
  const email = String(document.getElementById("eh-email")?.value || "").trim();
  const nik = String(document.getElementById("eh-nik")?.value || "").trim();
  const startDate = String(document.getElementById("eh-start")?.value || "").trim();
  const endDate = String(document.getElementById("eh-end")?.value || "").trim();
  const durationMonths = Math.max(1, Number(document.getElementById("eh-duration")?.value) || 1);
  const pricePerMonth = Math.max(0, Number(document.getElementById("eh-rate")?.value) || 0);
  const totalPayment = Math.max(0, Number(document.getElementById("eh-total")?.value) || 0);
  const paidAmount = Math.max(0, Number(document.getElementById("eh-paid")?.value) || 0);
  const balance = Math.max(0, Number(document.getElementById("eh-balance")?.value) || 0);
  const status = String(document.getElementById("eh-status")?.value || "AKTIF").toUpperCase();
  const checkoutDate = String(document.getElementById("eh-checkout")?.value || "").trim();
  const dpForfeited = Math.max(0, Number(document.getElementById("eh-dp-forfeit")?.value) || 0);
  const dpRefunded = Math.max(0, Number(document.getElementById("eh-dp-refund")?.value) || 0);
  const depositAmount = Math.max(0, Number(document.getElementById("eh-deposit")?.value) || 0);
  const notes = String(document.getElementById("eh-notes")?.value || "").trim();
  const paymentStatus = balance > 0 ? "BELUM LUNAS" : "LUNAS";

  const prev = history[idx];
  const updated = {
    ...prev,
    trxId: prev.trxId || origTrxId,
    roomNumber,
    name,
    phone,
    email,
    nik,
    startDate,
    endDate,
    durationMonths,
    pricePerMonth,
    totalPayment,
    paidAmount,
    balance,
    paymentStatus,
    status,
    checkoutDate,
    dpForfeited,
    dpRefunded,
    depositAmount,
    notes
  };
  history[idx] = updated;
  safeSet("comfyzone_master_history", history);

  // Sinkronkan entri DP Hangus di payments jika status / nilai dpForfeited berubah
  const syncForfeitedPayment = Boolean(
    status === "DIBATALKAN" ||
    String(prev.status || "").toUpperCase() === "DIBATALKAN" ||
    Number(prev.dpForfeited || 0) !== dpForfeited
  );
  if (syncForfeitedPayment && Array.isArray(payments)) {
    const targetTrx = String(updated.trxId || origTrxId).trim();
    let payChanged = false;
    const nextPayments = [];
    for (let i = 0; i < payments.length; i++) {
      const p = payments[i];
      const pCat = String(p?.category || "").toLowerCase();
      const isForfeit = pCat === "forfeited_dp" || /dp hangus/i.test(String(p?.type || ""));
      const matchTrx = targetTrx && String(p?.trxId || "").trim() === targetTrx;
      if (isForfeit && matchTrx) {
        payChanged = true;
        if (dpForfeited <= 0 || status !== "DIBATALKAN") {
          continue; // Hapus DP Hangus lokal karena sudah dikembalikan / bukan dibatalkan
        }
        nextPayments.push({ ...p, amount: dpForfeited, notes });
      } else {
        nextPayments.push(p);
      }
    }
    if (payChanged) {
      payments = nextPayments;
      safeSet("comfyzone_master_payments", payments);
    }
  }

  closeEditHistoryModal();
  renderAll();
  refreshActiveDrilldownIfOpen();

  sendToCloud({
    action: "update_history",
    originalTrxId: origTrxId,
    originalRoomNumber: origRoom,
    originalName: origName,
    originalStartDate: origStart,
    history: updated,
    syncForfeitedPayment,
    dpForfeited
  });

  alert(currentLang === 'id'
    ? `Koreksi riwayat Kamar ${roomNumber} (${name}) berhasil disimpan!`
    : `History correction for Room ${roomNumber} (${name}) saved!`);
}

async function deleteHistoryRecord(idx) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat menghapus riwayat!" : "Read-only mode cannot delete history!");
    return;
  }
  const item = history[idx];
  if (!item) return;

  const label = `Kamar ${item.roomNumber || '-'} - ${item.name || '-'} (${item.status || '-'}, Rp ${Number(item.paidAmount || 0).toLocaleString('id-ID')})`;
  const ok = confirm(currentLang === 'id'
    ? `Hapus permanen baris riwayat ini?\n\n${label}\n\nCatatan: Pastikan Anda juga menghapus transaksi DP Hangus di Rincian Revenue jika ada.`
    : `Permanently delete this history row?\n\n${label}`);
  if (!ok) return;

  history.splice(idx, 1);
  safeSet("comfyzone_master_history", history);
  renderAll();
  refreshActiveDrilldownIfOpen();

  sendToCloud({
    action: "delete_history",
    trxId: item.trxId || "",
    roomNumber: item.roomNumber || "",
    name: item.name || "",
    startDate: item.startDate || "",
    status: item.status || ""
  });
}

function openEditPaymentModal(paymentId) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat mengedit transaksi!" : "Read-only mode cannot edit transactions!");
    return;
  }
  const pid = String(paymentId || "").trim();
  const p = Array.isArray(payments) ? payments.find(item => String(item?.id || "").trim() === pid) : null;
  if (!p) {
    alert(currentLang === 'id' ? "Data transaksi pembayaran tidak ditemukan." : "Payment transaction not found.");
    return;
  }

  const modal = document.getElementById("edit-payment-modal");
  if (!modal) return;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = (val === undefined || val === null) ? "" : val;
  };

  setVal("ep-id", pid);
  setVal("ep-room", p.roomNumber || "");
  setVal("ep-name", p.tenantName || "");
  setVal("ep-type", p.type || "");
  setVal("ep-amount", Number(p.amount) || 0);
  setVal("ep-date", p.effectiveDate || p.date || "");
  setVal("ep-method", p.method || "Transfer / Tunai");
  setVal("ep-notes", p.notes || "");

  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function closeEditPaymentModal() {
  const modal = document.getElementById("edit-payment-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

async function handleEditPaymentSubmit(e) {
  e.preventDefault();
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat mengubah transaksi!" : "Read-only mode cannot modify transactions!");
    return;
  }

  const pid = String(document.getElementById("ep-id")?.value || "").trim();
  const roomNumber = String(document.getElementById("ep-room")?.value || "").trim();
  const tenantName = String(document.getElementById("ep-name")?.value || "").trim();
  const type = String(document.getElementById("ep-type")?.value || "").trim();
  const amount = Math.max(0, Number(document.getElementById("ep-amount")?.value) || 0);
  const effDate = String(document.getElementById("ep-date")?.value || "").trim();
  const method = String(document.getElementById("ep-method")?.value || "").trim();
  const notes = String(document.getElementById("ep-notes")?.value || "").trim();

  if (amount <= 0) {
    closeEditPaymentModal();
    await deletePaymentRecord(pid);
    return;
  }

  const idx = Array.isArray(payments) ? payments.findIndex(item => String(item?.id || "").trim() === pid) : -1;
  if (idx === -1) {
    alert(currentLang === 'id' ? "Transaksi tidak ditemukan." : "Transaction not found.");
    return;
  }

  const updated = {
    ...payments[idx],
    roomNumber,
    tenantName,
    type,
    amount,
    date: effDate || payments[idx].date,
    effectiveDate: effDate || payments[idx].effectiveDate || payments[idx].date,
    method,
    notes
  };
  payments[idx] = updated;
  safeSet("comfyzone_master_payments", payments);

  closeEditPaymentModal();
  renderAll();
  refreshActiveDrilldownIfOpen();

  sendToCloud({
    action: "update_payment",
    paymentId: pid,
    payment: updated
  });

  alert(currentLang === 'id'
    ? `Transaksi Kamar ${roomNumber} (${tenantName}) berhasil diperbarui!`
    : `Transaction for Room ${roomNumber} (${tenantName}) updated!`);
}

async function deletePaymentRecord(paymentId) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat menghapus transaksi!" : "Read-only mode cannot delete transactions!");
    return;
  }
  const pid = String(paymentId || "").trim();
  if (!pid || !Array.isArray(payments)) return;

  const target = payments.find(item => String(item?.id || "").trim() === pid);
  if (!target) return;

  // Kumpulkan juga ID duplikat identik agar penghapusan 1x membersihkan salinan kembarnya
  const idsToDelete = new Set([pid]);
  if (typeof getFilteredFinancialData === "function") {
    const fin = getFilteredFinancialData();
    const matchedRev = (fin.revenueItems || []).find(item => String(item.paymentId || "") === pid);
    if (matchedRev && Array.isArray(matchedRev.duplicateIds)) {
      matchedRev.duplicateIds.forEach(dupId => {
        if (dupId) idsToDelete.add(String(dupId).trim());
      });
    }
  }
  const idList = Array.from(idsToDelete);
  const extraText = idList.length > 1
    ? `\n\n(${idList.length} baris duplikat identik akan ikut dihapus sekaligus.)`
    : "";

  const ok = confirm(currentLang === 'id'
    ? `Hapus permanen transaksi pemasukan ini?\n\nKamar ${target.roomNumber || '-'} • ${target.tenantName || '-'}\n${target.type || '-'} • Rp ${Number(target.amount || 0).toLocaleString('id-ID')}${extraText}`
    : `Permanently delete this revenue transaction?\n\nRoom ${target.roomNumber || '-'} • ${target.tenantName || '-'}\n${target.type || '-'} • Rp ${Number(target.amount || 0).toLocaleString('id-ID')}`);
  if (!ok) return;

  payments = payments.filter(item => !idsToDelete.has(String(item?.id || "").trim()));
  safeSet("comfyzone_master_payments", payments);

  renderAll();
  refreshActiveDrilldownIfOpen();

  sendToCloud({
    action: "delete_payment",
    paymentIds: idList
  });
}

async function cleanDuplicatePayments() {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak dapat membersihkan duplikat!" : "Read-only mode cannot clean duplicates!");
    return;
  }
  if (typeof getFilteredFinancialData !== "function") return;
  const fin = getFilteredFinancialData();
  const dupIds = Array.isArray(fin.duplicatePaymentIds)
    ? fin.duplicatePaymentIds.map(id => String(id || "").trim()).filter(Boolean)
    : [];

  if (dupIds.length === 0) {
    alert(currentLang === 'id' ? "Tidak ada data duplikat DP Hangus/Klaim Deposit yang ditemukan pada periode ini." : "No duplicate forfeited DP/deposit claim rows found for this period.");
    return;
  }

  const ok = confirm(currentLang === 'id'
    ? `Hapus ${dupIds.length} baris duplikat DP Hangus / Klaim Deposit dari aplikasi & Google Sheets?\n\n(1 baris asli akan tetap dipertahankan; jika DP seharusnya dikembalikan penuh, klik tombol Hapus/Edit setelahnya.)`
    : `Remove ${dupIds.length} duplicate forfeited DP / deposit claim rows from app & Google Sheets?`);
  if (!ok) return;

  const dupSet = new Set(dupIds);
  payments = (Array.isArray(payments) ? payments : []).filter(p => !dupSet.has(String(p?.id || "").trim()));
  safeSet("comfyzone_master_payments", payments);

  renderAll();
  refreshActiveDrilldownIfOpen();

  sendToCloud({
    action: "delete_payment",
    paymentIds: dupIds
  });

  alert(currentLang === 'id'
    ? `${dupIds.length} baris duplikat berhasil dibersihkan!`
    : `${dupIds.length} duplicate rows cleaned!`);
}

