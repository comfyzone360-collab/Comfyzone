// ====================================================================
// GAS-TEMPLATE.JS - BLUEPRINT GOOGLE APPS SCRIPT LENGKAP (CODE.GS)
// ComfyZone Kost (Jl. Pesut - Ampenan)
// Sheet: Rooms, History, Expenses, Maintenance, Payments, Users
// ====================================================================

const COMFYZONE_APPS_SCRIPT_CODE = `/**
 * ====================================================================
 * COMFYZONE KOST MANAGEMENT SYSTEM (JL. PESUT - AMPENAN)
 * BACKEND GOOGLE APPS SCRIPT (Code.gs) - VERSI LENGKAP & MUTAKHIR
 * ====================================================================
 */

function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. SHEET ROOMS
  let sRooms = ss.getSheetByName("Rooms");
  if (!sRooms) sRooms = ss.insertSheet("Rooms");
  if (sRooms.getLastRow() === 0) {
    sRooms.appendRow([
      "No Kamar", "Lantai", "Tipe", "Status", "Harga Sewa", 
      "Nama Penghuni", "WhatsApp", "Email", "NIK", 
      "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi Bln", 
      "Total Sewa", "Sudah Dibayar", "Sisa Tagihan", "Status Bayar", 
      "ID Trx", "Catatan"
    ]);
    sRooms.getRange("A1:R1").setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
    sRooms.setFrozenRows(1);

    const default26 = [
      ["101", 1, "Superior+", "VACANT", 0], ["102", 1, "Superior+", "VACANT", 0],
      ["103", 1, "Superior+", "VACANT", 0], ["105", 1, "Superior+", "VACANT", 0],
      ["106", 1, "Superior+", "VACANT", 0], ["107", 1, "Superior+", "VACANT", 0],
      ["108", 1, "Deluxe",    "VACANT", 0], ["109", 1, "Deluxe",    "VACANT", 0],
      ["110", 1, "Superior+", "VACANT", 0], ["111", 1, "Superior+", "VACANT", 0],
      ["112", 1, "Superior+", "VACANT", 0], ["115", 1, "Superior+", "VACANT", 0],
      ["201", 2, "Superior",  "VACANT", 0], ["202", 2, "Superior",  "VACANT", 0],
      ["203", 2, "Superior",  "VACANT", 0], ["205", 2, "Superior",  "VACANT", 0],
      ["206", 2, "Superior",  "VACANT", 0], ["207", 2, "Superior",  "VACANT", 0],
      ["208", 2, "Deluxe",    "VACANT", 0], ["209", 2, "Deluxe",    "VACANT", 0],
      ["210", 2, "Superior+", "VACANT", 0], ["211", 2, "Superior+", "VACANT", 0],
      ["212", 2, "Superior+", "VACANT", 0], ["215", 2, "Superior+", "VACANT", 0],
      ["216", 2, "Superior+", "VACANT", 0], ["217", 2, "Superior+", "VACANT", 0]
    ];
    default26.forEach(r => {
      sRooms.appendRow([r[0], r[1], r[2], r[3], r[4], "", "", "", "", "", "", 1, 0, 0, 0, "LUNAS", "", ""]);
    });
  }

  // 2. SHEET HISTORY
  let sHist = ss.getSheetByName("History");
  if (!sHist) sHist = ss.insertSheet("History");
  if (sHist.getLastRow() === 0) {
    sHist.appendRow([
      "ID Trx", "No Kamar", "Nama Penghuni", "WhatsApp", "Email", "NIK",
      "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi Bln", "Tarif/Bln",
      "Total Sewa", "Sudah Dibayar", "Sisa Tagihan", "Status Bayar",
      "Tgl Checkin", "Tgl Checkout", "Status", "Catatan"
    ]);
    sHist.getRange("A1:R1").setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
    sHist.setFrozenRows(1);
  }

  // 3. SHEET EXPENSES
  let sExp = ss.getSheetByName("Expenses");
  if (!sExp) sExp = ss.insertSheet("Expenses");
  if (sExp.getLastRow() === 0) {
    sExp.appendRow(["ID Biaya", "Tanggal", "Kategori", "Nominal (Rp)", "Keterangan", "Dicatat Oleh"]);
    sExp.getRange("A1:F1").setBackground("#be123c").setFontColor("#ffffff").setFontWeight("bold");
    sExp.setFrozenRows(1);
  }

  // 4. SHEET MAINTENANCE
  let sMnt = ss.getSheetByName("Maintenance");
  if (!sMnt) sMnt = ss.insertSheet("Maintenance");
  if (sMnt.getLastRow() === 0) {
    sMnt.appendRow([
      "ID Maintenance", "No Kamar", "Jenis Pekerjaan", "Kategori",
      "Tgl Terakhir", "Siklus Hari", "Label Siklus", "Tgl Jatuh Tempo",
      "Status", "Biaya (Rp)", "Teknisi / Petugas", "Catatan"
    ]);
    sMnt.getRange("A1:L1").setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
    sMnt.setFrozenRows(1);
  }

  // 5. SHEET PAYMENTS
  let sPay = ss.getSheetByName("Payments");
  if (!sPay) sPay = ss.insertSheet("Payments");
  if (sPay.getLastRow() === 0) {
    sPay.appendRow([
      "ID Pembayaran", "Tanggal", "No Kamar", "Nama Penghuni", 
      "Jenis (DP/Pelunasan/Cicilan/Sewa)", "Nominal (Rp)", "Metode", 
      "Catatan", "Dicatat Oleh"
    ]);
    sPay.getRange("A1:I1").setBackground("#0d9488").setFontColor("#ffffff").setFontWeight("bold");
    sPay.setFrozenRows(1);
  }

  // 6. SHEET USERS
  let sUsers = ss.getSheetByName("Users");
  if (!sUsers) sUsers = ss.insertSheet("Users");
  if (sUsers.getLastRow() === 0) {
    sUsers.appendRow(["Username", "Password", "Nama Lengkap", "Role"]);
    sUsers.getRange("A1:D1").setBackground("#134e4a").setFontColor("#ffffff").setFontWeight("bold");
    sUsers.setFrozenRows(1);
    sUsers.appendRow(["admin", "admin123", "Administrator", "Admin"]);
    sUsers.appendRow(["pengelola", "kost123", "Staf Pengelola", "Pengelola"]);
    sUsers.appendRow(["viewer", "lihat123", "Pemilik Kost", "Viewer (Hanya Lihat)"]);
  }
}

function doGet(e) {
  setupSpreadsheet();
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sRooms = ss.getSheetByName("Rooms");
  const roomsData = sRooms ? sRooms.getDataRange().getValues() : [];
  const rooms = [];
  for (let i = 1; i < roomsData.length; i++) {
    const row = roomsData[i];
    if (!row[0]) continue;
    const roomNum = String(row[0]).trim();
    const floor = Number(row[1]) || (roomNum.startsWith("2") ? 2 : 1);
    const type = String(row[2] || "Superior+");
    const status = String(row[3] || "VACANT").toUpperCase();
    const price = Number(row[4]) || 0;

    let tenant = null;
    if (status === "OCCUPIED" && row[5]) {
      const rate = Number(row[4]) || 0;
      const dur = Number(row[11]) || 1;
      const totalRent = Number(row[12]) || (rate * dur);
      const paid = Number(row[13] !== "" ? row[13] : totalRent);
      const bal = Number(row[14] !== "" ? row[14] : Math.max(0, totalRent - paid));

      tenant = {
        name: String(row[5] || ""),
        phone: String(row[6] || ""),
        email: String(row[7] || ""),
        nik: String(row[8] || ""),
        startDate: formatDate(row[9]),
        endDate: formatDate(row[10]),
        durationMonths: dur,
        pricePerMonth: rate,
        totalRent: totalRent,
        paidAmount: paid,
        balance: bal,
        paymentStatus: String(row[15] || (bal > 0 ? "BELUM LUNAS" : "LUNAS")),
        trxId: String(row[16] || ""),
        notes: String(row[17] || "")
      };
    }

    rooms.push({
      number: roomNum,
      floor: floor,
      type: type,
      price: price,
      status: status,
      tenant: tenant
    });
  }

  const sHist = ss.getSheetByName("History");
  const histData = sHist ? sHist.getDataRange().getValues() : [];
  const history = [];
  for (let i = 1; i < histData.length; i++) {
    const row = histData[i];
    if (!row[0] && !row[1]) continue;
    const rate = Number(row[9]) || 0;
    const dur = Number(row[8]) || 1;
    const total = Number(row[10]) || (rate * dur);
    const paid = Number(row[11] !== "" ? row[11] : total);
    const bal = Number(row[12] !== "" ? row[12] : Math.max(0, total - paid));

    history.push({
      trxId: String(row[0] || ""),
      roomNumber: String(row[1] || ""),
      name: String(row[2] || ""),
      phone: String(row[3] || ""),
      email: String(row[4] || ""),
      nik: String(row[5] || ""),
      startDate: formatDate(row[6]),
      endDate: formatDate(row[7]),
      durationMonths: dur,
      pricePerMonth: rate,
      totalPayment: total,
      paidAmount: paid,
      balance: bal,
      paymentStatus: String(row[13] || (bal > 0 ? "BELUM LUNAS" : "LUNAS")),
      checkinDate: formatDate(row[14]),
      checkoutDate: formatDate(row[15]),
      status: String(row[16] || "AKTIF"),
      notes: String(row[17] || "")
    });
  }

  const sExp = ss.getSheetByName("Expenses");
  const expData = sExp ? sExp.getDataRange().getValues() : [];
  const expenses = [];
  for (let i = 1; i < expData.length; i++) {
    const row = expData[i];
    if (!row[0] && !row[1]) continue;
    expenses.push({
      id: String(row[0] || ""),
      date: formatDate(row[1]),
      category: String(row[2] || "Lainnya"),
      amount: Number(row[3]) || 0,
      note: String(row[4] || ""),
      recordedBy: String(row[5] || "Admin")
    });
  }

  const sMnt = ss.getSheetByName("Maintenance");
  const mntData = sMnt ? sMnt.getDataRange().getValues() : [];
  const maintenance = [];
  for (let i = 1; i < mntData.length; i++) {
    const row = mntData[i];
    if (!row[0]) continue;
    maintenance.push({
      id: String(row[0] || ""),
      roomNumber: String(row[1] || ""),
      taskType: String(row[2] || ""),
      category: String(row[3] || "other"),
      lastDoneDate: formatDate(row[4]),
      intervalDays: Number(row[5]) || 30,
      intervalLabel: String(row[6] || ""),
      nextDueDate: formatDate(row[7]),
      status: String(row[8] || "SCHEDULED"),
      cost: Number(row[9]) || 0,
      technician: String(row[10] || ""),
      notes: String(row[11] || "")
    });
  }

  const sPay = ss.getSheetByName("Payments");
  const payData = sPay ? sPay.getDataRange().getValues() : [];
  const payments = [];
  for (let i = 1; i < payData.length; i++) {
    const row = payData[i];
    if (!row[0]) continue;
    payments.push({
      id: String(row[0] || ""),
      date: formatDate(row[1]),
      roomNumber: String(row[2] || ""),
      tenantName: String(row[3] || ""),
      type: String(row[4] || "Sewa Bulanan"),
      amount: Number(row[5]) || 0,
      method: String(row[6] || "Transfer"),
      notes: String(row[7] || ""),
      recordedBy: String(row[8] || "")
    });
  }

  const sUsers = ss.getSheetByName("Users");
  const usersData = sUsers ? sUsers.getDataRange().getValues() : [];
  const users = [];
  for (let i = 1; i < usersData.length; i++) {
    const row = usersData[i];
    if (!row[0]) continue;
    users.push({
      username: String(row[0]).trim(),
      password: String(row[1]).trim(),
      name: String(row[2] || "User"),
      role: String(row[3] || "Pengelola")
    });
  }

  const output = {
    status: "success",
    timestamp: new Date().toISOString(),
    rooms,
    history,
    expenses,
    maintenance,
    payments,
    users
  };

  return ContentService.createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  setupSpreadsheet();
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;

    // 1. CHECKIN
    if (action === "checkin") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const t = payload.tenant || {};
      const rate = Number(t.pricePerMonth) || 0;
      const dur = Number(t.durationMonths) || 1;
      const totalRent = Number(t.totalRent) || (rate * dur);
      const paid = Number(t.paidAmount !== undefined ? t.paidAmount : (payload.paidAmount || totalRent));
      const bal = Number(t.balance !== undefined ? t.balance : Math.max(0, totalRent - paid));
      const payStatus = String(t.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"));
      const trxId = payload.trxId || t.trxId || ("TRX-" + Date.now());

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 4).setValue("OCCUPIED");
          sRooms.getRange(i + 1, 5).setValue(rate);
          sRooms.getRange(i + 1, 6).setValue(t.name);
          sRooms.getRange(i + 1, 7).setValue(t.phone);
          sRooms.getRange(i + 1, 8).setValue(t.email || "");
          sRooms.getRange(i + 1, 9).setValue(t.nik || "");
          sRooms.getRange(i + 1, 10).setValue(t.startDate);
          sRooms.getRange(i + 1, 11).setValue(t.endDate);
          sRooms.getRange(i + 1, 12).setValue(dur);
          sRooms.getRange(i + 1, 13).setValue(totalRent);
          sRooms.getRange(i + 1, 14).setValue(paid);
          sRooms.getRange(i + 1, 15).setValue(bal);
          sRooms.getRange(i + 1, 16).setValue(payStatus);
          sRooms.getRange(i + 1, 17).setValue(trxId);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      sHist.appendRow([
        trxId, rNum, t.name, t.phone, t.email || "", t.nik || "",
        t.startDate, t.endDate, dur, rate,
        totalRent, paid, bal, payStatus,
        new Date().toISOString().slice(0, 10), "", "AKTIF", "Check-In Baru"
      ]);

      if (paid > 0) {
        const sPay = ss.getSheetByName("Payments");
        sPay.appendRow([
          "PAY-" + Date.now(),
          new Date().toISOString().slice(0, 10),
          rNum, t.name,
          bal > 0 ? "Down Payment (DP)" : "Sewa Penuh",
          paid, "Transfer / Tunai",
          bal > 0 ? "DP Sewa Kamar" : "Pelunasan Penuh Check-In",
          "Admin"
        ]);
      }
    }

    // 2. RENEW (PERPANJANG SEWA)
    else if (action === "renew") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const newEndDate = payload.newEndDate;
      const newDuration = payload.newDuration;
      const renewPayment = Number(payload.renewPayment) || 0;
      const trxId = payload.trxId || ("TRX-RNW-" + Date.now());
      const t = payload.tenant || {};

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 11).setValue(newEndDate);
          sRooms.getRange(i + 1, 12).setValue(newDuration);
          const currentTotal = Number(rData[i][12]) || 0;
          const currentPaid = Number(rData[i][13]) || 0;
          sRooms.getRange(i + 1, 13).setValue(currentTotal + renewPayment);
          sRooms.getRange(i + 1, 14).setValue(currentPaid + renewPayment);
          sRooms.getRange(i + 1, 16).setValue("LUNAS");
          sRooms.getRange(i + 1, 17).setValue(trxId);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      sHist.appendRow([
        trxId, rNum, t.name || "", t.phone || "", t.email || "", t.nik || "",
        t.startDate || "", newEndDate, payload.addMonths || 1, Number(t.pricePerMonth) || 0,
        renewPayment, renewPayment, 0, "LUNAS",
        new Date().toISOString().slice(0, 10), "", "AKTIF", \`Perpanjangan +\${payload.addMonths || 1} Bulan\`
      ]);

      if (renewPayment > 0) {
        const sPay = ss.getSheetByName("Payments");
        sPay.appendRow([
          "PAY-" + Date.now(),
          new Date().toISOString().slice(0, 10),
          rNum, t.name || "",
          "Perpanjangan Sewa",
          renewPayment, "Transfer / Tunai",
          \`Perpanjangan sewa Kamar \${rNum}\`,
          "Admin"
        ]);
      }
    }

    // 3. UPDATE TENANT
    else if (action === "update_tenant") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const t = payload.tenant || {};

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          if (t.name) sRooms.getRange(i + 1, 6).setValue(t.name);
          if (t.phone) sRooms.getRange(i + 1, 7).setValue(t.phone);
          if (t.email !== undefined) sRooms.getRange(i + 1, 8).setValue(t.email);
          if (t.nik !== undefined) sRooms.getRange(i + 1, 9).setValue(t.nik);
          if (t.startDate) sRooms.getRange(i + 1, 10).setValue(t.startDate);
          if (t.endDate) sRooms.getRange(i + 1, 11).setValue(t.endDate);
          if (t.durationMonths) sRooms.getRange(i + 1, 12).setValue(t.durationMonths);
          if (t.pricePerMonth) sRooms.getRange(i + 1, 5).setValue(t.pricePerMonth);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        if (String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF") {
          if (t.name) sHist.getRange(i + 1, 3).setValue(t.name);
          if (t.phone) sHist.getRange(i + 1, 4).setValue(t.phone);
          if (t.email !== undefined) sHist.getRange(i + 1, 5).setValue(t.email);
          if (t.nik !== undefined) sHist.getRange(i + 1, 6).setValue(t.nik);
          if (t.startDate) sHist.getRange(i + 1, 7).setValue(t.startDate);
          if (t.endDate) sHist.getRange(i + 1, 8).setValue(t.endDate);
          if (t.durationMonths) sHist.getRange(i + 1, 9).setValue(t.durationMonths);
          if (t.pricePerMonth) sHist.getRange(i + 1, 10).setValue(t.pricePerMonth);
          break;
        }
      }
    }

    // 4. PAYMENT
    else if (action === "payment") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const p = payload.payment || {};

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 14).setValue(payload.newPaidAmount);
          sRooms.getRange(i + 1, 15).setValue(payload.newBalance);
          sRooms.getRange(i + 1, 16).setValue(payload.paymentStatus);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        if (String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF") {
          sHist.getRange(i + 1, 12).setValue(payload.newPaidAmount);
          sHist.getRange(i + 1, 13).setValue(payload.newBalance);
          sHist.getRange(i + 1, 14).setValue(payload.paymentStatus);
          break;
        }
      }

      const sPay = ss.getSheetByName("Payments");
      sPay.appendRow([
        p.id || ("PAY-" + Date.now()),
        p.date || new Date().toISOString().slice(0, 10),
        rNum,
        p.tenantName || "",
        p.type || "Pelunasan",
        Number(p.amount) || 0,
        p.method || "Transfer / Tunai",
        p.notes || "",
        p.recordedBy || "Admin"
      ]);
    }

    // 5. CHECKOUT
    else if (action === "checkout") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 4).setValue("VACANT");
          sRooms.getRange(i + 1, 6, 1, 13).clearContent();
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      const todayStr = new Date().toISOString().slice(0, 10);
      for (let i = 1; i < hData.length; i++) {
        if (String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF") {
          sHist.getRange(i + 1, 16).setValue(todayStr);
          sHist.getRange(i + 1, 17).setValue("SELESAI");
          break;
        }
      }
    }

    // 6. MAINTENANCE
    else if (action === "save_maintenance") {
      const sMnt = ss.getSheetByName("Maintenance");
      const m = payload.maintenance || {};
      sMnt.appendRow([
        m.id || ("MNT-" + Date.now()),
        m.roomNumber || "",
        m.taskType || "Maintenance",
        m.category || "other",
        m.lastDoneDate || "",
        Number(m.intervalDays) || 30,
        m.intervalLabel || "",
        m.nextDueDate || "",
        m.status || "SCHEDULED",
        Number(m.cost) || 0,
        m.technician || "",
        m.notes || ""
      ]);
    }
    else if (action === "complete_maintenance") {
      const sMnt = ss.getSheetByName("Maintenance");
      const mData = sMnt ? sMnt.getDataRange().getValues() : [];
      for (let i = 1; i < mData.length; i++) {
        if (String(mData[i][0]).trim() === String(payload.id).trim()) {
          sMnt.getRange(i + 1, 5).setValue(payload.lastDoneDate);
          sMnt.getRange(i + 1, 8).setValue(payload.nextDueDate);
          sMnt.getRange(i + 1, 9).setValue("SCHEDULED");
          break;
        }
      }
    }
    else if (action === "delete_maintenance") {
      const sMnt = ss.getSheetByName("Maintenance");
      const mData = sMnt ? sMnt.getDataRange().getValues() : [];
      for (let i = 1; i < mData.length; i++) {
        if (String(mData[i][0]).trim() === String(payload.id).trim()) {
          sMnt.deleteRow(i + 1);
          break;
        }
      }
    }

    // 7. EXPENSES
    else if (action === "add_expense") {
      const sExp = ss.getSheetByName("Expenses");
      const exp = payload.expense || {};
      sExp.appendRow([
        exp.id || ("EXP-" + Date.now()),
        exp.date || new Date().toISOString().slice(0, 10),
        exp.category || "Lainnya",
        Number(exp.amount) || 0,
        exp.note || "-",
        exp.recordedBy || "Admin"
      ]);
    }
    else if (action === "delete_expense") {
      const sExp = ss.getSheetByName("Expenses");
      const eData = sExp ? sExp.getDataRange().getValues() : [];
      for (let i = 1; i < eData.length; i++) {
        if (String(eData[i][0]).trim() === String(payload.id).trim()) {
          sExp.deleteRow(i + 1);
          break;
        }
      }
    }

    // 8. USERS
    else if (action === "add_user") {
      const sUsers = ss.getSheetByName("Users");
      const u = payload.user || {};
      sUsers.appendRow([
        String(u.username).trim(),
        String(u.password).trim(),
        u.name || "User",
        u.role || "Pengelola"
      ]);
    }
    else if (action === "delete_user") {
      const sUsers = ss.getSheetByName("Users");
      const uData = sUsers ? sUsers.getDataRange().getValues() : [];
      for (let i = 1; i < uData.length; i++) {
        if (String(uData[i][0]).trim().toLowerCase() === String(payload.username).trim().toLowerCase()) {
          sUsers.deleteRow(i + 1);
          break;
        }
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      action: action, 
      message: "Operasi berhasil disimpan ke Google Sheets!" 
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: err.message 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function formatDate(val) {
  if (!val) return "";
  if (val instanceof Date) {
    const y = val.getFullYear();
    const m = String(val.getMonth() + 1).padStart(2, "0");
    const d = String(val.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }
  const s = String(val).trim();
  if (/^\\d{4}-\\d{2}-\\d{2}/.test(s)) return s.slice(0, 10);
  return s;
}
`;

function copyAppsScriptTemplate() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(COMFYZONE_APPS_SCRIPT_CODE).then(() => {
      alert(currentLang === 'id' 
        ? "Kode Google Apps Script (Code.gs) berhasil disalin ke clipboard!\n\nSilakan buka spreadsheet Anda > Extensions > Apps Script, paste kode ini, lalu Deploy as Web App." 
        : "Google Apps Script code (Code.gs) copied to clipboard!");
    }).catch(() => fallbackCopy());
  } else {
    fallbackCopy();
  }

  function fallbackCopy() {
    const ta = document.getElementById("apps-script-code-area");
    if (ta) {
      ta.value = COMFYZONE_APPS_SCRIPT_CODE;
      ta.select();
      document.execCommand("copy");
      alert("Kode Apps Script berhasil disalin!");
    } else {
      const dummy = document.createElement("textarea");
      dummy.value = COMFYZONE_APPS_SCRIPT_CODE;
      document.body.appendChild(dummy);
      dummy.select();
      document.execCommand("copy");
      document.body.removeChild(dummy);
      alert("Kode Apps Script berhasil disalin!");
    }
  }
}

window.copyAppsScriptTemplate = copyAppsScriptTemplate;
window.COMFYZONE_APPS_SCRIPT_CODE = COMFYZONE_APPS_SCRIPT_CODE;
