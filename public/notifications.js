// ====================================================================
// NOTIFICATIONS.JS - MANAJEMEN NOTIFIKASI LONCENG & PENGINGAT SISTEM
// 1. Jatuh Tempo Sewa (H-7 / Overdue)
// 2. Tagihan Belum Lunas / DP / Pembayaran Bertahap (Reminder Tiap 7 Hari)
// 3. Pemeliharaan Rutin & Servis AC / Cleaning Kamar (Reminder H-7)
// ====================================================================

function getDaysRemaining(endDateStr) {
  if (!endDateStr) return 999;
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const parts = endDateStr.split("-");
    if (parts.length === 3) {
      const end = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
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

// 1. Kamar yang masa sewanya akan habis (H-7 atau Overdue)
function getExpiringRooms() {
  const expiring = [];
  rooms.forEach(r => {
    if (r.status === "OCCUPIED" && r.tenant) {
      const days = getDaysRemaining(r.tenant.endDate);
      if (days <= 7) {
        expiring.push({
          room: r.number,
          floor: r.floor,
          type: r.type,
          price: r.tenant.pricePerMonth || r.price,
          name: r.tenant.name,
          phone: r.tenant.phone || "",
          days: days,
          endDate: r.tenant.endDate
        });
      }
    }
  });

  expiring.sort((a, b) => a.days - b.days);
  return expiring;
}

// 2. Penghuni aktif dengan sisa tagihan sewa / DP belum lunas
function getUnpaidRentTenants() {
  const unpaid = [];
  rooms.forEach(r => {
    if (r.status === "OCCUPIED" && r.tenant && r.tenant.checkedIn !== false) {
      const balance = Number(r.tenant.balance || 0);
      if (balance > 0) {
        const startStr = r.tenant.checkinDate || r.tenant.startDate;
        let daysPassed = 0;
        if (startStr) {
          const parts = startStr.split("-");
          if (parts.length === 3) {
            const startD = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            const now = new Date();
            daysPassed = Math.floor((now - startD) / (1000 * 60 * 60 * 24));
          }
        }

        unpaid.push({
          room: r.number,
          floor: r.floor,
          type: r.type,
          name: r.tenant.name,
          phone: r.tenant.phone || "",
          totalRent: Number(r.tenant.totalRent || (Number(r.tenant.pricePerMonth) * Number(r.tenant.durationMonths)) || 0),
          paidAmount: Number(r.tenant.paidAmount || 0),
          balance: balance,
          daysPassed: Math.max(0, daysPassed),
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

// Periksa semua jenis notifikasi dan update badge lonceng serta banner
function checkExpirations() {
  const expiring = getExpiringRooms();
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

  // Tampilkan banner peringatan di dashboard jika ada sewa mendesak, belum lunas, atau jadwal booking masuk
  if (container) {
    if (expiring.length > 0 || unpaid.length > 0 || upcomingBookings.length > 0) {
      container.classList.remove("hidden");
      if (listEl) {
        let html = "";
        
        // Item sewa H-7
        expiring.forEach(item => {
          let badge = "";
          if (item.days < 0) {
            badge = `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-[10px]">Overdue ${Math.abs(item.days)} ${currentLang === 'id' ? 'hari' : 'days'}</span>`;
          } else if (item.days === 0) {
            badge = `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-[10px]">${currentLang === 'id' ? 'Hari Ini' : 'Today'}</span>`;
          } else {
            badge = `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">${item.days} ${currentLang === 'id' ? 'hari lagi' : 'days left'}</span>`;
          }

          html += `
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 bg-white rounded-lg border border-amber-200 gap-2 shadow-xs">
              <div class="flex items-center gap-2">
                <span class="font-black text-slate-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${item.room}</span>
                <span class="text-slate-600 font-semibold">• ${item.name}</span>
                ${badge}
                <span class="text-[11px] font-mono text-slate-400 hidden md:inline">(${item.endDate})</span>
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
          `;
        });

        // Item sisa tagihan belum lunas
        unpaid.forEach(u => {
          html += `
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 bg-white rounded-lg border border-rose-200 gap-2 shadow-xs">
              <div class="flex items-center gap-2">
                <span class="font-black text-rose-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${u.room}</span>
                <span class="text-slate-700 font-semibold">• ${u.name}</span>
                <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-black text-[10px]">
                  Sisa Tagihan: Rp ${u.balance.toLocaleString('id-ID')}
                </span>
                <span class="text-[10px] text-slate-400 hidden lg:inline">(${u.daysPassed} hari sejak checkin)</span>
              </div>
              <div class="flex items-center gap-1.5 self-end sm:self-auto">
                <button onclick="sendWhatsAppPaymentReminder('${u.room}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Kirim Tagihan WhatsApp">
                  <i class="fa-brands fa-whatsapp"></i> <span>Tagih WA</span>
                </button>
                <button onclick="openInstallmentModal('${u.room}')" class="px-2.5 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs transition" title="Catat Pelunasan">
                  <i class="fa-solid fa-wallet"></i> <span>Pelunasan</span>
                </button>
              </div>
            </div>
          `;
        });

        // Item booking akan check-in (H-7 / Hari Ini / Terlewat)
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

        listEl.innerHTML = html;
      }
    } else {
      container.classList.add("hidden");
    }
  }
}

// Buka Modal Notifikasi saat tombol lonceng diklik
function handleBellClick() {
  openNotificationModal();
}

function openNotificationModal() {
  const modal = document.getElementById("notification-modal");
  if (!modal) return;

  const expiring = getExpiringRooms();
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
        <p class="text-xs text-slate-500 mt-1">${currentLang === 'id' ? 'Tidak ada sewa jatuh tempo, semua tagihan lunas, dan tidak ada jadwal maintenance mendesak.' : 'No leases due, all balances settled, and no overdue maintenance.'}</p>
      </div>
    `;
  } else {
    let sectionsHtml = "";

    // 0. SEKSI JADWAL CHECK-IN BOOKING
    if (upcomingBookings.length > 0) {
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

    // 1. SEKSI TAGIHAN BELUM LUNAS (DP / CICILAN BERTAHAP)
    if (unpaid.length > 0) {
      sectionsHtml += `
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-1.5 text-xs font-bold text-rose-700 border-b pb-1">
            <i class="fa-solid fa-file-invoice-dollar"></i>
            <span>${currentLang === 'id' ? 'Tagihan Belum Lunas / Pembayaran Bertahap' : 'Pending Rent Balance / Installments'} (${unpaid.length})</span>
          </div>
          ${unpaid.map(u => `
            <div class="p-3 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2">
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="text-sm font-black text-slate-800">Kamar ${u.room} • ${u.name}</h4>
                  <p class="text-[11px] text-slate-500">Masa sewa: ${u.startDate} s/d ${u.endDate}</p>
                </div>
                <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-black text-xs">
                  Sisa: Rp ${u.balance.toLocaleString('id-ID')}
                </span>
              </div>
              <div class="flex justify-between items-center text-[11px] text-slate-600 bg-white p-2 rounded border border-rose-100">
                <span>Total Sewa: Rp ${u.totalRent.toLocaleString('id-ID')}</span>
                <span class="text-emerald-700 font-semibold">Telah Masuk: Rp ${u.paidAmount.toLocaleString('id-ID')}</span>
                <span class="text-slate-400">(${u.daysPassed} hari)</span>
              </div>
              <div class="flex justify-end gap-1.5 pt-1">
                <button onclick="closeNotificationModal(); sendWhatsAppPaymentReminder('${u.room}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                  <i class="fa-brands fa-whatsapp"></i> <span>Kirim Tagihan WA</span>
                </button>
                <button onclick="closeNotificationModal(); openInstallmentModal('${u.room}')" class="px-3 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs">
                  <i class="fa-solid fa-wallet"></i> <span>Catat Pelunasan</span>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // 2. SEKSI JATUH TEMPO SEWA (H-7 / OVERDUE)
    if (expiring.length > 0) {
      sectionsHtml += `
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-1.5 text-xs font-bold text-amber-800 border-b pb-1">
            <i class="fa-solid fa-calendar-xmark"></i>
            <span>${currentLang === 'id' ? 'Sewa Mendekati Jatuh Tempo (H-7 atau Kurang)' : 'Leases Due Soon (within 7 days)'} (${expiring.length})</span>
          </div>
          ${expiring.map(item => {
            let badgeClass = "bg-amber-100 text-amber-900 border-amber-300";
            let statusText = `${item.days} ${currentLang === 'id' ? 'Hari Lagi' : 'Days Left'}`;

            if (item.days < 0) {
              badgeClass = "bg-rose-100 text-rose-800 border-rose-300 font-black";
              statusText = `Overdue ${Math.abs(item.days)} ${currentLang === 'id' ? 'Hari' : 'Days'}`;
            } else if (item.days === 0) {
              badgeClass = "bg-rose-100 text-rose-800 border-rose-300 font-black";
              statusText = currentLang === 'id' ? 'Jatuh Tempo HARI INI' : 'Due TODAY';
            }

            return `
              <div class="p-3 rounded-xl border border-slate-200 bg-white hover:border-teal-300 transition shadow-xs space-y-2">
                <div class="flex justify-between items-start">
                  <div>
                    <h4 class="text-sm font-black text-slate-800">Kamar ${item.room} • ${item.name}</h4>
                    <p class="text-[11px] text-slate-500 font-mono">Jatuh Tempo: ${item.endDate}</p>
                  </div>
                  <span class="px-2 py-0.5 rounded text-[11px] font-bold border ${badgeClass}">
                    ${statusText}
                  </span>
                </div>
                <div class="flex justify-end gap-1.5 pt-1">
                  <button onclick="closeNotificationModal(); openRenewModal('${item.room}')" class="px-2.5 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1">
                    <i class="fa-solid fa-arrows-rotate text-[10px]"></i> <span>${currentLang === 'id' ? 'Perpanjang' : 'Renew'}</span>
                  </button>
                  <button onclick="closeNotificationModal(); sendWhatsAppReminder('${item.room}')" class="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1">
                    <i class="fa-brands fa-whatsapp"></i> <span>Kirim WA</span>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // 3. SEKSI MAINTENANCE & CLEANING (H-7)
    if (maintenance.length > 0) {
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

  modal.classList.remove("hidden");
  modal.style.display = "flex";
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
