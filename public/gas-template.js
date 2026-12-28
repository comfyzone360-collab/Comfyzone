// ====================================================================
// GAS-TEMPLATE.JS - BLUEPRINT GOOGLE APPS SCRIPT LENGKAP (CODE.GS)
// ComfyZone Lombok (Jl. Pesut - Ampenan)
// Sheet: Rooms, History, Expenses, Maintenance, Payments, Bookings, Users
// ====================================================================

const COMFYZONE_APPS_SCRIPT_CODE = `/**
 * ====================================================================
 * COMFYZONE LOMBOK MANAGEMENT SYSTEM (JL. PESUT - AMPENAN)
 * BACKEND GOOGLE APPS SCRIPT (Code.gs) - VERSI LENGKAP & MUTAKHIR
 * Mendukung: Booking (Akan Terhuni), Revenue Berbasis Kas & Check-In,
 * Pembatalan Booking (Refund/Hangus DP), & Deposit / Jaminan Kamar
 * ====================================================================
 */

function ensureHeaders(sheet, headers, bgColor) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setBackground(bgColor)
      .setFontColor("#ffffff")
      .setFontWeight("bold");
    sheet.setFrozenRows(1);
    return true;
  }
  const existingCols = sheet.getLastColumn();
  if (existingCols < headers.length) {
    for (let c = existingCols; c < headers.length; c++) {
      sheet.getRange(1, c + 1)
        .setValue(headers[c])
        .setBackground(bgColor)
        .setFontColor("#ffffff")
        .setFontWeight("bold");
    }
  }
  return false;
}

function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. SHEET ROOMS (21 Kolom)
  let sRooms = ss.getSheetByName("Rooms");
  if (!sRooms) sRooms = ss.insertSheet("Rooms");
  const roomHeaders = [
    "No Kamar", "Lantai", "Tipe", "Status", "Harga Sewa",
    "Nama Penghuni", "WhatsApp", "Email", "NIK",
    "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi Bln",
    "Total Sewa", "Sudah Dibayar", "Sisa Tagihan", "Status Bayar",
    "ID Trx", "Catatan", "Deposit (Rp)", "Ket Deposit", "Tgl Checkin Aktual"
  ];
  const roomsCreated = ensureHeaders(sRooms, roomHeaders, "#0f766e");
  if (roomsCreated) {
    const default26 = [
      ["101", 1, "Superior+", "VACANT", 0], ["102", 1, "Superior+", "VACANT", 0],
      ["103", 1, "Superior+", "VACANT", 0], ["105", 1, "Superior+", "VACANT", 0],
      ["106", 1, "Superior+", "VACANT", 0], ["107", 1, "Superior+", "VACANT", 0],
      ["108", 1, "Suite",    "VACANT", 0], ["109", 1, "Suite",    "VACANT", 0],
      ["110", 1, "Superior+", "VACANT", 0], ["111", 1, "Superior+", "VACANT", 0],
      ["112", 1, "Superior+", "VACANT", 0], ["115", 1, "Superior+", "VACANT", 0],
      ["201", 2, "Superior",  "VACANT", 0], ["202", 2, "Superior",  "VACANT", 0],
      ["203", 2, "Superior",  "VACANT", 0], ["205", 2, "Superior",  "VACANT", 0],
      ["206", 2, "Superior",  "VACANT", 0], ["207", 2, "Superior",  "VACANT", 0],
      ["208", 2, "Suite",    "VACANT", 0], ["209", 2, "Suite",    "VACANT", 0],
      ["210", 2, "Superior+", "VACANT", 0], ["211", 2, "Superior+", "VACANT", 0],
      ["212", 2, "Superior+", "VACANT", 0], ["215", 2, "Superior+", "VACANT", 0],
      ["216", 2, "Superior+", "VACANT", 0], ["217", 2, "Superior+", "VACANT", 0]
    ];
    default26.forEach(r => {
      sRooms.appendRow([r[0], r[1], r[2], r[3], r[4], "", "", "", "", "", "", 1, 0, 0, 0, "LUNAS", "", "", 0, "", ""]);
    });
  }

  // 2. SHEET HISTORY (22 Kolom)
  let sHist = ss.getSheetByName("History");
  if (!sHist) sHist = ss.insertSheet("History");
  const histHeaders = [
    "ID Trx", "No Kamar", "Nama Penghuni", "WhatsApp", "Email", "NIK",
    "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi Bln", "Tarif/Bln",
    "Total Sewa", "Sudah Dibayar", "Sisa Tagihan", "Status Bayar",
    "Tgl Checkin", "Tgl Checkout", "Status", "Catatan",
    "Deposit (Rp)", "Deposit Kembali", "Deposit Hangus", "Catatan Penyelesaian"
  ];
  ensureHeaders(sHist, histHeaders, "#0f766e");

  // 3. SHEET EXPENSES (6 Kolom)
  let sExp = ss.getSheetByName("Expenses");
  if (!sExp) sExp = ss.insertSheet("Expenses");
  ensureHeaders(sExp, ["ID Biaya", "Tanggal", "Kategori", "Nominal (Rp)", "Keterangan", "Dicatat Oleh"], "#be123c");

  // 4. SHEET MAINTENANCE (12 Kolom)
  let sMnt = ss.getSheetByName("Maintenance");
  if (!sMnt) sMnt = ss.insertSheet("Maintenance");
  ensureHeaders(sMnt, [
    "ID Maintenance", "No Kamar", "Jenis Pekerjaan", "Kategori",
    "Tgl Terakhir", "Siklus Hari", "Label Siklus", "Tgl Jatuh Tempo",
    "Status", "Biaya (Rp)", "Teknisi / Petugas", "Catatan"
  ], "#0f766e");

  // 5. SHEET PAYMENTS (13 Kolom)
  let sPay = ss.getSheetByName("Payments");
  if (!sPay) sPay = ss.insertSheet("Payments");
  ensureHeaders(sPay, [
    "ID Pembayaran", "Tanggal", "No Kamar", "Nama Penghuni",
    "Jenis (DP/Pelunasan/Cicilan/Sewa)", "Nominal (Rp)", "Metode",
    "Catatan", "Dicatat Oleh",
    "ID Trx", "Kategori", "Sudah Checkin", "Tgl Efektif Revenue"
  ], "#0d9488");

  // 6. SHEET BOOKINGS (20 Kolom)
  let sBook = ss.getSheetByName("Bookings");
  if (!sBook) sBook = ss.insertSheet("Bookings");
  ensureHeaders(sBook, [
    "ID Booking", "ID Trx", "No Kamar", "Nama", "WhatsApp", "Email", "NIK",
    "Tgl Mulai", "Jatuh Tempo", "Durasi Bln", "Tarif/Bln", "Total Sewa",
    "DP Dibayar", "Sisa Tagihan", "Deposit (Rp)", "Ket Deposit",
    "Status Bayar", "Status Booking", "Tgl Dibuat", "Catatan"
  ], "#0369a1");

  // 7. SHEET USERS (4 Kolom)
  let sUsers = ss.getSheetByName("Users");
  if (!sUsers) sUsers = ss.insertSheet("Users");
  if (sUsers.getLastRow() === 0) {
    ensureHeaders(sUsers, ["Username", "Password", "Nama Lengkap", "Role"], "#134e4a");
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
    let type = String(row[2] || "Superior+").trim();
    if (type.toLowerCase() === "deluxe") type = "Suite";
    const status = String(row[3] || "VACANT").toUpperCase();
    const price = Number(row[4]) || 0;

    let tenant = null;
    if (status === "OCCUPIED" && row[5]) {
      const rate = Number(row[4]) || 0;
      const dur = Number(row[11]) || 1;
      const totalRent = Number(row[12]) || (rate * dur);
      const paid = Number(row[13] !== "" && row[13] !== undefined ? row[13] : totalRent);
      const bal = Number(row[14] !== "" && row[14] !== undefined ? row[14] : Math.max(0, totalRent - paid));

      const startStr = formatDate(row[9]);
      const actualCheckin = formatDate(row[20]);
      const todaySheetStr = formatDate(new Date());
      const isCheckedIn = Boolean(actualCheckin) || !startStr || startStr <= todaySheetStr;

      tenant = {
        name: String(row[5] || ""),
        phone: String(row[6] || ""),
        email: String(row[7] || ""),
        nik: String(row[8] || ""),
        startDate: startStr,
        endDate: formatDate(row[10]),
        durationMonths: dur,
        pricePerMonth: rate,
        totalRent: totalRent,
        paidAmount: paid,
        balance: bal,
        paymentStatus: String(row[15] || (bal > 0 ? "BELUM LUNAS" : "LUNAS")),
        trxId: String(row[16] || ""),
        notes: String(row[17] || ""),
        depositAmount: Number(row[18]) || 0,
        depositNote: String(row[19] || ""),
        checkinDate: actualCheckin || (isCheckedIn ? startStr : ""),
        checkedIn: isCheckedIn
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

  const sBook = ss.getSheetByName("Bookings");
  const bookData = sBook ? sBook.getDataRange().getValues() : [];
  const bookings = [];
  for (let i = 1; i < bookData.length; i++) {
    const row = bookData[i];
    if (!row[0] && !row[2]) continue;
    const bStatus = String(row[17] || "BOOKED").toUpperCase();
    if (bStatus !== "BOOKED") continue;
    const rate = Number(row[10]) || 0;
    const dur = Number(row[9]) || 1;
    const totalRent = Number(row[11]) || (rate * dur);
    const paid = Number(row[12] !== "" && row[12] !== undefined ? row[12] : 0);
    const bal = Number(row[13] !== "" && row[13] !== undefined ? row[13] : Math.max(0, totalRent - paid));

    bookings.push({
      id: String(row[0] || ""),
      trxId: String(row[1] || ""),
      roomNumber: String(row[2] || "").trim(),
      name: String(row[3] || ""),
      phone: String(row[4] || ""),
      email: String(row[5] || ""),
      nik: String(row[6] || ""),
      startDate: formatDate(row[7]),
      endDate: formatDate(row[8]),
      durationMonths: dur,
      pricePerMonth: rate,
      totalRent: totalRent,
      paidAmount: paid,
      balance: bal,
      depositAmount: Number(row[14]) || 0,
      depositNote: String(row[15] || ""),
      paymentStatus: String(row[16] || (bal > 0 ? "BELUM LUNAS" : "LUNAS")),
      bookingStatus: bStatus,
      checkedIn: false,
      createdAt: formatDate(row[18]),
      notes: String(row[19] || "")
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
    const paid = Number(row[11] !== "" && row[11] !== undefined ? row[11] : total);
    const bal = Number(row[12] !== "" && row[12] !== undefined ? row[12] : Math.max(0, total - paid));
    const st = String(row[16] || "AKTIF");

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
      status: st,
      checkedIn: st.toUpperCase() !== "BOOKING" && st.toUpperCase() !== "DIBATALKAN",
      notes: String(row[17] || ""),
      depositAmount: Number(row[18]) || 0,
      depositRefunded: Number(row[19]) || 0,
      depositForfeited: Number(row[20]) || 0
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
    const rawCheckedIn = row[11];
    const isCanceled = String(rawCheckedIn || "").toUpperCase() === "CANCELED";
    let parsedCheckedIn = undefined;
    if (isCanceled) {
      parsedCheckedIn = false;
    } else if (rawCheckedIn !== "" && rawCheckedIn !== undefined && rawCheckedIn !== null) {
      parsedCheckedIn = (rawCheckedIn === true || String(rawCheckedIn).toLowerCase() === "true");
    }

    payments.push({
      id: String(row[0] || ""),
      date: formatDate(row[1]),
      roomNumber: String(row[2] || ""),
      tenantName: String(row[3] || ""),
      type: String(row[4] || "Sewa Bulanan"),
      amount: Number(row[5]) || 0,
      method: String(row[6] || "Transfer"),
      notes: String(row[7] || ""),
      recordedBy: String(row[8] || ""),
      trxId: String(row[9] || ""),
      category: String(row[10] || ""),
      checkedIn: parsedCheckedIn,
      canceled: isCanceled,
      effectiveDate: row[12] ? formatDate(row[12]) : formatDate(row[1])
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
    bookings,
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
    const todayStr = formatDate(new Date());

    // 1. CHECKIN LANGSUNG
    if (action === "checkin") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const t = payload.tenant || {};
      const rate = Number(t.pricePerMonth) || 0;
      const dur = Number(t.durationMonths) || 1;
      const totalRent = Number(t.totalRent) || (rate * dur);
      const paid = Number(t.paidAmount !== undefined ? t.paidAmount : (payload.paidAmount !== undefined ? payload.paidAmount : totalRent));
      const bal = Number(t.balance !== undefined ? t.balance : Math.max(0, totalRent - paid));
      const payStatus = String(t.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"));
      const trxId = payload.trxId || t.trxId || ("TRX-" + Date.now());
      const depositAmt = Number(t.depositAmount !== undefined ? t.depositAmount : (payload.depositAmount || 0)) || 0;
      const depositNote = String(t.depositNote || payload.depositNote || "");
      const checkinDate = formatDate(t.checkinDate || todayStr);

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 4).setValue("OCCUPIED");
          sRooms.getRange(i + 1, 5).setValue(rate);
          sRooms.getRange(i + 1, 6).setValue(t.name);
          sRooms.getRange(i + 1, 7).setValue(sanitizeSheetText(t.phone));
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
          sRooms.getRange(i + 1, 18).setValue(t.notes || "");
          sRooms.getRange(i + 1, 19).setValue(depositAmt);
          sRooms.getRange(i + 1, 20).setValue(depositNote);
          sRooms.getRange(i + 1, 21).setValue(checkinDate);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      sHist.appendRow([
        trxId, rNum, t.name, sanitizeSheetText(t.phone), t.email || "", t.nik || "",
        t.startDate, t.endDate, dur, rate,
        totalRent, paid, bal, payStatus,
        checkinDate, "", "AKTIF", "Check-In Baru" + (depositAmt > 0 ? (" + Deposit Rp " + depositAmt) : ""),
        depositAmt, 0, 0, ""
      ]);

      const sPay = ss.getSheetByName("Payments");
      if (paid > 0) {
        sPay.appendRow([
          "PAY-" + Date.now(),
          checkinDate,
          rNum, t.name,
          bal > 0 ? "Down Payment (DP)" : "Sewa Penuh",
          paid, "Transfer / Tunai",
          bal > 0 ? "DP Sewa Kamar" : "Pelunasan Penuh Check-In",
          "Admin",
          trxId, "rent", true, checkinDate
        ]);
      }
      if (depositAmt > 0) {
        sPay.appendRow([
          "PAY-DEP-" + (Date.now() + 1),
          checkinDate,
          rNum, t.name,
          "Deposit / Jaminan",
          depositAmt, "Transfer / Tunai",
          depositNote || ("Uang Deposit / Jaminan Kamar " + rNum),
          "Admin",
          trxId, "deposit", true, checkinDate
        ]);
      }
    }

    // 1B. TAMBAH BOOKING (AKAN TERHUNI)
    else if (action === "add_booking") {
      const b = payload.booking || {};
      const rNum = String(payload.roomNumber || b.roomNumber || "").trim();
      const bookingId = b.id || ("BKG-" + Date.now());
      const trxId = payload.trxId || b.trxId || ("TRX-" + Date.now());
      const rate = Number(b.pricePerMonth) || 0;
      const dur = Number(b.durationMonths) || 1;
      const totalRent = Number(b.totalRent) || (rate * dur);
      const paid = Number(b.paidAmount || 0);
      const bal = Number(b.balance !== undefined ? b.balance : Math.max(0, totalRent - paid));
      const dep = Number(b.depositAmount || 0);
      const depNote = String(b.depositNote || "");
      const payStatus = String(b.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"));
      const createdAt = formatDate(b.createdAt || todayStr);

      const sBook = ss.getSheetByName("Bookings");
      sBook.appendRow([
        bookingId, trxId, rNum, b.name || "", sanitizeSheetText(b.phone || ""), b.email || "", b.nik || "",
        b.startDate || "", b.endDate || "", dur, rate, totalRent,
        paid, bal, dep, depNote,
        payStatus, "BOOKED", createdAt, b.notes || ""
      ]);

      const sHist = ss.getSheetByName("History");
      sHist.appendRow([
        trxId, rNum, b.name || "", sanitizeSheetText(b.phone || ""), b.email || "", b.nik || "",
        b.startDate || "", b.endDate || "", dur, rate,
        totalRent, paid, bal, payStatus,
        "", "", "BOOKING", b.notes || ("Booking Masuk " + (b.startDate || "")),
        dep, 0, 0, ""
      ]);

      const sPay = ss.getSheetByName("Payments");
      if (paid > 0) {
        sPay.appendRow([
          "PAY-" + Date.now(),
          createdAt,
          rNum, b.name || "",
          bal === 0 ? "DP Booking (Penuh)" : "DP Booking",
          paid, "Transfer / Tunai",
          "Titipan DP Booking Kamar " + rNum + " (Check-in " + (b.startDate || "") + ")",
          "Admin",
          trxId, "rent", false, createdAt
        ]);
      }
      if (dep > 0) {
        sPay.appendRow([
          "PAY-DEP-" + (Date.now() + 1),
          createdAt,
          rNum, b.name || "",
          "Deposit / Jaminan",
          dep, "Transfer / Tunai",
          depNote || ("Titipan Deposit Booking Kamar " + rNum),
          "Admin",
          trxId, "deposit", false, createdAt
        ]);
      }
    }

    // 1C. KONFIRMASI CHECK-IN DARI BOOKING
    else if (action === "confirm_booking_checkin") {
      const rNum = String(payload.roomNumber).trim();
      const bookingId = String(payload.bookingId || "").trim();
      const trxId = String(payload.trxId || "").trim();
      const checkinDate = formatDate(payload.checkinDate || todayStr);
      const t = payload.tenant || {};

      // Tandai row di Bookings sebagai CHECKED_IN
      const sBook = ss.getSheetByName("Bookings");
      const bData = sBook ? sBook.getDataRange().getValues() : [];
      for (let i = 1; i < bData.length; i++) {
        const matchId = bookingId && String(bData[i][0]).trim() === bookingId;
        const matchTrx = trxId && String(bData[i][1]).trim() === trxId;
        if (matchId || matchTrx) {
          sBook.getRange(i + 1, 18).setValue("CHECKED_IN");
          break;
        }
      }

      // Isi Rooms dengan data penghuni aktif
      const sRooms = ss.getSheetByName("Rooms");
      const rData = sRooms.getDataRange().getValues();
      const rate = Number(t.pricePerMonth) || 0;
      const dur = Number(t.durationMonths) || 1;
      const totalRent = Number(t.totalRent) || (rate * dur);
      const paid = Number(t.paidAmount || 0);
      const bal = Number(t.balance !== undefined ? t.balance : Math.max(0, totalRent - paid));
      const payStatus = String(t.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"));
      const dep = Number(t.depositAmount || 0);
      const depNote = String(t.depositNote || "");

      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 4).setValue("OCCUPIED");
          if (rate) sRooms.getRange(i + 1, 5).setValue(rate);
          sRooms.getRange(i + 1, 6).setValue(t.name || "");
          sRooms.getRange(i + 1, 7).setValue(sanitizeSheetText(t.phone || ""));
          sRooms.getRange(i + 1, 8).setValue(t.email || "");
          sRooms.getRange(i + 1, 9).setValue(t.nik || "");
          sRooms.getRange(i + 1, 10).setValue(t.startDate || checkinDate);
          sRooms.getRange(i + 1, 11).setValue(t.endDate || "");
          sRooms.getRange(i + 1, 12).setValue(dur);
          sRooms.getRange(i + 1, 13).setValue(totalRent);
          sRooms.getRange(i + 1, 14).setValue(paid);
          sRooms.getRange(i + 1, 15).setValue(bal);
          sRooms.getRange(i + 1, 16).setValue(payStatus);
          sRooms.getRange(i + 1, 17).setValue(trxId || t.trxId || "");
          sRooms.getRange(i + 1, 18).setValue(t.notes || "");
          sRooms.getRange(i + 1, 19).setValue(dep);
          sRooms.getRange(i + 1, 20).setValue(depNote);
          sRooms.getRange(i + 1, 21).setValue(checkinDate);
          break;
        }
      }

      // Ubah status History BOOKING -> AKTIF
      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        const matchTrx = trxId && String(hData[i][0]).trim() === trxId;
        const matchGuest = String(hData[i][1]).trim() === rNum && String(hData[i][2]).trim() === String(t.name || "").trim() && String(hData[i][16]).toUpperCase() === "BOOKING";
        if (matchTrx || matchGuest) {
          sHist.getRange(i + 1, 15).setValue(checkinDate);
          sHist.getRange(i + 1, 17).setValue("AKTIF");
          break;
        }
      }

      // Aktifkan pembayaran DP agar resmi masuk Revenue sejak tanggal check-in
      const sPay = ss.getSheetByName("Payments");
      const pData = sPay ? sPay.getDataRange().getValues() : [];
      for (let i = 1; i < pData.length; i++) {
        const pTrx = String(pData[i][9] || "").trim();
        const pRoom = String(pData[i][2] || "").trim();
        const pName = String(pData[i][3] || "").trim();
        const pCat = String(pData[i][10] || "").toLowerCase();
        const pChecked = pData[i][11];
        const isPendingFlag = (pChecked === false || String(pChecked).toLowerCase() === "false");
        const match = (trxId && pTrx === trxId) || (pRoom === rNum && pName === String(t.name || "").trim() && isPendingFlag);
        if (match && String(pChecked).toUpperCase() !== "CANCELED") {
          sPay.getRange(i + 1, 12).setValue(true);
          if (pCat !== "deposit") {
            sPay.getRange(i + 1, 13).setValue(checkinDate);
          }
        }
      }
    }

    // 1D. BATALKAN BOOKING / SEWA DP (REFUND / HANGUS DP)
    else if (action === "cancel_booking") {
      const rNum = String(payload.roomNumber).trim();
      const bookingId = String(payload.bookingId || "").trim();
      const isTenantCancel = Boolean(payload.isTenantCancel || !bookingId);
      const trxId = String(payload.trxId || "").trim();
      const tenantName = String(payload.tenantName || "").trim();
      const cancelDate = formatDate(payload.cancelDate || todayStr);
      const dpRefunded = Number(payload.dpRefunded) || 0;
      const dpForfeited = Number(payload.dpForfeited) || 0;
      const depositRefunded = Number(payload.depositRefunded) || 0;
      const reason = String(payload.reason || "Batal Booking");
      const cancelSummary = (isTenantCancel ? "Sewa" : "Booking") + " Dibatalkan (" + reason + ") • DP Kembali: Rp " + dpRefunded + ", Hangus: Rp " + dpForfeited;

      if (bookingId) {
        const sBook = ss.getSheetByName("Bookings");
        const bData = sBook ? sBook.getDataRange().getValues() : [];
        for (let i = 1; i < bData.length; i++) {
          const matchId = bookingId && String(bData[i][0]).trim() === bookingId;
          const matchTrx = trxId && String(bData[i][1]).trim() === trxId;
          if (matchId || matchTrx) {
            sBook.getRange(i + 1, 18).setValue("CANCELED");
            sBook.getRange(i + 1, 20).setValue(cancelSummary);
            break;
          }
        }
      }

      if (isTenantCancel) {
        const sRooms = ss.getSheetByName("Rooms");
        const rData = sRooms ? sRooms.getDataRange().getValues() : [];
        for (let i = 1; i < rData.length; i++) {
          if (String(rData[i][0]).trim() === rNum && String(rData[i][3]).toUpperCase() === "OCCUPIED") {
            const rTrx = String(rData[i][16] || "").trim();
            const rName = String(rData[i][5] || "").trim();
            if ((trxId && rTrx === trxId) || (!tenantName || rName === tenantName)) {
              sRooms.getRange(i + 1, 4).setValue("VACANT");
              sRooms.getRange(i + 1, 6, 1, 16).clearContent();
            }
            break;
          }
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        const hStatus = String(hData[i][16]).toUpperCase();
        const matchTrx = trxId && String(hData[i][0]).trim() === trxId;
        const matchGuest = String(hData[i][1]).trim() === rNum && String(hData[i][2]).trim() === tenantName && (hStatus === "BOOKING" || (isTenantCancel && hStatus === "AKTIF"));
        if (matchTrx || matchGuest) {
          sHist.getRange(i + 1, 11).setValue(dpForfeited);
          sHist.getRange(i + 1, 12).setValue(dpForfeited);
          sHist.getRange(i + 1, 13).setValue(0);
          sHist.getRange(i + 1, 16).setValue(cancelDate);
          sHist.getRange(i + 1, 17).setValue("DIBATALKAN");
          sHist.getRange(i + 1, 18).setValue(cancelSummary);
          sHist.getRange(i + 1, 20).setValue(depositRefunded);
          sHist.getRange(i + 1, 22).setValue(cancelSummary);
          break;
        }
      }

      const sPay = ss.getSheetByName("Payments");
      const pData = sPay ? sPay.getDataRange().getValues() : [];
      let existingForfeitRow = -1;
      let existingRefundRow = -1;
      let existingDepRefundRow = -1;
      for (let i = 1; i < pData.length; i++) {
        const pTrx = String(pData[i][9] || "").trim();
        const pRoom = String(pData[i][2] || "").trim();
        const pName = String(pData[i][3] || "").trim();
        const pCat = String(pData[i][10] || "").toLowerCase();
        const pDate = formatDate(pData[i][12] || pData[i][1]);
        const pAmt = Number(pData[i][5]) || 0;
        const matchSameTrx = trxId && pTrx === trxId;

        if (pCat === "forfeited_dp") {
          if (matchSameTrx || (pRoom === rNum && pName === tenantName && pDate === cancelDate && pAmt === dpForfeited)) {
            existingForfeitRow = i + 1;
          }
          continue;
        }
        if (pCat === "dp_refund") {
          if (matchSameTrx || (pRoom === rNum && pName === tenantName && pDate === cancelDate && pAmt === dpRefunded)) {
            existingRefundRow = i + 1;
          }
          continue;
        }
        if (pCat === "deposit_refund") {
          if (matchSameTrx || (pRoom === rNum && pName === tenantName && pDate === cancelDate && pAmt === depositRefunded)) {
            existingDepRefundRow = i + 1;
          }
          continue;
        }

        const pChecked = pData[i][11];
        const isPendingFlag = (pChecked === false || String(pChecked).toLowerCase() === "false");
        // Jika ada trxId, batalkan HANYA transaksi trxId tsb agar pembayaran perpanjangan lama tidak ikut terhapus!
        const shouldCancel = trxId
          ? matchSameTrx
          : (pRoom === rNum && pName === tenantName && (isPendingFlag || isTenantCancel));
        if (shouldCancel) {
          sPay.getRange(i + 1, 12).setValue("CANCELED");
        }
      }

      if (dpForfeited > 0) {
        if (existingForfeitRow !== -1) {
          sPay.getRange(existingForfeitRow, 6).setValue(dpForfeited);
          sPay.getRange(existingForfeitRow, 8).setValue(cancelSummary);
          sPay.getRange(existingForfeitRow, 12).setValue(true);
          sPay.getRange(existingForfeitRow, 13).setValue(cancelDate);
        } else {
          sPay.appendRow([
            "PAY-FRF-" + Date.now(),
            cancelDate,
            rNum, tenantName,
            "DP Hangus (Batal Booking)",
            dpForfeited, "Transfer / Tunai",
            cancelSummary,
            "Admin",
            trxId, "forfeited_dp", true, cancelDate
          ]);
        }
      } else if (existingForfeitRow !== -1) {
        sPay.deleteRow(existingForfeitRow);
      }

      if (dpRefunded > 0) {
        if (existingRefundRow !== -1) {
          sPay.getRange(existingRefundRow, 6).setValue(dpRefunded);
          sPay.getRange(existingRefundRow, 8).setValue("Refund DP pembatalan booking Kamar " + rNum);
        } else {
          sPay.appendRow([
            "PAY-RFD-" + (Date.now() + 1),
            cancelDate,
            rNum, tenantName,
            "Pengembalian DP",
            dpRefunded, "Transfer / Tunai",
            "Refund DP pembatalan booking Kamar " + rNum,
            "Admin",
            trxId, "dp_refund", false, cancelDate
          ]);
        }
      }
      if (depositRefunded > 0) {
        if (existingDepRefundRow !== -1) {
          sPay.getRange(existingDepRefundRow, 6).setValue(depositRefunded);
        } else {
          sPay.appendRow([
            "PAY-DRF-" + (Date.now() + 2),
            cancelDate,
            rNum, tenantName,
            "Pengembalian Deposit",
            depositRefunded, "Transfer / Tunai",
            "Pengembalian deposit pembatalan booking Kamar " + rNum,
            "Admin",
            trxId, "deposit_refund", false, cancelDate
          ]);
        }
      }
    }

    // 1E. UPDATE BOOKING
    else if (action === "update_booking") {
      const rNum = String(payload.roomNumber).trim();
      const bookingId = String(payload.bookingId || "").trim();
      const b = payload.booking || {};
      const trxId = String(b.trxId || "").trim();

      const sBook = ss.getSheetByName("Bookings");
      const bData = sBook ? sBook.getDataRange().getValues() : [];
      for (let i = 1; i < bData.length; i++) {
        if ((bookingId && String(bData[i][0]).trim() === bookingId) || (trxId && String(bData[i][1]).trim() === trxId)) {
          if (b.name) sBook.getRange(i + 1, 4).setValue(b.name);
          if (b.phone !== undefined) sBook.getRange(i + 1, 5).setValue(sanitizeSheetText(b.phone));
          if (b.email !== undefined) sBook.getRange(i + 1, 6).setValue(b.email);
          if (b.nik !== undefined) sBook.getRange(i + 1, 7).setValue(b.nik);
          if (b.startDate) sBook.getRange(i + 1, 8).setValue(b.startDate);
          if (b.endDate) sBook.getRange(i + 1, 9).setValue(b.endDate);
          if (b.durationMonths) sBook.getRange(i + 1, 10).setValue(b.durationMonths);
          if (b.pricePerMonth !== undefined) sBook.getRange(i + 1, 11).setValue(b.pricePerMonth);
          if (b.totalRent !== undefined) sBook.getRange(i + 1, 12).setValue(b.totalRent);
          if (b.balance !== undefined) sBook.getRange(i + 1, 14).setValue(b.balance);
          if (b.depositAmount !== undefined) sBook.getRange(i + 1, 15).setValue(b.depositAmount);
          if (b.paymentStatus) sBook.getRange(i + 1, 17).setValue(b.paymentStatus);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        if ((trxId && String(hData[i][0]).trim() === trxId) || (String(hData[i][1]).trim() === rNum && String(hData[i][16]).toUpperCase() === "BOOKING")) {
          if (b.name) sHist.getRange(i + 1, 3).setValue(b.name);
          if (b.phone !== undefined) sHist.getRange(i + 1, 4).setValue(sanitizeSheetText(b.phone));
          if (b.email !== undefined) sHist.getRange(i + 1, 5).setValue(b.email);
          if (b.nik !== undefined) sHist.getRange(i + 1, 6).setValue(b.nik);
          if (b.startDate) sHist.getRange(i + 1, 7).setValue(b.startDate);
          if (b.endDate) sHist.getRange(i + 1, 8).setValue(b.endDate);
          if (b.durationMonths) sHist.getRange(i + 1, 9).setValue(b.durationMonths);
          if (b.pricePerMonth !== undefined) sHist.getRange(i + 1, 10).setValue(b.pricePerMonth);
          if (b.totalRent !== undefined) sHist.getRange(i + 1, 11).setValue(b.totalRent);
          if (b.balance !== undefined) sHist.getRange(i + 1, 13).setValue(b.balance);
          if (b.paymentStatus) sHist.getRange(i + 1, 14).setValue(b.paymentStatus);
          if (b.depositAmount !== undefined) sHist.getRange(i + 1, 19).setValue(b.depositAmount);
          break;
        }
      }
    }

    // 1F. PEMBAYARAN BOOKING (BELUM CHECK-IN)
    else if (action === "booking_payment") {
      const rNum = String(payload.roomNumber).trim();
      const bookingId = String(payload.bookingId || "").trim();
      const p = payload.payment || {};
      const trxId = String(p.trxId || "").trim();

      const sBook = ss.getSheetByName("Bookings");
      const bData = sBook ? sBook.getDataRange().getValues() : [];
      for (let i = 1; i < bData.length; i++) {
        if ((bookingId && String(bData[i][0]).trim() === bookingId) || (trxId && String(bData[i][1]).trim() === trxId)) {
          sBook.getRange(i + 1, 13).setValue(payload.newPaidAmount);
          sBook.getRange(i + 1, 14).setValue(payload.newBalance);
          sBook.getRange(i + 1, 17).setValue(payload.paymentStatus);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        if ((trxId && String(hData[i][0]).trim() === trxId) || (String(hData[i][1]).trim() === rNum && String(hData[i][16]).toUpperCase() === "BOOKING")) {
          sHist.getRange(i + 1, 12).setValue(payload.newPaidAmount);
          sHist.getRange(i + 1, 13).setValue(payload.newBalance);
          sHist.getRange(i + 1, 14).setValue(payload.paymentStatus);
          break;
        }
      }

      const sPay = ss.getSheetByName("Payments");
      sPay.appendRow([
        p.id || ("PAY-" + Date.now()),
        p.date || todayStr,
        rNum,
        p.tenantName || "",
        p.type || "Cicilan Booking",
        Number(p.amount) || 0,
        p.method || "Transfer / Tunai",
        p.notes || "",
        p.recordedBy || "Admin",
        trxId,
        p.category || "rent",
        false,
        p.date || todayStr
      ]);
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
        trxId, rNum, t.name || "", sanitizeSheetText(t.phone || ""), t.email || "", t.nik || "",
        t.startDate || "", newEndDate, payload.addMonths || 1, Number(t.pricePerMonth) || 0,
        renewPayment, renewPayment, 0, "LUNAS",
        todayStr, "", "AKTIF", \`Perpanjangan +\${payload.addMonths || 1} Bulan\`,
        0, 0, 0, ""
      ]);

      if (renewPayment > 0) {
        const sPay = ss.getSheetByName("Payments");
        sPay.appendRow([
          "PAY-" + Date.now(),
          todayStr,
          rNum, t.name || "",
          "Perpanjangan Sewa",
          renewPayment, "Transfer / Tunai",
          \`Perpanjangan sewa Kamar \${rNum}\`,
          "Admin",
          trxId, "extension", true, todayStr
        ]);
      }
    }

    // 3. UPDATE TENANT
    else if (action === "update_tenant") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const t = payload.tenant || {};
      const trxId = String(t.trxId || "").trim();

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          if (t.name) sRooms.getRange(i + 1, 6).setValue(t.name);
          if (t.phone) sRooms.getRange(i + 1, 7).setValue(sanitizeSheetText(t.phone));
          if (t.email !== undefined) sRooms.getRange(i + 1, 8).setValue(t.email);
          if (t.nik !== undefined) sRooms.getRange(i + 1, 9).setValue(t.nik);
          if (t.startDate) sRooms.getRange(i + 1, 10).setValue(t.startDate);
          if (t.endDate) sRooms.getRange(i + 1, 11).setValue(t.endDate);
          if (t.durationMonths) sRooms.getRange(i + 1, 12).setValue(t.durationMonths);
          if (t.pricePerMonth !== undefined) sRooms.getRange(i + 1, 5).setValue(t.pricePerMonth);
          if (t.totalPayment !== undefined) sRooms.getRange(i + 1, 13).setValue(t.totalPayment);
          if (t.balance !== undefined) sRooms.getRange(i + 1, 15).setValue(t.balance);
          if (t.paymentStatus) sRooms.getRange(i + 1, 16).setValue(t.paymentStatus);
          if (t.depositAmount !== undefined) sRooms.getRange(i + 1, 19).setValue(t.depositAmount);
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        const matchTrx = trxId && String(hData[i][0]).trim() === trxId;
        const matchRoom = String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF";
        if (matchTrx || matchRoom) {
          if (t.name) sHist.getRange(i + 1, 3).setValue(t.name);
          if (t.phone) sHist.getRange(i + 1, 4).setValue(sanitizeSheetText(t.phone));
          if (t.email !== undefined) sHist.getRange(i + 1, 5).setValue(t.email);
          if (t.nik !== undefined) sHist.getRange(i + 1, 6).setValue(t.nik);
          if (t.startDate) sHist.getRange(i + 1, 7).setValue(t.startDate);
          if (t.endDate) sHist.getRange(i + 1, 8).setValue(t.endDate);
          if (t.durationMonths) sHist.getRange(i + 1, 9).setValue(t.durationMonths);
          if (t.pricePerMonth !== undefined) sHist.getRange(i + 1, 10).setValue(t.pricePerMonth);
          if (t.totalPayment !== undefined) sHist.getRange(i + 1, 11).setValue(t.totalPayment);
          if (t.balance !== undefined) sHist.getRange(i + 1, 13).setValue(t.balance);
          if (t.paymentStatus) sHist.getRange(i + 1, 14).setValue(t.paymentStatus);
          if (t.depositAmount !== undefined) sHist.getRange(i + 1, 19).setValue(t.depositAmount);
          break;
        }
      }
    }

    // 4. PAYMENT (PELUNASAN / CICILAN PENGHUNI AKTIF)
    else if (action === "payment") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const p = payload.payment || {};
      const trxId = String(p.trxId || "").trim();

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
        const matchTrx = trxId && String(hData[i][0]).trim() === trxId;
        const matchRoom = String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF";
        if (matchTrx || matchRoom) {
          sHist.getRange(i + 1, 12).setValue(payload.newPaidAmount);
          sHist.getRange(i + 1, 13).setValue(payload.newBalance);
          sHist.getRange(i + 1, 14).setValue(payload.paymentStatus);
          break;
        }
      }

      const sPay = ss.getSheetByName("Payments");
      const payDate = p.date || todayStr;
      sPay.appendRow([
        p.id || ("PAY-" + Date.now()),
        payDate,
        rNum,
        p.tenantName || "",
        p.type || "Pelunasan",
        Number(p.amount) || 0,
        p.method || "Transfer / Tunai",
        p.notes || "",
        p.recordedBy || "Admin",
        trxId,
        p.category || "rent",
        p.checkedIn !== false,
        p.effectiveDate || payDate
      ]);
    }

    // 5. CHECKOUT (TERMASUK PENYELESAIAN DEPOSIT)
    else if (action === "checkout") {
      const sRooms = ss.getSheetByName("Rooms");
      const rNum = String(payload.roomNumber).trim();
      const trxId = String(payload.trxId || "").trim();
      const checkoutDate = formatDate(payload.checkoutDate || todayStr);
      const tenantName = String(payload.tenantName || "");
      const depositAmount = Number(payload.depositAmount) || 0;
      const depositRefunded = Number(payload.depositRefunded) || 0;
      const depositForfeited = Number(payload.depositForfeited) || 0;
      const depositNote = String(payload.depositNote || "");

      const rData = sRooms.getDataRange().getValues();
      for (let i = 1; i < rData.length; i++) {
        if (String(rData[i][0]).trim() === rNum) {
          sRooms.getRange(i + 1, 4).setValue("VACANT");
          sRooms.getRange(i + 1, 6, 1, 16).clearContent();
          break;
        }
      }

      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      for (let i = 1; i < hData.length; i++) {
        const matchTrx = trxId && String(hData[i][0]).trim() === trxId;
        const matchRoom = String(hData[i][1]).trim() === rNum && String(hData[i][16]).trim() === "AKTIF";
        if (matchTrx || matchRoom) {
          sHist.getRange(i + 1, 16).setValue(checkoutDate);
          sHist.getRange(i + 1, 17).setValue("SELESAI");
          if (depositAmount > 0) {
            sHist.getRange(i + 1, 19).setValue(depositAmount);
            sHist.getRange(i + 1, 20).setValue(depositRefunded);
            sHist.getRange(i + 1, 21).setValue(depositForfeited);
            sHist.getRange(i + 1, 22).setValue(depositNote || ("Kembali Rp " + depositRefunded + ", Klaim Rp " + depositForfeited));
          }
          break;
        }
      }

      const sPay = ss.getSheetByName("Payments");
      if (depositForfeited > 0) {
        sPay.appendRow([
          "PAY-CLM-" + Date.now(),
          checkoutDate,
          rNum, tenantName,
          "Potongan Deposit (Check-Out)",
          depositForfeited, "Potong Deposit",
          depositNote || ("Klaim/potongan deposit Check-Out Kamar " + rNum),
          "Admin",
          trxId, "deposit_claim", true, checkoutDate
        ]);
      }
      if (depositRefunded > 0) {
        sPay.appendRow([
          "PAY-DRF-" + (Date.now() + 1),
          checkoutDate,
          rNum, tenantName,
          "Pengembalian Deposit",
          depositRefunded, "Transfer / Tunai",
          depositNote || ("Pengembalian deposit Check-Out Kamar " + rNum),
          "Admin",
          trxId, "deposit_refund", true, checkoutDate
        ]);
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
        exp.date || todayStr,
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

    // 9. ADMIN: EDIT & HAPUS HISTORY
    else if (action === "update_history") {
      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      const h = payload.history || {};
      const origTrxId = String(payload.originalTrxId || h.trxId || "").trim();
      const origRoom = String(payload.originalRoomNumber || h.roomNumber || "").trim();
      const origName = String(payload.originalName || h.name || "").trim();
      const origStart = formatDate(payload.originalStartDate || h.startDate || "");
      let updated = false;

      for (let i = 1; i < hData.length; i++) {
        const rowTrx = String(hData[i][0] || "").trim();
        const rowRoom = String(hData[i][1] || "").trim();
        const rowName = String(hData[i][2] || "").trim();
        const rowStart = formatDate(hData[i][6]);
        const match = origTrxId
          ? (rowTrx === origTrxId)
          : (rowRoom === origRoom && rowName === origName && rowStart === origStart);
        if (match) {
          const rIdx = i + 1;
          sHist.getRange(rIdx, 2).setValue(String(h.roomNumber || rowRoom));
          sHist.getRange(rIdx, 3).setValue(String(h.name || ""));
          sHist.getRange(rIdx, 4).setValue(sanitizeSheetText(h.phone || ""));
          sHist.getRange(rIdx, 5).setValue(String(h.email || ""));
          sHist.getRange(rIdx, 6).setValue(String(h.nik || ""));
          sHist.getRange(rIdx, 7).setValue(h.startDate || "");
          sHist.getRange(rIdx, 8).setValue(h.endDate || "");
          sHist.getRange(rIdx, 9).setValue(Number(h.durationMonths) || 1);
          sHist.getRange(rIdx, 10).setValue(Number(h.pricePerMonth) || 0);
          sHist.getRange(rIdx, 11).setValue(Number(h.totalPayment) || 0);
          sHist.getRange(rIdx, 12).setValue(Number(h.paidAmount) || 0);
          sHist.getRange(rIdx, 13).setValue(Number(h.balance) || 0);
          sHist.getRange(rIdx, 14).setValue(String(h.paymentStatus || (Number(h.balance) > 0 ? "BELUM LUNAS" : "LUNAS")));
          if (h.checkinDate !== undefined) sHist.getRange(rIdx, 15).setValue(h.checkinDate || "");
          sHist.getRange(rIdx, 16).setValue(h.checkoutDate || "");
          sHist.getRange(rIdx, 17).setValue(String(h.status || "AKTIF").toUpperCase());
          sHist.getRange(rIdx, 18).setValue(String(h.notes || ""));
          sHist.getRange(rIdx, 19).setValue(Number(h.depositAmount) || 0);
          sHist.getRange(rIdx, 20).setValue(Number(h.depositRefunded) || 0);
          sHist.getRange(rIdx, 21).setValue(Number(h.depositForfeited) || 0);
          if (h.notes !== undefined) sHist.getRange(rIdx, 22).setValue(String(h.notes || ""));
          updated = true;
          break;
        }
      }

      // Sinkronkan payment DP Hangus jika admin mengoreksi baris History DIBATALKAN
      if (updated && payload.syncForfeitedPayment) {
        const sPay = ss.getSheetByName("Payments");
        const pData = sPay ? sPay.getDataRange().getValues() : [];
        const newForfeit = Number(payload.dpForfeited) || 0;
        const targetTrx = String(h.trxId || origTrxId).trim();
        for (let i = pData.length - 1; i >= 1; i--) {
          const pTrx = String(pData[i][9] || "").trim();
          const pCat = String(pData[i][10] || "").toLowerCase();
          if (pCat === "forfeited_dp" && targetTrx && pTrx === targetTrx) {
            if (newForfeit <= 0 || String(h.status || "").toUpperCase() !== "DIBATALKAN") {
              sPay.deleteRow(i + 1);
            } else {
              sPay.getRange(i + 1, 6).setValue(newForfeit);
              sPay.getRange(i + 1, 8).setValue(String(h.notes || ""));
            }
          }
        }
      }
    }
    else if (action === "delete_history") {
      const sHist = ss.getSheetByName("History");
      const hData = sHist ? sHist.getDataRange().getValues() : [];
      const origTrxId = String(payload.trxId || "").trim();
      const origRoom = String(payload.roomNumber || "").trim();
      const origName = String(payload.name || "").trim();
      const origStart = formatDate(payload.startDate || "");
      const origStatus = String(payload.status || "").toUpperCase();
      for (let i = hData.length - 1; i >= 1; i--) {
        const rowTrx = String(hData[i][0] || "").trim();
        const rowRoom = String(hData[i][1] || "").trim();
        const rowName = String(hData[i][2] || "").trim();
        const rowStart = formatDate(hData[i][6]);
        const rowStatus = String(hData[i][16] || "").toUpperCase();
        const match = origTrxId
          ? (rowTrx === origTrxId)
          : (rowRoom === origRoom && rowName === origName && rowStart === origStart && (!origStatus || rowStatus === origStatus));
        if (match) {
          sHist.deleteRow(i + 1);
          break;
        }
      }
    }

    // 10. ADMIN: EDIT & HAPUS PAYMENTS (Koreksi DP Hangus / Duplikat)
    else if (action === "update_payment") {
      const sPay = ss.getSheetByName("Payments");
      const pData = sPay ? sPay.getDataRange().getValues() : [];
      const p = payload.payment || {};
      const payId = String(payload.paymentId || p.id || "").trim();
      for (let i = 1; i < pData.length; i++) {
        if (payId && String(pData[i][0] || "").trim() === payId) {
          if (p.date) sPay.getRange(i + 1, 2).setValue(p.date);
          if (p.roomNumber) sPay.getRange(i + 1, 3).setValue(String(p.roomNumber));
          if (p.tenantName !== undefined) sPay.getRange(i + 1, 4).setValue(String(p.tenantName));
          if (p.type !== undefined) sPay.getRange(i + 1, 5).setValue(String(p.type));
          if (p.amount !== undefined) sPay.getRange(i + 1, 6).setValue(Number(p.amount) || 0);
          if (p.method !== undefined) sPay.getRange(i + 1, 7).setValue(String(p.method));
          if (p.notes !== undefined) sPay.getRange(i + 1, 8).setValue(String(p.notes));
          if (p.canceled === true) {
            sPay.getRange(i + 1, 12).setValue("CANCELED");
          } else if (p.checkedIn !== undefined) {
            sPay.getRange(i + 1, 12).setValue(Boolean(p.checkedIn));
          }
          if (p.effectiveDate) sPay.getRange(i + 1, 13).setValue(p.effectiveDate);
          break;
        }
      }
    }
    else if (action === "delete_payment") {
      const sPay = ss.getSheetByName("Payments");
      const pData = sPay ? sPay.getDataRange().getValues() : [];
      const targetIds = Array.isArray(payload.paymentIds)
        ? payload.paymentIds.map(id => String(id || "").trim()).filter(Boolean)
        : (payload.paymentId ? [String(payload.paymentId).trim()] : []);
      if (targetIds.length > 0) {
        for (let i = pData.length - 1; i >= 1; i--) {
          if (targetIds.indexOf(String(pData[i][0] || "").trim()) !== -1) {
            sPay.deleteRow(i + 1);
          }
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

function sanitizeSheetText(val) {
  const s = String(val === undefined || val === null ? "" : val).trim();
  if (!s || s === "#ERROR!") return "";
  if (/^[=+\\-@]/.test(s)) return "'" + s;
  return s;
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
