// ====================================================================
// NOTIFICATIONS.JS - MANAJEMEN NOTIFIKASI LONCENG & PENGINGAT SISTEM
// 1. Akan Jatuh Tempo Terkategori (Nunggak/Overdue Merah, H-3, H-7, H-10, H-14)
// 2. Tunggakan Belum Lunas / Nunggak Bayar (Warna Merah)
// 3. Jadwal Check-In Booking (H-7 / Hari Ini / Terlewat)
// 4. Pemeliharaan Rutin & Servis AC / Cleaning Kamar (Reminder H-7)
// ====================================================================

let activeNotifFilter = "all";

function getDaysRemaining(endDateStr) {
  if (!endDateStr) return 999;
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const cleanStr = String(endDateStr).split("T")[0];
    const parts = cleanStr.split("-");
    if (parts.length === 3) {
      const end = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      end.setHours(0, 0, 0, 0);
      return Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    }

    const end = new Date(endDateStr);
    end.setHours(0, 0, 0, 0);
    return Math.ceil((end - today) / (1000 * 60 * 60 * 24));
  } catch (e) {
    return 999;
  }
}

function getDaysElapsedSince(startDateStr) {
  if (!startDateStr) return 0;
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const cleanStr = String(startDateStr).split("T")[0];
    const parts = cleanStr.split("-");
    let startD;
    if (parts.length === 3) {
      startD = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    } else {
      startD = new Date(startDateStr);
    }
    startD.setHours(0, 0, 0, 0);
    if (isNaN(startD.getTime())) return 0;
    return Math.max(0, Math.floor((today - startD) / (1000 * 60 * 60 * 24)));
  } catch (e) {
    return 0;
  }
}

const EXPIRING_CATEGORIES = [
  {
    key: "overdue",
    order: 1,
    titleId: "Nunggak / Lewat Jatuh Tempo",
    titleEn: "Overdue / Past Due Date",
    shortId: "Nunggak",
    shortEn: "Overdue",
    badgeClass: "bg-red-600 text-white",
    pillClass: "bg-red-100 text-red-800 border-red-300",
    activePillClass: "bg-red-600 text-white border-red-600",
    borderClass: "border-red-400",
    bgClass: "bg-red-50/80",
    headerClass: "text-red-800 border-red-200",
    dotClass: "bg-red-600"
  },
  {
    key: "3d",
    order: 2,
    titleId: "Akan Jatuh Tempo H-3 / Hari Ini (0–3 Hari)",
    titleEn: "Due Soon H-3 / Today (0–3 Days)",
    shortId: "H-3 / Hari Ini",
    shortEn: "H-3 / Today",
    badgeClass: "bg-orange-600 text-white",
    pillClass: "bg-orange-100 text-orange-800 border-orange-300",
    activePillClass: "bg-orange-600 text-white border-orange-600",
    borderClass: "border-orange-300",
    bgClass: "bg-orange-50/70",
    headerClass: "text-orange-800 border-orange-200",
    dotClass: "bg-orange-500"
  },
  {
    key: "7d",
    order: 3,
    titleId: "Akan Jatuh Tempo H-7 (4–7 Hari)",
    titleEn: "Due Soon H-7 (4–7 Days)",
    shortId: "H-7 (4–7 Hr)",
    shortEn: "H-7 (4–7d)",
    badgeClass: "bg-amber-500 text-white",
    pillClass: "bg-amber-100 text-amber-900 border-amber-300",
    activePillClass: "bg-amber-500 text-white border-amber-500",
    borderClass: "border-amber-300",
    bgClass: "bg-amber-50/70",
    headerClass: "text-amber-800 border-amber-200",
    dotClass: "bg-amber-500"
  },
  {
    key: "10d",
    order: 4,
    titleId: "Akan Jatuh Tempo H-10 (8–10 Hari)",
    titleEn: "Due Soon H-10 (8–10 Days)",
    shortId: "H-10 (8–10 Hr)",
    shortEn: "H-10 (8–10d)",
    badgeClass: "bg-indigo-600 text-white",
    pillClass: "bg-indigo-100 text-indigo-800 border-indigo-300",
    activePillClass: "bg-indigo-600 text-white border-indigo-600",
    borderClass: "border-indigo-300",
    bgClass: "bg-indigo-50/60",
    headerClass: "text-indigo-800 border-indigo-200",
    dotClass: "bg-indigo-600"
  },
  {
    key: "14d",
    order: 5,
    titleId: "Akan Jatuh Tempo H-14 (11–14 Hari)",
    titleEn: "Due Soon H-14 (11–14 Days)",
    shortId: "H-14 (11–14 Hr)",
    shortEn: "H-14 (11–14d)",
    badgeClass: "bg-teal-600 text-white",
    pillClass: "bg-teal-100 text-teal-800 border-teal-300",
    activePillClass: "bg-teal-600 text-white border-teal-600",
    borderClass: "border-teal-300",
    bgClass: "bg-teal-50/60",
    headerClass: "text-teal-800 border-teal-200",
    dotClass: "bg-teal-600"
  }
];

function getExpiringCategory(days) {
  const d = Number(days);
  if (d < 0) return EXPIRING_CATEGORIES[0];
  if (d <= 3) return EXPIRING_CATEGORIES[1];
  if (d <= 7) return EXPIRING_CATEGORIES[2];
  if (d <= 10) return EXPIRING_CATEGORIES[3];
  return EXPIRING_CATEGORIES[4];
}

// 1. Kamar yang masa sewanya akan jatuh tempo (H-14, H-10, H-7, H-3) atau sudah nunggak/overdue
function getExpiringRooms() {
  const expiring = [];
  rooms.forEach(r => {
    if (r.status === "OCCUPIED" && r.tenant) {
      const days = getDaysRemaining(r.tenant.endDate);
      if (days <= 14) {
        const category = getExpiringCategory(days);
        expiring.push({
          room: r.number,
          floor: r.floor,
          type: r.type,
          price: r.tenant.pricePerMonth || r.price,
          name: r.tenant.name,
          phone: r.tenant.phone || "",
          days: days,
          tier: category.key,
          category: category,
          endDate: r.tenant.endDate,
          balance: Number(r.tenant.balance || 0)
        });
      }
    }
  });

  expiring.sort((a, b) => a.days - b.days);
  return expiring;
}

function getCategorizedExpiringRooms(expiringList) {
  const list = Array.isArray(expiringList) ? expiringList : getExpiringRooms();
  return EXPIRING_CATEGORIES.map(cat => {
    const items = list.filter(item => item.tier === cat.key);
    return {
      category: cat,
      items: items
    };
  }).filter(group => group.items.length > 0);
}

// 2. Penghuni aktif yang menunggak pembayaran sewa (sisa tagihan > 0) - Warna Merah
function getUnpaidRentTenants() {
  const unpaid = [];
  rooms.forEach(r => {
    if (r.status === "OCCUPIED" && r.tenant && r.tenant.checkedIn !== false) {
      const balance = Number(r.tenant.balance || 0);
      if (balance > 0) {
        const startStr = r.tenant.checkinDate || r.tenant.startDate;
        const daysPassed = getDaysElapsedSince(startStr);

        unpaid.push({
          room: r.number,
          floor: r.floor,
          type: r.type,
          name: r.tenant.name,
          phone: r.tenant.phone || "",
          totalRent: Number(r.tenant.totalRent || (Number(r.tenant.pricePerMonth) * Number(r.tenant.durationMonths)) || 0),
          paidAmount: Number(r.tenant.paidAmount || 0),
          balance: balance,
          daysPassed: daysPassed,
          startDate: r.tenant.startDate,
          endDate: r.tenant.endDate,
          isBooking: false
        });
      }
    }
  });

  unpaid.sort((a, b) => b.balance - a.balance);
  return unpaid;
}

// 2B. Jadwal Check-In Booking yang mendekati H-7, Hari Ini, atau sudah lewat tanggal rencana masuk
function getUpcomingBookingAlerts() {
  const alerts = [];
  rooms.forEach(r => {
    const bookings = Array.isArray(r.bookings) ? r.bookings : [];
    const roomOccupied = Boolean(r.status === "OCCUPIED" && r.tenant);
    bookings.forEach(b => {
      const daysUntilStart = getDaysRemaining(b.startDate);
      if (daysUntilStart <= 7) {
        alerts.push({
          room: r.number,
          floor: r.floor,
          type: r.type,
          bookingId: b.id,
          name: b.name,
          phone: b.phone || "",
          startDate: b.startDate,
          endDate: b.endDate,
          paidAmount: Number(b.paidAmount || 0),
          balance: Number(b.balance || 0),
          depositAmount: Number(b.depositAmount || 0),
          days: daysUntilStart,
          roomOccupied
        });
      }
    });
  });

  alerts.sort((a, b) => a.days - b.days);
  return alerts;
}

// 3. Maintenance kamar yang mendekati H-7
function getMaintenanceDueAlerts() {
  if (typeof getMaintenanceAlerts === 'function') {
    return getMaintenanceAlerts();
  }
  return [];
}

function formatExpiringStatusBadge(item) {
  if (item.days < 0) {
    return currentLang === 'id'
      ? `Nunggak ${Math.abs(item.days)} Hari`
      : `Overdue ${Math.abs(item.days)} Days`;
  }
  if (item.days === 0) {
    return currentLang === 'id' ? 'Jatuh Tempo HARI INI' : 'Due TODAY';
  }
  return `H-${item.days} (${item.days} ${currentLang === 'id' ? 'Hari Lagi' : 'Days Left'})`;
}

// Periksa semua jenis notifikasi dan update badge lonceng serta banner
function checkExpirations() {
  const expiring = getExpiringRooms();
  const categorizedExpiring = getCategorizedExpiringRooms(expiring);
  const unpaid = getUnpaidRentTenants();
  const upcomingBookings = getUpcomingBookingAlerts();
  const maintenance = getMaintenanceDueAlerts();

  const totalNotifCount = expiring.length + unpaid.length + upcomingBookings.length + maintenance.length;

  const container = document.getElementById("expiry-alert-container");
  const listEl = document.getElementById("expiry-list");
  const bellBadge = document.getElementById("bell-badge");

  if (bellBadge) {
    if (totalNotifCount > 0) {
      bellBadge.innerText = totalNotifCount;
      bellBadge.classList.remove("hidden");
    } else {
      bellBadge.classList.add("hidden");
    }
  }

  // Tampilkan banner peringatan di dashboard jika ada sewa akan jatuh tempo, nunggak, atau jadwal booking masuk
  if (container) {
    if (expiring.length > 0 || unpaid.length > 0 || upcomingBookings.length > 0) {
      container.classList.remove("hidden");
      if (listEl) {
        let html = "";

        // A. KATEGORI AKAN JATUH TEMPO (H-14, H-10, H-7, H-3) & NUNGGAK (MERAH)
        if (categorizedExpiring.length > 0) {
          const pillsHtml = categorizedExpiring.map(g => {
            const label = currentLang === 'id' ? g.category.shortId : g.category.shortEn;
            return `
              <button onclick="openNotificationModal('expiring:${g.category.key}')" class="px-2 py-0.5 rounded-md border text-[10px] font-bold flex items-center gap-1 transition hover:opacity-90 ${g.category.pillClass}">
                <span class="w-1.5 h-1.5 rounded-full ${g.category.dotClass}"></span>
                <span>${label}: ${g.items.length}</span>
              </button>
            `;
          }).join('');

          html += `
            <div class="pt-1 pb-2 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-amber-200/80">
                <span class="text-[11px] font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <i class="fa-solid fa-calendar-clock text-amber-600"></i>
                  <span>${currentLang === 'id' ? 'Kategori Akan Jatuh Tempo & Nunggak' : 'Due Date & Overdue Categories'} (${expiring.length})</span>
                </span>
                <div class="flex flex-wrap items-center gap-1">${pillsHtml}</div>
              </div>
              ${categorizedExpiring.map(group => {
                const cat = group.category;
                const catTitle = currentLang === 'id' ? cat.titleId : cat.titleEn;
                return `
                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between text-[11px] font-bold ${cat.headerClass} px-1">
                      <span class="flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full ${cat.dotClass}"></span>
                        <span>${catTitle} (${group.items.length})</span>
                      </span>
                    </div>
                    ${group.items.map(item => `
                      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 rounded-lg border ${cat.borderClass} ${cat.key === 'overdue' ? 'bg-red-50' : 'bg-white'} gap-2 shadow-xs">
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="font-black ${cat.key === 'overdue' ? 'text-red-800' : 'text-slate-800'}">${currentLang === 'id' ? 'Kamar' : 'Room'} ${item.room}</span>
                          <span class="text-slate-700 font-semibold">• ${item.name}</span>
                          <span class="px-2 py-0.5 rounded font-black text-[10px] ${cat.badgeClass}">${formatExpiringStatusBadge(item)}</span>
                          <span class="text-[11px] font-mono text-slate-500 hidden md:inline">(${item.endDate})</span>
                        </div>
                        <div class="flex items-center gap-1.5 self-end sm:self-auto">
                          <button onclick="sendWhatsAppReminder('${item.room}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Kirim Pengingat WhatsApp">
                            <i class="fa-brands fa-whatsapp"></i> <span>WhatsApp</span>
                          </button>
                          <button onclick="openRenewModal('${item.room}')" class="px-2.5 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Perpanjang Masa Sewa">
                            <i class="fa-solid fa-arrows-rotate"></i> <span>${currentLang === 'id' ? 'Perpanjang' : 'Renew'}</span>
                          </button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }

        // B. ITEM NUNGGAK BAYAR / SISA TAGIHAN BELUM LUNAS (WARNA MERAH)
        if (unpaid.length > 0) {
          html += `
            <div class="pt-1 pb-2 space-y-1.5">
              <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-red-800 pb-1 border-b border-red-200">
                <span class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-red-600"></span>
                  <span>${currentLang === 'id' ? 'Nunggak Pembayaran Sewa (Belum Lunas)' : 'Unpaid Rent Arrears'} (${unpaid.length})</span>
                </span>
              </div>
          `;
          unpaid.forEach(u => {
            html += `
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 bg-red-50 rounded-lg border border-red-400 gap-2 shadow-xs">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-black text-red-900">${currentLang === 'id' ? 'Kamar' : 'Room'} ${u.room}</span>
                  <span class="text-red-950 font-semibold">• ${u.name}</span>
                  <span class="px-2 py-0.5 rounded bg-red-600 text-white font-black text-[10px]">
                    Nunggak: Rp ${u.balance.toLocaleString('id-ID')}
                  </span>
                  <span class="text-[10px] text-red-700 font-semibold hidden lg:inline">(${u.daysPassed} hari)</span>
                </div>
                <div class="flex items-center gap-1.5 self-end sm:self-auto">
                  <button onclick="sendWhatsAppPaymentReminder('${u.room}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Kirim Tagihan WhatsApp">
                    <i class="fa-brands fa-whatsapp"></i> <span>Tagih WA</span>
                  </button>
                  <button onclick="openInstallmentModal('${u.room}')" class="px-2.5 py-1 bg-red-700 hover:bg-red-800 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Catat Pelunasan">
                    <i class="fa-solid fa-wallet"></i> <span>Pelunasan</span>
                  </button>
                </div>
              </div>
            `;
          });
          html += `</div>`;
        }

        // C. ITEM BOOKING AKAN CHECK-IN (H-7 / HARI INI / TERLEWAT)
        if (upcomingBookings.length > 0) {
          html += `
            <div class="pt-1 space-y-1.5">
              <div class="text-[11px] font-black uppercase tracking-wider text-sky-800 pb-1 border-b border-amber-200/80 flex items-center gap-1.5">
                <i class="fa-solid fa-calendar-check"></i>
                <span>${currentLang === 'id' ? 'Jadwal Check-In Booking (H-7)' : 'Upcoming Booking Check-Ins (H-7)'} (${upcomingBookings.length})</span>
              </div>
          `;
          upcomingBookings.forEach(b => {
            let bBadge = "";
            if (b.days < 0) {
              bBadge = `<span class="px-2 py-0.5 rounded bg-sky-100 text-sky-900 font-bold text-[10px]">Jadwal Masuk Lewat ${Math.abs(b.days)} hr</span>`;
            } else if (b.days === 0) {
              bBadge = `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-black text-[10px]">Check-In HARI INI</span>`;
            } else {
              bBadge = `<span class="px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-bold text-[10px]">Booking H-${b.days}</span>`;
            }

            html += `
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 bg-white rounded-lg border border-sky-200 gap-2 shadow-xs">
                <div class="flex items-center gap-2">
                  <span class="font-black text-sky-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${b.room}</span>
                  <span class="text-slate-700 font-semibold">• ${b.name}</span>
                  ${bBadge}
                  <span class="text-[11px] font-mono text-slate-400 hidden md:inline">(Masuk: ${b.startDate})</span>
                </div>
                <div class="flex items-center gap-1.5 self-end sm:self-auto">
                  ${!b.roomOccupied ? `
                    <button onclick="confirmBookingCheckin('${b.room}', '${b.bookingId}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition">
                      <i class="fa-solid fa-right-to-bracket"></i> <span>Check-In Sekarang</span>
                    </button>
                  ` : ''}
                  <button onclick="showRoomDetail('${b.room}')" class="px-2.5 py-1 bg-sky-700 hover:bg-sky-800 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition">
                    <i class="fa-solid fa-circle-info"></i> <span>Detail</span>
                  </button>
                </div>
              </div>
            `;
          });
          html += `</div>`;
        }

        listEl.innerHTML = html;
      }
    } else {
      container.classList.add("hidden");
    }
  }
}

// Buka Modal Notifikasi saat tombol lonceng diklik
function handleBellClick() {
  openNotificationModal("all");
}

function setNotificationFilter(filterKey) {
  activeNotifFilter = filterKey || "all";
  renderNotificationModalContent();
}

function openNotificationModal(initialFilter) {
  const modal = document.getElementById("notification-modal");
  if (!modal) return;

  if (typeof initialFilter === "string" && initialFilter.trim()) {
    activeNotifFilter = initialFilter.trim();
  } else {
    activeNotifFilter = "all";
  }

  renderNotificationModalContent();
  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function renderNotificationModalContent() {
  const expiring = getExpiringRooms();
  const categorizedExpiring = getCategorizedExpiringRooms(expiring);
  const unpaid = getUnpaidRentTenants();
  const upcomingBookings = getUpcomingBookingAlerts();
  const maintenance = getMaintenanceDueAlerts();
  const totalCount = expiring.length + unpaid.length + upcomingBookings.length + maintenance.length;

  const countEl = document.getElementById("notif-modal-count");
  if (countEl) countEl.innerText = `${totalCount} ${currentLang === 'id' ? 'Perlu Perhatian' : 'Items Need Attention'}`;

  const listEl = document.getElementById("notif-modal-list");
  if (!listEl) return;

  if (totalCount === 0) {
    listEl.innerHTML = `
      <div class="text-center py-8">
        <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 text-xl">
          <i class="fa-solid fa-check"></i>
        </div>
        <p class="font-bold text-slate-800 text-sm">${currentLang === 'id' ? 'Semua Beres & Aman!' : 'All in Good Standing!'}</p>
        <p class="text-xs text-slate-500 mt-1">${currentLang === 'id' ? 'Tidak ada sewa akan jatuh tempo, semua tagihan lunas, dan tidak ada jadwal maintenance mendesak.' : 'No leases due, all balances settled, and no overdue maintenance.'}</p>
      </div>
    `;
    return;
  }

  const isExpiringSubFilter = activeNotifFilter.startsWith("expiring:");
  const activeExpiringTier = isExpiringSubFilter ? activeNotifFilter.split(":")[1] : null;
  const showExpiring = activeNotifFilter === "all" || activeNotifFilter === "expiring" || isExpiringSubFilter;
  const showUnpaid = activeNotifFilter === "all" || activeNotifFilter === "unpaid";
  const showBookings = activeNotifFilter === "all" || activeNotifFilter === "bookings";
  const showMaintenance = activeNotifFilter === "all" || activeNotifFilter === "maintenance";

  const tabBtn = (key, label, count, dangerTone) => {
    const isActive = activeNotifFilter === key || (key === "expiring" && isExpiringSubFilter);
    const cls = isActive
      ? (dangerTone ? "bg-red-600 text-white border-red-600 shadow-xs" : "bg-teal-800 text-white border-teal-800 shadow-xs")
      : (dangerTone ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100");
    return `
      <button type="button" onclick="setNotificationFilter('${key}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition flex items-center gap-1 ${cls}">
        <span>${label}</span>
        <span class="px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : (dangerTone ? 'bg-red-200 text-red-900' : 'bg-slate-200 text-slate-700')}">${count}</span>
      </button>
    `;
  };

  let sectionsHtml = `
    <div class="flex flex-wrap gap-1.5 pb-2 border-b border-slate-200">
      ${tabBtn("all", currentLang === 'id' ? "Semua" : "All", totalCount, false)}
      ${expiring.length > 0 ? tabBtn("expiring", currentLang === 'id' ? "Jatuh Tempo (H-14 s/d Nunggak)" : "Due & Overdue", expiring.length, false) : ''}
      ${unpaid.length > 0 ? tabBtn("unpaid", currentLang === 'id' ? "Nunggak Bayar" : "Unpaid", unpaid.length, true) : ''}
      ${upcomingBookings.length > 0 ? tabBtn("bookings", "Booking", upcomingBookings.length, false) : ''}
      ${maintenance.length > 0 ? tabBtn("maintenance", "Maintenance", maintenance.length, false) : ''}
    </div>
  `;

  // Sub-filter kategori Jatuh Tempo: Nunggak (Merah), H-3, H-7, H-10, H-14
  if (showExpiring && expiring.length > 0) {
    sectionsHtml += `
      <div class="flex flex-wrap items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
        <span class="text-[10px] font-black uppercase text-slate-500 mr-1">${currentLang === 'id' ? 'Kategori Jatuh Tempo:' : 'Due Tier:'}</span>
        <button type="button" onclick="setNotificationFilter('expiring')" class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition ${!isExpiringSubFilter ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}">
          ${currentLang === 'id' ? 'Semua' : 'All'} (${expiring.length})
        </button>
        ${EXPIRING_CATEGORIES.map(cat => {
          const count = expiring.filter(item => item.tier === cat.key).length;
          const label = currentLang === 'id' ? cat.shortId : cat.shortEn;
          const isSelected = activeExpiringTier === cat.key;
          const btnCls = isSelected ? cat.activePillClass : (count > 0 ? cat.pillClass : "bg-white text-slate-400 border-slate-200 opacity-60");
          return `
            <button type="button" onclick="setNotificationFilter('expiring:${cat.key}')" class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition ${btnCls}">
              ${label} (${count})
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  // 1. SEKSI AKAN JATUH TEMPO TERKATEGORI (NUNGGAK MERAH, H-3, H-7, H-10, H-14)
  if (showExpiring && expiring.length > 0) {
    const groupsToShow = activeExpiringTier
      ? categorizedExpiring.filter(g => g.category.key === activeExpiringTier)
      : categorizedExpiring;

    if (groupsToShow.length === 0) {
      sectionsHtml += `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 text-center text-xs text-slate-500">
          ${currentLang === 'id' ? 'Tidak ada kamar pada kategori jatuh tempo ini.' : 'No rooms in this due-date tier.'}
        </div>
      `;
    } else {
      groupsToShow.forEach(group => {
        const cat = group.category;
        const catTitle = currentLang === 'id' ? cat.titleId : cat.titleEn;

        sectionsHtml += `
          <div class="space-y-2 mb-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold border-b pb-1.5 ${cat.headerClass}">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full ${cat.dotClass}"></span>
                <span>${catTitle} (${group.items.length})</span>
              </div>
            </div>
            ${group.items.map(item => `
              <div class="p-3 rounded-xl border ${cat.borderClass} ${cat.bgClass} transition shadow-xs space-y-2">
                <div class="flex justify-between items-start gap-2">
                  <div>
                    <h4 class="text-sm font-black ${cat.key === 'overdue' ? 'text-red-900' : 'text-slate-800'}">Kamar ${item.room} • ${item.name}</h4>
                    <p class="text-[11px] ${cat.key === 'overdue' ? 'text-red-700 font-semibold' : 'text-slate-500'} font-mono">Jatuh Tempo: ${item.endDate}</p>
                  </div>
                  <span class="px-2 py-0.5 rounded text-[11px] font-black whitespace-nowrap ${cat.badgeClass}">
                    ${formatExpiringStatusBadge(item)}
                  </span>
                </div>
                <div class="flex flex-wrap justify-end gap-1.5 pt-1">
                  <button onclick="closeNotificationModal(); showRoomDetail('${item.room}')" class="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-bold flex items-center gap-1">
                    <i class="fa-solid fa-circle-info"></i> <span>Detail</span>
                  </button>
                  <button onclick="closeNotificationModal(); sendWhatsAppReminder('${item.room}')" class="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1">
                    <i class="fa-brands fa-whatsapp"></i> <span>Kirim WA</span>
                  </button>
                  <button onclick="closeNotificationModal(); openRenewModal('${item.room}')" class="px-2.5 py-1.5 ${cat.key === 'overdue' ? 'bg-red-700 hover:bg-red-800' : 'bg-teal-700 hover:bg-teal-800'} text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1">
                    <i class="fa-solid fa-arrows-rotate text-[10px]"></i> <span>${currentLang === 'id' ? 'Perpanjang' : 'Renew'}</span>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      });
    }
  }

  // 2. SEKSI NUNGGAK PEMBAYARAN SEWA (WARNA MERAH)
  if (showUnpaid && unpaid.length > 0) {
    sectionsHtml += `
      <div class="space-y-2 mb-4">
        <div class="flex items-center gap-1.5 text-xs font-bold text-red-800 border-b border-red-200 pb-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-red-600"></span>
          <span>${currentLang === 'id' ? 'Nunggak Pembayaran Sewa / Belum Lunas' : 'Unpaid Rent Balance'} (${unpaid.length})</span>
        </div>
        ${unpaid.map(u => `
          <div class="p-3 rounded-xl border border-red-400 bg-red-50/80 space-y-2">
            <div class="flex justify-between items-start gap-2">
              <div>
                <h4 class="text-sm font-black text-red-950">Kamar ${u.room} • ${u.name}</h4>
                <p class="text-[11px] text-red-700">Masa sewa: ${u.startDate} s/d ${u.endDate}</p>
              </div>
              <span class="px-2 py-0.5 rounded bg-red-600 text-white font-black text-xs whitespace-nowrap">
                Nunggak: Rp ${u.balance.toLocaleString('id-ID')}
              </span>
            </div>
            <div class="flex justify-between items-center text-[11px] text-slate-700 bg-white p-2 rounded border border-red-200">
              <span>Total Sewa: Rp ${u.totalRent.toLocaleString('id-ID')}</span>
              <span class="text-emerald-700 font-semibold">Telah Masuk: Rp ${u.paidAmount.toLocaleString('id-ID')}</span>
              <span class="text-red-600 font-bold">(${u.daysPassed} hari)</span>
            </div>
            <div class="flex flex-wrap justify-end gap-1.5 pt-1">
              <button onclick="closeNotificationModal(); sendWhatsAppPaymentReminder('${u.room}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                <i class="fa-brands fa-whatsapp"></i> <span>Kirim Tagihan WA</span>
              </button>
              <button onclick="closeNotificationModal(); openInstallmentModal('${u.room}')" class="px-3 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                <i class="fa-solid fa-wallet"></i> <span>Catat Pelunasan</span>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 3. SEKSI JADWAL CHECK-IN BOOKING
  if (showBookings && upcomingBookings.length > 0) {
    sectionsHtml += `
      <div class="space-y-2 mb-4">
        <div class="flex items-center gap-1.5 text-xs font-bold text-sky-800 border-b pb-1">
          <i class="fa-solid fa-calendar-check"></i>
          <span>${currentLang === 'id' ? 'Jadwal Check-In Booking (H-7 / Hari Ini / Lewat)' : 'Upcoming Booking Check-Ins'} (${upcomingBookings.length})</span>
        </div>
        ${upcomingBookings.map(b => {
          const label = b.days < 0
            ? `Terlewat ${Math.abs(b.days)} Hari`
            : (b.days === 0 ? 'Check-In HARI INI' : `Check-In H-${b.days}`);
          return `
            <div class="p-3 rounded-xl border border-sky-200 bg-sky-50/50 space-y-2">
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="text-sm font-black text-slate-800">Kamar ${b.room} • ${b.name}</h4>
                  <p class="text-[11px] text-slate-500 font-mono">Tgl Masuk: ${b.startDate} • DP Titipan: Rp ${b.paidAmount.toLocaleString('id-ID')}</p>
                </div>
                <span class="px-2 py-0.5 rounded bg-sky-100 text-sky-900 font-black text-[11px]">${label}</span>
              </div>
              <div class="flex justify-end gap-1.5 pt-1">
                ${!b.roomOccupied ? `
                  <button onclick="closeNotificationModal(); confirmBookingCheckin('${b.room}', '${b.bookingId}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                    <i class="fa-solid fa-right-to-bracket"></i> <span>Check-In Sekarang</span>
                  </button>
                ` : ''}
                <button onclick="closeNotificationModal(); showRoomDetail('${b.room}')" class="px-3 py-1.5 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                  <i class="fa-solid fa-circle-info"></i> <span>Detail</span>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 4. SEKSI MAINTENANCE & CLEANING (H-7)
  if (showMaintenance && maintenance.length > 0) {
    sectionsHtml += `
      <div class="space-y-2">
        <div class="flex items-center gap-1.5 text-xs font-bold text-teal-800 border-b pb-1">
          <i class="fa-solid fa-screwdriver-wrench"></i>
          <span>${currentLang === 'id' ? 'Jadwal Servis AC & Kebersihan (H-7 Jatuh Tempo)' : 'Routine Maintenance & Cleaning Due (H-7)'} (${maintenance.length})</span>
        </div>
        ${maintenance.map(m => `
          <div class="p-3 rounded-xl border border-teal-200 bg-teal-50/40 flex justify-between items-center text-xs">
            <div>
              <strong class="text-slate-800">Kamar ${m.roomNumber} - ${m.taskType}</strong>
              <p class="text-[11px] text-slate-500">Jadwal: ${m.nextDueDate} (${m.daysLeft <= 0 ? (m.daysLeft === 0 ? 'Hari Ini' : `Overdue ${Math.abs(m.daysLeft)} hari`) : `H-${m.daysLeft}`})</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="closeNotificationModal(); switchTab('maintenance')" class="px-2.5 py-1 border border-teal-300 rounded text-teal-800 font-bold hover:bg-teal-100">
                Lihat
              </button>
              <button onclick="markMaintenanceCompleted('${m.id}')" class="px-2.5 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded font-bold shadow-xs">
                Selesai
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  listEl.innerHTML = sectionsHtml;
}

function closeNotificationModal() {
  const modal = document.getElementById("notification-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function scrollToAlert() {
  switchTab('dashboard');
  const el = document.getElementById("expiry-alert-container");
  if (el && !el.classList.contains("hidden")) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    openNotificationModal();
  }
}
