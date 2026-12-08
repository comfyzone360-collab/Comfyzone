// ====================================================================
// RECEIPT.JS - KUITANSI RESMI COMFYZONE LOMBOK DENGAN LOGO & CETAK
// ====================================================================

function getReceiptData(roomNum, bookingId = null) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room) return null;

  let target = null;
  let isBooking = false;

  if (bookingId) {
    target = Array.isArray(room.bookings) ? room.bookings.find(b => String(b.id) === String(bookingId)) : null;
    isBooking = Boolean(target);
  } else if (room.tenant) {
    target = room.tenant;
    isBooking = target.checkedIn === false;
  } else if (Array.isArray(room.bookings) && room.bookings.length > 0) {
    target = room.bookings[0];
    isBooking = true;
  }

  if (!target) return null;

  const price = Number(target.pricePerMonth || room.price || 0);
  const duration = Number(target.durationMonths || 1);
  const total = Number(target.totalRent) > 0 ? Number(target.totalRent) : (price * duration);
  const paidAmount = Number(target.paidAmount != null ? target.paidAmount : total);
  const balance = Number(target.balance != null ? target.balance : Math.max(0, total - paidAmount));
  const depositAmount = Number(target.depositAmount || 0);
  const depositNote = target.depositNote || "";
  const totalCashReceived = paidAmount + depositAmount;
  const isPaidOff = balance <= 0;
  const dateFormatted = new Date().toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return {
    room,
    tenant: target,
    isBooking,
    price,
    duration,
    total,
    paidAmount,
    balance,
    depositAmount,
    depositNote,
    totalCashReceived,
    isPaidOff,
    receiptNo: target.trxId || target.id || `KWT-${room.number}-${Date.now().toString().slice(-6)}`,
    printDate: dateFormatted,
    adminName: currentUser ? currentUser.name : "Pengelola ComfyZone Lombok"
  };
}

function printReceipt(roomNum, bookingId = null) {
  const data = getReceiptData(roomNum, bookingId);
  if (!data) {
    alert(currentLang === 'id' ? "Data penghuni / booking tidak ditemukan!" : "Tenant / booking data not found!");
    return;
  }

  // Buka receipt preview modal terlebih dahulu
  openReceiptModal(data);
}

function openReceiptModal(data) {
  const modal = document.getElementById("receipt-modal");
  if (!modal) {
    openPrintWindow(data);
    return;
  }

  const container = document.getElementById("receipt-preview-content");
  if (container) {
    container.innerHTML = generateReceiptHTML(data, false);
  }

  const printBtn = document.getElementById("btn-receipt-print-action");
  if (printBtn) printBtn.onclick = () => openPrintWindow(data);

  const waBtn = document.getElementById("btn-receipt-wa-action");
  if (waBtn) waBtn.onclick = () => sendReceiptViaWhatsApp(data);

  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function closeReceiptModal() {
  const modal = document.getElementById("receipt-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function generateReceiptHTML(data, forPrintWindow = false) {
  const { room, tenant, isBooking, price, duration, total, paidAmount, balance, depositAmount, depositNote, totalCashReceived, isPaidOff, receiptNo, printDate, adminName } = data;

  let statusBadge = "";
  if (isBooking) {
    statusBadge = `
      <div class="border-2 border-sky-600 bg-sky-50 text-sky-900 font-black px-4 py-2 rounded-lg text-center transform -rotate-2 shadow-xs">
        <div class="text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 text-sky-800">
          <i class="fa-solid fa-calendar-check"></i>
          <span>${currentLang === 'id' ? 'BOOKING (BELUM CHECK-IN)' : 'BOOKED / RESERVED'}</span>
        </div>
        <span class="text-[10px] font-mono font-bold block text-sky-700 mt-0.5">
          Masuk: ${tenant.startDate}${balance > 0 ? ` • Sisa: Rp ${balance.toLocaleString('id-ID')}` : ''}
        </span>
      </div>
    `;
  } else if (isPaidOff) {
    statusBadge = `
      <div class="border-2 border-emerald-600 bg-emerald-50 text-emerald-800 font-black px-4 py-2 rounded-lg text-center transform -rotate-2 shadow-xs">
        <div class="text-xs tracking-widest uppercase flex items-center justify-center gap-1.5">
          <i class="fa-solid fa-circle-check"></i>
          <span>${currentLang === 'id' ? 'LUNAS' : 'PAID IN FULL'}</span>
        </div>
        <span class="text-[9px] font-mono font-medium block opacity-85 mt-0.5">${tenant.checkinDate || tenant.startDate}</span>
      </div>
    `;
  } else {
    statusBadge = `
      <div class="border-2 border-amber-500 bg-amber-50 text-amber-800 font-black px-4 py-2 rounded-lg text-center transform -rotate-2 shadow-xs">
        <div class="text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 text-amber-700">
          <i class="fa-solid fa-clock"></i>
          <span>${currentLang === 'id' ? 'DOWN PAYMENT (DP)' : 'PARTIAL / DP'}</span>
        </div>
        <span class="text-[10px] font-mono font-bold block text-red-600 mt-0.5">
          Sisa: Rp ${balance.toLocaleString('id-ID')}
        </span>
      </div>
    `;
  }

  return `
    <div class="receipt-box bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm max-w-lg mx-auto text-slate-800" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <!-- HEADER -->
      <div class="flex items-center justify-between pb-4 border-b-2 border-teal-700">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="ComfyZone Lombok Logo" class="w-14 h-14 object-contain rounded-lg border border-slate-100 shadow-sm p-1 bg-white" onerror="this.style.display='none'">
          <div>
            <h1 class="text-xl font-black tracking-tight text-teal-800 leading-none">ComfyZone Lombok</h1>
            <p class="text-xs font-bold text-slate-700 mt-1">Hunian Kost Eksklusif & Nyaman</p>
            <p class="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
              <span>Jl. Pesut - Ampenan, Mataram, Lombok</span>
            </p>
          </div>
        </div>
        <div class="text-right">
          <span class="inline-block px-2.5 py-1 ${isBooking ? 'bg-sky-100 text-sky-900' : 'bg-teal-100 text-teal-900'} rounded font-black text-[11px] uppercase tracking-wide">
            ${isBooking ? (currentLang === 'id' ? 'Kuitansi Booking' : 'Booking Receipt') : (currentLang === 'id' ? 'Kuitansi Resmi' : 'Official Receipt')}
          </span>
          <p class="text-[11px] font-mono text-slate-500 mt-1">${receiptNo}</p>
        </div>
      </div>

      <!-- METADATA -->
      <div class="grid grid-cols-2 gap-3 py-3 border-b text-xs text-slate-600 bg-slate-50/70 px-3 my-3 rounded-lg">
        <div>
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Tanggal Cetak' : 'Date'}</span>
          <span class="font-semibold text-slate-800">${printDate}</span>
        </div>
        <div>
          <span class="text-slate-400 block text-[10px] uppercase font-bold">${currentLang === 'id' ? 'Petugas / Admin' : 'Issued By'}</span>
          <span class="font-semibold text-slate-800">${adminName}</span>
        </div>
      </div>

      <!-- TENANT & ROOM DETAILS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs py-2">
        <div class="space-y-1.5 p-3 rounded-lg bg-teal-50/40 border border-teal-100">
          <p class="text-[10px] font-bold text-teal-800 uppercase tracking-wider">${isBooking ? (currentLang === 'id' ? 'Data Pemesan' : 'Guest Info') : (currentLang === 'id' ? 'Data Penghuni' : 'Tenant Info')}</p>
          <p class="text-sm font-bold text-slate-900">${tenant.name}</p>
          <p class="text-slate-600 font-mono"><i class="fa-brands fa-whatsapp text-emerald-600 mr-1"></i> ${tenant.phone || '-'}</p>
          <p class="text-slate-500">${currentLang === 'id' ? 'NIK / KTP:' : 'ID / NIK:'} <span class="font-mono">${tenant.nik || '-'}</span></p>
        </div>
        <div class="space-y-1.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
          <p class="text-[10px] font-bold text-slate-600 uppercase tracking-wider">${currentLang === 'id' ? 'Data Kamar' : 'Room Info'}</p>
          <p class="text-sm font-black text-teal-800">${currentLang === 'id' ? 'Kamar' : 'Room'} ${room.number}</p>
          <p class="text-slate-700 font-medium">${room.type} (Lantai ${room.floor})</p>
          <p class="text-slate-500 font-mono">${tenant.startDate} s/d ${tenant.endDate}</p>
        </div>
      </div>

      <!-- PAYMENT BREAKDOWN TABLE -->
      <div class="mt-4 border rounded-lg overflow-hidden">
        <table class="w-full text-xs">
          <thead class="bg-slate-100 text-slate-700 font-bold border-b">
            <tr>
              <th class="p-2.5 text-left">${currentLang === 'id' ? 'Deskripsi' : 'Description'}</th>
              <th class="p-2.5 text-center">${currentLang === 'id' ? 'Durasi' : 'Duration'}</th>
              <th class="p-2.5 text-right">${currentLang === 'id' ? 'Tarif / Bln' : 'Rate / Mo'}</th>
              <th class="p-2.5 text-right">${currentLang === 'id' ? 'Jumlah' : 'Amount'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr>
              <td class="p-2.5">
                <span class="font-bold text-slate-800">Sewa Kamar ${room.number}</span>
                <span class="block text-[11px] text-slate-400">${room.type}${isBooking ? ' • Booking' : ''}</span>
              </td>
              <td class="p-2.5 text-center font-bold">${duration} ${currentLang === 'id' ? 'Bulan' : 'Mo'}</td>
              <td class="p-2.5 text-right font-mono">Rp ${price.toLocaleString('id-ID')}</td>
              <td class="p-2.5 text-right font-bold text-slate-800 font-mono">Rp ${total.toLocaleString('id-ID')}</td>
            </tr>
            ${depositAmount > 0 ? `
              <tr class="bg-sky-50/40">
                <td class="p-2.5">
                  <span class="font-bold text-sky-900">Uang Deposit / Jaminan</span>
                  <span class="block text-[10px] text-sky-700">${depositNote || 'Dapat dikembalikan saat Check-Out'}</span>
                </td>
                <td class="p-2.5 text-center text-slate-400">-</td>
                <td class="p-2.5 text-right text-slate-400">-</td>
                <td class="p-2.5 text-right font-bold text-sky-800 font-mono">Rp ${depositAmount.toLocaleString('id-ID')}</td>
              </tr>
            ` : ''}
          </tbody>
        </table>
      </div>

      <!-- TOTAL & STAMP -->
      <div class="mt-4 pt-3 border-t-2 border-dashed border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <!-- STAMP -->
        <div>
          ${statusBadge}
        </div>

        <!-- PAYMENT NUMBERS -->
        <div class="text-right space-y-1 ml-auto">
          <div>
            <span class="text-[10px] text-slate-400 uppercase font-bold mr-2">${currentLang === 'id' ? 'Total Biaya Sewa:' : 'Total Rent:'}</span>
            <span class="text-sm font-bold text-slate-700 font-mono">Rp ${total.toLocaleString('id-ID')}</span>
          </div>
          <div>
            <span class="text-[10px] text-teal-600 uppercase font-bold mr-2">${isBooking ? (currentLang === 'id' ? 'DP Booking Dibayar:' : 'Booking DP Paid:') : (currentLang === 'id' ? 'Sewa Dibayar:' : 'Rent Paid:')}</span>
            <span class="text-base font-black text-teal-800 font-mono">Rp ${paidAmount.toLocaleString('id-ID')}</span>
          </div>
          ${depositAmount > 0 ? `
            <div>
              <span class="text-[10px] text-sky-700 uppercase font-bold mr-2">${currentLang === 'id' ? 'Uang Deposit (Titipan):' : 'Security Deposit:'}</span>
              <span class="text-sm font-bold text-sky-800 font-mono">Rp ${depositAmount.toLocaleString('id-ID')}</span>
            </div>
            <div>
              <span class="text-[10px] text-slate-600 uppercase font-bold mr-2">${currentLang === 'id' ? 'Total Kas Diterima:' : 'Total Cash Received:'}</span>
              <span class="text-sm font-black text-slate-900 font-mono">Rp ${totalCashReceived.toLocaleString('id-ID')}</span>
            </div>
          ` : ''}
          ${balance > 0 ? `
            <div class="pt-1 border-t border-slate-200">
              <span class="text-[10px] text-red-500 uppercase font-bold mr-2">${currentLang === 'id' ? 'Sisa Tagihan Sewa:' : 'Balance Due:'}</span>
              <span class="text-base font-black text-red-600 font-mono">Rp ${balance.toLocaleString('id-ID')}</span>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- NOTES -->
      <div class="mt-5 p-3 rounded-lg bg-slate-50 border text-[11px] text-slate-500 space-y-1">
        <p class="font-bold text-slate-700 mb-0.5">${currentLang === 'id' ? 'Ketentuan Fasilitas & Deposit Kost:' : 'House Facilities & Deposit Policy:'}</p>
        <p><i class="fa-solid fa-droplet text-cyan-600 mr-1"></i> ${currentLang === 'id' ? 'Air: Gratis ditanggung pemilik kost' : 'Water: Free / Covered by owner'}</p>
        <p><i class="fa-solid fa-bolt text-amber-500 mr-1"></i> ${currentLang === 'id' ? 'Listrik: Token ditanggung masing-masing kamar' : 'Electricity: Tenant responsibility (Prepaid Token)'}</p>
        <p><i class="fa-solid fa-wifi text-teal-600 mr-1"></i> ${currentLang === 'id' ? 'Wi-Fi: Gratis ditanggung pemilik kost' : 'Wi-Fi: Free / Covered by owner'}</p>
        <p><i class="fa-solid fa-broom text-emerald-600 mr-1"></i> ${currentLang === 'id' ? 'Kebersihan: Gratis ditanggung pemilik kost' : 'Cleaning: Free / Covered by owner'}</p>
        ${depositAmount > 0 ? `<p><i class="fa-solid fa-vault text-sky-600 mr-1"></i> ${currentLang === 'id' ? 'Deposit / Jaminan akan dikembalikan saat Check-Out setelah pemeriksaan kondisi kamar.' : 'Security deposit is refundable upon check-out inspection.'}</p>` : ''}
      </div>

      <!-- SIGNATURE BLOCK -->
      <div class="mt-6 pt-4 border-t flex justify-between text-xs text-slate-600">
        <div class="text-center w-36">
          <p class="text-[10px] text-slate-400 uppercase">${isBooking ? (currentLang === 'id' ? 'Pemesan Kamar' : 'Guest') : (currentLang === 'id' ? 'Penyewa Kamar' : 'Tenant')}</p>
          <div class="h-14"></div>
          <p class="font-bold border-t border-slate-300 pt-1 text-slate-800 truncate">${tenant.name}</p>
        </div>
        <div class="text-center w-36">
          <p class="text-[10px] text-slate-400 uppercase">${currentLang === 'id' ? 'Pengelola Kost' : 'Management'}</p>
          <div class="h-14 flex items-center justify-center">
            <span class="text-[10px] text-teal-800 font-bold italic tracking-wider">ComfyZone Lombok</span>
          </div>
          <p class="font-bold border-t border-slate-300 pt-1 text-slate-800">${adminName}</p>
        </div>
      </div>
    </div>
  `;
}

function openPrintWindow(data) {
  const receiptHtml = generateReceiptHTML(data, true);
  const fullHtml = `
    <!DOCTYPE html>
    <html lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>Kuitansi-${data.room.number}-${data.tenant.name} - ComfyZone Lombok</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
      <style>
        @media print {
          body { background: #ffffff !important; padding: 0 !important; margin: 0 !important; }
          .receipt-box { border: 1px solid #cbd5e1 !important; box-shadow: none !important; max-width: 100% !important; border-radius: 8px !important; }
          @page { margin: 15mm; size: auto; }
        }
        body { background: #f8fafc; padding: 30px; }
      </style>
    </head>
    <body class="flex items-center justify-center min-h-screen">
      ${receiptHtml}
      <script>
        window.addEventListener('load', () => {
          setTimeout(() => {
            window.focus();
            window.print();
          }, 400);
        });
      </script>
    </body>
    </html>
  `;

  // Fallback iframe print agar tetap berfungsi walau di dalam iframe / popup blocker
  let printFrame = document.getElementById("comfyzone-receipt-print-frame");
  if (!printFrame) {
    printFrame = document.createElement("iframe");
    printFrame.id = "comfyzone-receipt-print-frame";
    printFrame.style.position = "fixed";
    printFrame.style.right = "-9999px";
    printFrame.style.bottom = "-9999px";
    printFrame.style.width = "800px";
    printFrame.style.height = "1000px";
    printFrame.style.border = "none";
    document.body.appendChild(printFrame);
  }

  let printWin = null;
  try {
    printWin = window.open('', '_blank', 'width=850,height=750,top=40,left=40');
  } catch (e) {}

  if (printWin && !printWin.closed) {
    try {
      printWin.document.open();
      printWin.document.write(fullHtml);
      printWin.document.close();
      return;
    } catch (err) {}
  }

  // Fallback via hidden iframe
  const doc = printFrame.contentWindow.document;
  doc.open();
  doc.write(fullHtml);
  doc.close();
  setTimeout(() => {
    try {
      printFrame.contentWindow.focus();
      printFrame.contentWindow.print();
    } catch (e) {
      window.print();
    }
  }, 600);
}

function sendReceiptViaWhatsApp(data) {
  const { room, tenant, isBooking, price, duration, balance, depositAmount, isPaidOff, receiptNo, printDate } = data;
  const rawPhone = tenant.phone || "";
  const cleanPhone = cleanWhatsAppPhone(rawPhone);

  let statusText = "";
  if (isBooking) {
    statusText = `Status: *BOOKING (Belum Check-In)* 📅\n*Tunggakan yang Harus Dibayar: Rp ${balance.toLocaleString('id-ID')}*` + (balance <= 0 ? ` *(Sewa Penuh - Menunggu Check-In)*` : "");
  } else if (isPaidOff) {
    statusText = `Status: *LUNAS (PAID)* ✅\n*Tunggakan yang Harus Dibayar: Rp 0*`;
  } else {
    statusText = `Status: *DOWN PAYMENT (DP) / SEBAGIAN* ⏳\n*Tunggakan yang Harus Dibayar: Rp ${balance.toLocaleString('id-ID')}*`;
  }

  const depLine = depositAmount > 0
    ? `\nUang Deposit / Jaminan (Titipan): *Rp ${depositAmount.toLocaleString('id-ID')}*`
    : "";

  const headerTitle = isBooking ? "*KUITANSI BOOKING KAMAR - COMFYZONE LOMBOK*" : "*KUITANSI PEMBAYARAN SEWA - COMFYZONE LOMBOK*";

  const text = `${headerTitle} 🏢
No: *${receiptNo}*
Tanggal: ${printDate}
----------------------------------------
Nama: *${tenant.name}*
Kamar: *Kamar ${room.number}* (${room.type} - Lt. ${room.floor})
Periode: *${tenant.startDate} s/d ${tenant.endDate}* (${duration} Bulan)
Tarif per Bulan: Rp ${price.toLocaleString('id-ID')}${depLine}
${statusText}
----------------------------------------
*Catatan:*
- Air: Gratis ditanggung pemilik kost
- Wi-Fi: Gratis ditanggung pemilik kost
- Kebersihan: Gratis ditanggung pemilik kost
- Listrik: Token ditanggung masing-masing kamar${depositAmount > 0 ? '\n- Deposit dapat dikembalikan saat Check-Out setelah cek kondisi kamar' : ''}

Terima kasih atas pembayarannya dan selamat beristirahat dengan nyaman di ComfyZone Lombok (Jl. Pesut - Ampenan)! 🙏✨`;

  if (typeof openWhatsAppReceiptModal === 'function') {
    openWhatsAppReceiptModal(room, tenant, cleanPhone, rawPhone, text);
  } else {
    executeWhatsAppSend(cleanPhone, text);
  }
}
