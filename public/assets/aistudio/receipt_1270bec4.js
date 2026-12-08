// ====================================================================
// RECEIPT.JS - KUITANSI RESMI COMFYZONE KOST DENGAN LOGO & CETAK
// ====================================================================

function getReceiptData(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) return null;

  const t = room.tenant;
  const price = Number(t.pricePerMonth || room.price || 0);
  const duration = Number(t.durationMonths || 1);
  const total = Number(t.totalRent) > 0 ? Number(t.totalRent) : (price * duration);
  const paidAmount = Number(t.paidAmount != null ? t.paidAmount : total);
  const balance = Number(t.balance != null ? t.balance : Math.max(0, total - paidAmount));
  const isPaidOff = balance <= 0;
  const dateFormatted = new Date().toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return {
    room,
    tenant: t,
    price,
    duration,
    total,
    paidAmount,
    balance,
    isPaidOff,
    receiptNo: t.trxId || `KWT-${room.number}-${Date.now().toString().slice(-6)}`,
    printDate: dateFormatted,
    adminName: currentUser ? currentUser.name : "Pengelola ComfyZone"
  };
}

function printReceipt(roomNum) {
  const data = getReceiptData(roomNum);
  if (!data) {
    alert(currentLang === 'id' ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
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
  const { room, tenant, price, duration, total, paidAmount, balance, isPaidOff, receiptNo, printDate, adminName } = data;

  const statusBadge = isPaidOff
    ? `
      <div class="border-2 border-emerald-600 bg-emerald-50 text-emerald-800 font-black px-4 py-2 rounded-lg text-center transform -rotate-2 shadow-xs">
        <div class="text-xs tracking-widest uppercase flex items-center justify-center gap-1.5">
          <i class="fa-solid fa-circle-check"></i>
          <span>${currentLang === 'id' ? 'LUNAS' : 'PAID IN FULL'}</span>
        </div>
        <span class="text-[9px] font-mono font-medium block opacity-85 mt-0.5">${tenant.startDate}</span>
      </div>
    `
    : `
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

  return `
    <div class="receipt-box bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm max-w-lg mx-auto text-slate-800" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <!-- HEADER -->
      <div class="flex items-center justify-between pb-4 border-b-2 border-teal-700">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="ComfyZone Logo" class="w-14 h-14 object-contain rounded-lg border border-slate-100 shadow-sm p-1 bg-white" onerror="this.style.display='none'">
          <div>
            <h1 class="text-xl font-black tracking-tight text-teal-800 leading-none">ComfyZone</h1>
            <p class="text-xs font-bold text-slate-700 mt-1">Kost Eksklusif & Nyaman</p>
            <p class="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
              <span>Jl. Pesut - Ampenan, Mataram, Lombok</span>
            </p>
          </div>
        </div>
        <div class="text-right">
          <span class="inline-block px-2.5 py-1 bg-teal-100 text-teal-900 rounded font-black text-[11px] uppercase tracking-wide">
            ${currentLang === 'id' ? 'Kuitansi Resmi' : 'Official Receipt'}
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
          <p class="text-[10px] font-bold text-teal-800 uppercase tracking-wider">${currentLang === 'id' ? 'Data Penghuni' : 'Tenant Info'}</p>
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
              <th class="p-2.5 text-left">${currentLang === 'id' ? 'Deskripsi Sewa' : 'Description'}</th>
              <th class="p-2.5 text-center">${currentLang === 'id' ? 'Durasi' : 'Duration'}</th>
              <th class="p-2.5 text-right">${currentLang === 'id' ? 'Tarif / Bln' : 'Rate / Mo'}</th>
              <th class="p-2.5 text-right">${currentLang === 'id' ? 'Total Sewa' : 'Total Rent'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr>
              <td class="p-2.5">
                <span class="font-bold text-slate-800">Sewa Kamar ${room.number}</span>
                <span class="block text-[11px] text-slate-400">${room.type}</span>
              </td>
              <td class="p-2.5 text-center font-bold">${duration} ${currentLang === 'id' ? 'Bulan' : 'Mo'}</td>
              <td class="p-2.5 text-right font-mono">Rp ${price.toLocaleString('id-ID')}</td>
              <td class="p-2.5 text-right font-bold text-slate-800 font-mono">Rp ${total.toLocaleString('id-ID')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- TOTAL & STAMP -->
      <div class="mt-4 pt-3 border-t-2 border-dashed border-slate-200 flex items-center justify-between gap-4">
        <!-- STAMP -->
        <div>
          ${statusBadge}
        </div>

        <!-- PAYMENT NUMBERS -->
        <div class="text-right space-y-1">
          <div>
            <span class="text-[10px] text-slate-400 uppercase font-bold mr-2">${currentLang === 'id' ? 'Total Biaya:' : 'Total Cost:'}</span>
            <span class="text-sm font-bold text-slate-700 font-mono">Rp ${total.toLocaleString('id-ID')}</span>
          </div>
          <div>
            <span class="text-[10px] text-teal-600 uppercase font-bold mr-2">${currentLang === 'id' ? 'Telah Dibayar:' : 'Paid:'}</span>
            <span class="text-base font-black text-teal-800 font-mono">Rp ${paidAmount.toLocaleString('id-ID')}</span>
          </div>
          ${balance > 0 ? `
            <div class="pt-1 border-t border-slate-200">
              <span class="text-[10px] text-red-500 uppercase font-bold mr-2">${currentLang === 'id' ? 'Sisa Tagihan:' : 'Balance Due:'}</span>
              <span class="text-base font-black text-red-600 font-mono">Rp ${balance.toLocaleString('id-ID')}</span>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- NOTES -->
      <div class="mt-5 p-3 rounded-lg bg-slate-50 border text-[11px] text-slate-500 space-y-1">
        <p class="font-bold text-slate-700 mb-0.5">${currentLang === 'id' ? 'Ketentuan Fasilitas Kost:' : 'House Facilities:'}</p>
        <p><i class="fa-solid fa-droplet text-cyan-600 mr-1"></i> ${currentLang === 'id' ? 'Air Bersih: Ditanggung pemilik kost (Gratis)' : 'Clean Water: Free / Covered by owner'}</p>
        <p><i class="fa-solid fa-bolt text-amber-500 mr-1"></i> ${currentLang === 'id' ? 'Listrik Kamar: Ditanggung masing-masing penghuni (Token)' : 'Electricity: Tenant responsibility (Prepaid Token)'}</p>
      </div>

      <!-- SIGNATURE BLOCK -->
      <div class="mt-6 pt-4 border-t flex justify-between text-xs text-slate-600">
        <div class="text-center w-36">
          <p class="text-[10px] text-slate-400 uppercase">${currentLang === 'id' ? 'Penyewa Kamar' : 'Tenant'}</p>
          <div class="h-14"></div>
          <p class="font-bold border-t border-slate-300 pt-1 text-slate-800 truncate">${tenant.name}</p>
        </div>
        <div class="text-center w-36">
          <p class="text-[10px] text-slate-400 uppercase">${currentLang === 'id' ? 'Pengelola Kost' : 'Management'}</p>
          <div class="h-14 flex items-center justify-center">
            <span class="text-[10px] text-teal-800 font-bold italic tracking-wider">ComfyZone Kost</span>
          </div>
          <p class="font-bold border-t border-slate-300 pt-1 text-slate-800">${adminName}</p>
        </div>
      </div>
    </div>
  `;
}

function openPrintWindow(data) {
  const printWin = window.open('', '_blank');
  if (!printWin) {
    alert("Popup diblokir oleh browser. Izinkan popup untuk mencetak kuitansi.");
    return;
  }

  const receiptHtml = generateReceiptHTML(data, true);

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>Kuitansi-${data.room.number}-${data.tenant.name}</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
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
          }, 350);
        });
      </script>
    </body>
    </html>
  `);
  printWin.document.close();
}

function sendReceiptViaWhatsApp(data) {
  const { room, tenant, price, duration, total, paidAmount, balance, isPaidOff, receiptNo, printDate } = data;
  const rawPhone = tenant.phone || "";
  const cleanPhone = cleanWhatsAppPhone(rawPhone);

  const statusText = isPaidOff
    ? `Status: *LUNAS (PAID)* ✅`
    : `Status: *DOWN PAYMENT (DP) / SEBAGIAN* ⏳\n*Sisa Tagihan Belum Lunas: Rp ${balance.toLocaleString('id-ID')}*`;

  const text = `*KUITANSI PEMBAYARAN SEWA - COMFYZONE KOST* 🏢
No: *${receiptNo}*
Tanggal: ${printDate}
----------------------------------------
Nama Penyewa: *${tenant.name}*
Kamar: *Kamar ${room.number}* (${room.type} - Lt. ${room.floor})
Periode: *${tenant.startDate} s/d ${tenant.endDate}* (${duration} Bulan)
Tarif per Bulan: Rp ${price.toLocaleString('id-ID')}
Total Biaya Sewa: Rp ${total.toLocaleString('id-ID')}
*Jumlah Dibayar: Rp ${paidAmount.toLocaleString('id-ID')}*
${statusText}
----------------------------------------
*Catatan:*
- Air: Gratis ditanggung pemilik kost
- Listrik: Token ditanggung masing-masing kamar

Terima kasih atas pembayarannya dan selamat beristirahat dengan nyaman di ComfyZone Kost (Jl. Pesut - Ampenan)! 🙏✨`;

  if (typeof openWhatsAppReceiptModal === 'function') {
    openWhatsAppReceiptModal(room, tenant, cleanPhone, rawPhone, text);
  } else {
    executeWhatsAppSend(cleanPhone, text);
  }
}

