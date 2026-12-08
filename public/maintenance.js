// ====================================================================
// MAINTENANCE.JS - MANAJEMEN PEMELIHARAAN & KEBERSIHAN KAMAR (COMFYZONE LOMBOK)
// Servis AC, Deep Cleaning, Pengecekan Rutin & Reminder H-7
// ====================================================================

let maintenances = [];
let currentMaintenanceFilter = "all";

function initMaintenanceData() {
  maintenances = safeGet("comfyzone_master_maintenance", []);
  if (!Array.isArray(maintenances) || maintenances.length === 0) {
    // Inisialisasi jadwal default awal yang wajar untuk ComfyZone Lombok
    maintenances = [
      {
        id: "MNT-101-AC",
        roomNumber: "101",
        taskType: "Servis & Cuci AC",
        category: "ac",
        lastDoneDate: "2026-08-15",
        intervalDays: 90,
        intervalLabel: "3 Bulan",
        nextDueDate: "2026-11-15",
        status: "SCHEDULED",
        cost: 75000,
        technician: "Teknisi AC Wahyu",
        notes: "Cuci filter & cek freon rutin"
      },
      {
        id: "MNT-102-CLEAN",
        roomNumber: "102",
        taskType: "Deep Cleaning Kamar",
        category: "cleaning",
        lastDoneDate: "2026-10-25",
        intervalDays: 14,
        intervalLabel: "2 Minggu",
        nextDueDate: "2026-11-08",
        status: "SCHEDULED",
        cost: 50000,
        technician: "Staf Kebersihan",
        notes: "Sikat kamar mandi & gorden"
      },
      {
        id: "MNT-201-AC",
        roomNumber: "201",
        taskType: "Servis & Cuci AC",
        category: "ac",
        lastDoneDate: "2026-08-10",
        intervalDays: 90,
        intervalLabel: "3 Bulan",
        nextDueDate: "2026-11-10",
        status: "SCHEDULED",
        cost: 75000,
        technician: "Teknisi AC Wahyu",
        notes: "Pengecekan blower luar"
      }
    ];
    safeSet("comfyzone_master_maintenance", maintenances);
  }
}

function getDaysUntil(dateStr) {
  if (!dateStr) return 999;
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const target = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      target.setHours(0, 0, 0, 0);
      return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    }
    const target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  } catch (e) {
    return 999;
  }
}

function calculateNextDueDate(startDateStr, days) {
  const parts = startDateStr.split("-");
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  d.setDate(d.getDate() + parseInt(days));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Cek jadwal maintenance yang mendekati jatuh tempo (H-7 atau overdue)
function getMaintenanceAlerts() {
  const alerts = [];
  maintenances.forEach(item => {
    if (item.status !== "COMPLETED") {
      const days = getDaysUntil(item.nextDueDate);
      if (days <= 7) {
        alerts.push({
          ...item,
          daysLeft: days
        });
      }
    }
  });
  alerts.sort((a, b) => a.daysLeft - b.daysLeft);
  return alerts;
}

function setMaintenanceFilter(filter) {
  currentMaintenanceFilter = filter;
  ["all", "due_soon", "ac", "cleaning", "other"].forEach(f => {
    const btn = document.getElementById(`mnt-filter-btn-${f}`);
    if (btn) {
      if (f === filter) {
        btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-800 text-white shadow-xs";
      } else {
        btn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-200 transition";
      }
    }
  });
  renderMaintenanceTab();
}

function renderMaintenanceTab() {
  const tbody = document.getElementById("maintenance-table-body");
  if (!tbody) return;

  const totalCountEl = document.getElementById("mnt-stat-total");
  const dueSoonCountEl = document.getElementById("mnt-stat-due-soon");
  const doneCountEl = document.getElementById("mnt-stat-done");

  const alerts = getMaintenanceAlerts();
  const doneThisMonth = maintenances.filter(m => {
    if (m.status !== "COMPLETED" && !m.lastDoneDate) return false;
    const curYm = new Date().toISOString().slice(0, 7);
    return (m.lastDoneDate || "").startsWith(curYm);
  }).length;

  if (totalCountEl) totalCountEl.innerText = maintenances.length;
  if (dueSoonCountEl) dueSoonCountEl.innerText = alerts.length;
  if (doneCountEl) doneCountEl.innerText = doneThisMonth;

  let filtered = [...maintenances];

  if (currentMaintenanceFilter === "due_soon") {
    filtered = filtered.filter(m => m.status !== "COMPLETED" && getDaysUntil(m.nextDueDate) <= 7);
  } else if (currentMaintenanceFilter === "ac") {
    filtered = filtered.filter(m => m.category === "ac" || (m.taskType || "").toLowerCase().includes("ac"));
  } else if (currentMaintenanceFilter === "cleaning") {
    filtered = filtered.filter(m => m.category === "cleaning" || (m.taskType || "").toLowerCase().includes("clean"));
  } else if (currentMaintenanceFilter === "other") {
    filtered = filtered.filter(m => m.category !== "ac" && m.category !== "cleaning");
  }

  // Urutkan berdasarkan yang paling mendesak
  filtered.sort((a, b) => {
    const daysA = getDaysUntil(a.nextDueDate);
    const daysB = getDaysUntil(b.nextDueDate);
    return daysA - daysB;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-slate-400">
          <i class="fa-solid fa-broom text-2xl mb-2 text-slate-300 block"></i>
          ${currentLang === 'id' ? 'Tidak ada jadwal maintenance pada filter ini.' : 'No maintenance tasks found for this filter.'}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(item => {
    const days = getDaysUntil(item.nextDueDate);
    let badge = "";
    if (item.status === "COMPLETED") {
      badge = `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px]">${currentLang === 'id' ? 'Selesai' : 'Completed'}</span>`;
    } else if (days < 0) {
      badge = `<span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-black text-[10px] animate-pulse">Overdue ${Math.abs(days)} ${currentLang === 'id' ? 'hari' : 'days'}</span>`;
    } else if (days === 0) {
      badge = `<span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-black text-[10px]">${currentLang === 'id' ? 'Hari Ini!' : 'Today!'}</span>`;
    } else if (days <= 7) {
      badge = `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]"><i class="fa-solid fa-clock text-[9px] mr-0.5"></i> H-${days} (${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'})</span>`;
    } else {
      badge = `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[10px]">${days} ${currentLang === 'id' ? 'hari lagi' : 'days left'}</span>`;
    }

    let catIcon = "fa-screwdriver-wrench";
    if (item.category === "ac") catIcon = "fa-snowflake";
    else if (item.category === "cleaning") catIcon = "fa-broom";

    return `
      <tr class="hover:bg-slate-50 border-b border-slate-100 transition">
        <td class="p-3 font-black text-slate-800 flex items-center gap-1.5">
          <span class="w-7 h-7 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center text-xs font-bold border border-teal-200">
            ${item.roomNumber}
          </span>
          <span>${currentLang === 'id' ? 'Kamar' : 'Room'} ${item.roomNumber}</span>
        </td>
        <td class="p-3">
          <div class="font-bold text-slate-800 flex items-center gap-1.5">
            <i class="fa-solid ${catIcon} text-teal-700 text-xs"></i>
            <span>${item.taskType}</span>
          </div>
          <div class="text-[11px] text-slate-500 mt-0.5">${item.notes || '-'}</div>
        </td>
        <td class="p-3 font-mono text-slate-600">
          <div>${item.lastDoneDate || '-'}</div>
          <div class="text-[10px] text-slate-400">${currentLang === 'id' ? 'Rutin:' : 'Cycle:'} ${item.intervalLabel || `${item.intervalDays} ${currentLang === 'id' ? 'hari' : 'days'}`}</div>
        </td>
        <td class="p-3">
          <div class="font-mono font-bold text-slate-800">${item.nextDueDate}</div>
          <div class="mt-1">${badge}</div>
        </td>
        <td class="p-3 text-slate-700 text-xs">
          <div>${item.technician || '-'}</div>
          <div class="text-[11px] font-mono text-slate-500 font-semibold">Rp ${Number(item.cost || 0).toLocaleString('id-ID')}</div>
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button onclick="markMaintenanceCompleted('${item.id}')" class="px-2.5 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded-md text-xs font-bold transition flex items-center gap-1 shadow-xs" title="${currentLang === 'id' ? 'Tandai Selesai & Jadwalkan Berikutnya' : 'Mark Completed & Schedule Next'}">
              <i class="fa-solid fa-check"></i> <span class="hidden sm:inline">${currentLang === 'id' ? 'Selesai' : 'Done'}</span>
            </button>
            <button onclick="deleteMaintenance('${item.id}')" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md text-xs transition" title="${currentLang === 'id' ? 'Hapus Jadwal' : 'Delete Task'}">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Buka Modal Input Maintenance
function openMaintenanceModal() {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa menambah jadwal!" : "Read-only mode cannot add schedules!");
    return;
  }

  // Populate pilihan kamar 101 - 217
  const selectRoom = document.getElementById("mnt-input-room");
  if (selectRoom) {
    selectRoom.innerHTML = rooms.map(r => `
      <option value="${r.number}">Kamar ${r.number} (${r.type} - Lt. ${r.floor})</option>
    `).join("");
  }

  const todayStr = new Date().toISOString().split("T")[0];
  const lastDoneInput = document.getElementById("mnt-input-last-date");
  if (lastDoneInput) lastDoneInput.value = todayStr;

  calcMaintenanceNextDate();

  const modal = document.getElementById("maintenance-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function closeMaintenanceModal() {
  const modal = document.getElementById("maintenance-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function onMaintenanceCategoryChange() {
  const cat = document.getElementById("mnt-input-category")?.value;
  const taskNameInput = document.getElementById("mnt-input-task-name");
  const intervalSelect = document.getElementById("mnt-input-interval");

  if (cat === "ac") {
    if (taskNameInput) taskNameInput.value = "Servis & Cuci AC";
    if (intervalSelect) intervalSelect.value = "90"; // 3 Bulan
  } else if (cat === "cleaning") {
    if (taskNameInput) taskNameInput.value = "Deep Cleaning Kamar";
    if (intervalSelect) intervalSelect.value = "14"; // 2 Minggu
  } else if (cat === "weekly_clean") {
    if (taskNameInput) taskNameInput.value = "Pembersihan Rutin Mingguan";
    if (intervalSelect) intervalSelect.value = "7"; // 1 Minggu
  } else {
    if (taskNameInput) taskNameInput.value = "Pengecekan Fasilitas / Perbaikan";
    if (intervalSelect) intervalSelect.value = "30"; // 1 Bulan
  }
  calcMaintenanceNextDate();
}

function calcMaintenanceNextDate() {
  const lastDate = document.getElementById("mnt-input-last-date")?.value || new Date().toISOString().split("T")[0];
  const intervalDays = parseInt(document.getElementById("mnt-input-interval")?.value || "30", 10);
  const nextDate = calculateNextDueDate(lastDate, intervalDays);
  
  const previewEl = document.getElementById("mnt-preview-next-date");
  if (previewEl) previewEl.innerText = nextDate;
}

async function handleMaintenanceSubmit(e) {
  e.preventDefault();
  try {
    const roomNumber = document.getElementById("mnt-input-room").value;
    const category = document.getElementById("mnt-input-category").value;
    const taskType = document.getElementById("mnt-input-task-name").value.trim() || "Maintenance Kamar";
    const lastDoneDate = document.getElementById("mnt-input-last-date").value;
    const intervalSelect = document.getElementById("mnt-input-interval");
    const intervalDays = parseInt(intervalSelect.value, 10);
    const intervalLabel = intervalSelect.options[intervalSelect.selectedIndex].text;
    const cost = parseInt(document.getElementById("mnt-input-cost").value, 10) || 0;
    const technician = document.getElementById("mnt-input-tech").value.trim();
    const notes = document.getElementById("mnt-input-notes").value.trim();
    const recordExpense = document.getElementById("mnt-check-record-expense")?.checked;

    const nextDueDate = calculateNextDueDate(lastDoneDate, intervalDays);
    const id = "MNT-" + roomNumber + "-" + Date.now().toString().slice(-6);

    const newItem = {
      id,
      roomNumber,
      category,
      taskType,
      lastDoneDate,
      intervalDays,
      intervalLabel,
      nextDueDate,
      status: "SCHEDULED",
      cost,
      technician: technician || "Petugas Kost",
      notes
    };

    maintenances.unshift(newItem);
    safeSet("comfyzone_master_maintenance", maintenances);

    // Jika dicentang catat ke operasional
    if (recordExpense && cost > 0) {
      const expId = "EXP-" + Date.now();
      const newExp = {
        id: expId,
        date: lastDoneDate,
        category: category === "ac" ? "Maintenance / Servis" : "Kebersihan & Sampah",
        amount: cost,
        note: `[Kamar ${roomNumber}] ${taskType} - ${technician || 'Petugas'}`,
        recordedBy: currentUser ? currentUser.name : "Admin"
      };
      expenses.unshift(newExp);
      safeSet("comfyzone_master_expenses", expenses);
      sendToCloud({
        action: "add_expense",
        expense: newExp
      });
    }

    closeMaintenanceModal();
    renderMaintenanceTab();
    checkExpirations(); // Refresh notif bell

    // Kirim sinkronisasi ke cloud
    sendToCloud({
      action: "save_maintenance",
      maintenance: newItem
    });

    showSyncToast(currentLang === 'id' ? `Jadwal maintenance Kamar ${roomNumber} berhasil disimpan!` : `Maintenance schedule saved!`);
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// Tandai Selesai: update lastDoneDate ke hari ini, dan otomatis buat nextDueDate berikutnya!
async function markMaintenanceCompleted(id) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa mengubah status!" : "Read-only mode cannot change status!");
    return;
  }

  const idx = maintenances.findIndex(m => m.id === id);
  if (idx === -1) return;

  const item = maintenances[idx];
  const todayStr = new Date().toISOString().split("T")[0];

  const ask = confirm(currentLang === 'id' 
    ? `Tandai pekerjaan "${item.taskType}" Kamar ${item.roomNumber} SELESAI hari ini?\n\nJadwal berikutnya akan otomatis diperbarui maju ${item.intervalLabel || `${item.intervalDays} hari`} ke depan.` 
    : `Mark "${item.taskType}" for Room ${item.roomNumber} as COMPLETED today?`);

  if (!ask) return;

  item.lastDoneDate = todayStr;
  item.nextDueDate = calculateNextDueDate(todayStr, item.intervalDays);
  item.status = "SCHEDULED";

  safeSet("comfyzone_master_maintenance", maintenances);
  renderMaintenanceTab();
  checkExpirations();

  sendToCloud({
    action: "complete_maintenance",
    id: item.id,
    lastDoneDate: item.lastDoneDate,
    nextDueDate: item.nextDueDate
  });

  showSyncToast(currentLang === 'id' 
    ? `Pekerjaan selesai! Jadwal berikutnya: ${item.nextDueDate}` 
    : `Completed! Next due date: ${item.nextDueDate}`);
}

function deleteMaintenance(id) {
  if (isReadOnlyUser()) {
    alert(currentLang === 'id' ? "Mode Hanya Lihat tidak bisa menghapus jadwal!" : "Read-only mode cannot delete!");
    return;
  }

  if (confirm(currentLang === 'id' ? "Hapus jadwal maintenance ini?" : "Delete this maintenance schedule?")) {
    maintenances = maintenances.filter(m => m.id !== id);
    safeSet("comfyzone_master_maintenance", maintenances);
    renderMaintenanceTab();
    checkExpirations();
    sendToCloud({ action: "delete_maintenance", id });
  }
}
