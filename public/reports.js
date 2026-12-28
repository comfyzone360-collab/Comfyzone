// ====================================================================
// REPORTS.JS - CETAK LAPORAN & DOWNLOAD EXCEL & DOWNLOAD PDF
// ComfyZone Lombok (Jl. Pesut - Ampenan)
// ====================================================================

function getReportDateString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getReportContentData(type) {
  const todayStr = new Date().toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  let title = "";
  let summaryHtml = "";
  let tableHtml = "";

  if (type === 'revenue') {
    const fin = getFilteredFinancialData();
    title = currentLang === 'id' 
      ? `LAPORAN PENDAPATAN (REVENUE) - ${fin.periodLabel.toUpperCase()}`
      : `REVENUE REPORT - ${fin.periodLabel.toUpperCase()}`;

    summaryHtml = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;background:#f0fdf4;padding:12px 16px;border-radius:8px;font-size:12px;border:1px solid #bbf7d0;">
        <div>
          <div><strong>Periode:</strong> ${fin.periodLabel}</div>
          <div style="color:#0f766e;margin-top:2px;"><strong>Total Transaksi:</strong> ${fin.revenueItems.length} transaksi</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;color:#15803d;text-transform:uppercase;font-weight:bold;">Total Revenue Periode Ini:</div>
          <div style="font-size:18px;font-weight:900;color:#0f766e;font-family:monospace;">Rp ${fin.totalRev.toLocaleString('id-ID')}</div>
        </div>
      </div>
    `;

    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0f766e;color:#ffffff;text-align:left;">
            <th style="padding:7px 9px;border:1px solid #cbd5e1;">Tanggal</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;">Kamar</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;">Nama Penghuni</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;">WhatsApp</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;">Jenis Transaksi</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:center;">Status</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Nominal (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${fin.revenueItems.length === 0 ? `
            <tr><td colspan="7" style="text-align:center;padding:20px;color:#94a3b8;">Tidak ada transaksi pemasukan pada periode ini.</td></tr>
          ` : fin.revenueItems.map(item => `
            <tr style="border-bottom:1px solid #e2e8f0;">
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.date}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;color:#0f766e;">Kamar ${item.room}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;">${item.name}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.phone || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.type}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:center;">
                <span style="display:inline-block;padding:2px 6px;border-radius:4px;font-size:10px;font-weight:bold;background:${item.status === 'LUNAS' ? '#dcfce7;color:#166534;' : '#fef3c7;color:#92400e;'}">
                  ${item.status}
                </span>
              </td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#0f766e;font-family:monospace;">
                Rp ${(item.paidAmount || item.amount).toLocaleString('id-ID')}
              </td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr style="background:#f8fafc;font-weight:bold;">
            <td colspan="6" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;font-size:12px;">TOTAL REVENUE:</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#0f766e;font-size:13px;font-family:monospace;">
              Rp ${fin.totalRev.toLocaleString('id-ID')}
            </td>
          </tr>
        </tfoot>
      </table>
    `;

  } else if (type === 'tenants' || type === 'rooms') {
    title = currentLang === 'id' ? "LAPORAN STATUS 26 KAMAR & PENGHUNI" : "26 ROOMS & TENANTS STATUS REPORT";
    const occupied = rooms.filter(r => r.status === "OCCUPIED" && r.tenant).length;
    const booked = rooms.filter(r => !(r.status === "OCCUPIED" && r.tenant) && Array.isArray(r.bookings) && r.bookings.length > 0).length;
    const vacant = rooms.length - occupied;
    const occRate = ((occupied / rooms.length) * 100).toFixed(1);

    summaryHtml = `
      <div style="display:flex;flex-wrap:wrap;gap:20px;margin-bottom:15px;background:#f1f5f9;padding:12px;border-radius:8px;font-size:12px;border:1px solid #e2e8f0;">
        <div><strong>Total Kamar:</strong> ${rooms.length}</div>
        <div><strong>Terhuni:</strong> <span style="color:#0f766e;font-weight:bold;">${occupied}</span></div>
        <div><strong>Akan Terhuni (Booking):</strong> <span style="color:#0369a1;font-weight:bold;">${booked}</span></div>
        <div><strong>Kosong:</strong> <span style="color:#64748b;font-weight:bold;">${vacant - booked}</span></div>
        <div><strong>Tingkat Okupansi:</strong> <span style="color:#0f766e;font-weight:bold;">${occRate}%</span></div>
      </div>
    `;

    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0f766e;color:#ffffff;text-align:left;">
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Kamar</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">Lantai</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Tipe</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">Tarif / Bln</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">Status</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Nama Penghuni / Booking</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">WhatsApp</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Mulai</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Jatuh Tempo</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">Deposit</th>
          </tr>
        </thead>
        <tbody>
          ${rooms.map(r => {
            const isOcc = r.status === "OCCUPIED" && r.tenant;
            const bookings = Array.isArray(r.bookings) ? r.bookings : [];
            const nextB = bookings.length > 0 ? bookings[0] : null;
            const statusText = isOcc ? 'Terhuni' : (nextB ? 'Akan Terhuni' : 'Kosong');
            const statusColor = isOcc ? '#0f766e' : (nextB ? '#0369a1' : '#94a3b8');
            const displayName = isOcc
              ? (nextB ? `${r.tenant.name} (Next: ${nextB.name})` : r.tenant.name)
              : (nextB ? `[Booking] ${nextB.name}` : '-');
            const displayPhone = isOcc ? (r.tenant.phone || '-') : (nextB ? (nextB.phone || '-') : '-');
            const displayStart = isOcc ? r.tenant.startDate : (nextB ? nextB.startDate : '-');
            const displayEnd = isOcc ? r.tenant.endDate : (nextB ? nextB.endDate : '-');
            const depAmt = isOcc ? Number(r.tenant.depositAmount || 0) : (nextB ? Number(nextB.depositAmount || 0) : 0);
            return `
              <tr style="border-bottom:1px solid #e2e8f0;background:${isOcc ? '#ffffff' : (nextB ? '#f0f9ff' : '#f8fafc')};">
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:bold;">Kamar ${r.number}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">Lt. ${r.floor}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${r.type}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">Rp ${(r.price || 0).toLocaleString('id-ID')}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;font-weight:bold;color:${statusColor};">
                  ${statusText}
                </td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:${(isOcc || nextB) ? 'bold' : 'normal'};">
                  ${displayName}
                </td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${displayPhone}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${displayStart}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:bold;color:${isOcc ? '#b91c1c' : '#64748b'};">
                  ${displayEnd}
                </td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;font-family:monospace;">
                  ${depAmt > 0 ? `Rp ${depAmt.toLocaleString('id-ID')}` : '-'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

  } else if (type === 'history') {
    title = currentLang === 'id' ? "LAPORAN RIWAYAT SEWA PENGHUNI" : "TENANT LEASE HISTORY REPORT";
    const totalPaidHist = history.reduce((sum, h) => {
      if (h.status === 'BOOKING') return sum;
      const amt = Number(h.paidAmount !== undefined ? h.paidAmount : (h.totalPayment || 0));
      return sum + amt;
    }, 0);

    summaryHtml = `
      <div style="display:flex;gap:20px;margin-bottom:15px;background:#f1f5f9;padding:12px;border-radius:8px;font-size:12px;border:1px solid #e2e8f0;">
        <div><strong>Total Catatan:</strong> ${history.length} Catatan</div>
        <div><strong>Total Sewa Masuk (Non-Booking):</strong> <span style="color:#0f766e;font-weight:bold;">Rp ${totalPaidHist.toLocaleString('id-ID')}</span></div>
      </div>
    `;

    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0f766e;color:#ffffff;text-align:left;">
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">ID Trx</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Kamar</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Nama Penghuni</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Kontak</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Tgl Mulai</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Jatuh Tempo</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">Durasi</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">Dibayar</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">Status</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Check-Out</th>
          </tr>
        </thead>
        <tbody>
          ${history.map(h => {
            const shownPaid = Number(h.paidAmount !== undefined ? h.paidAmount : (h.totalPayment || 0));
            return `
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-family:monospace;font-size:10px;">${h.trxId || '-'}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:bold;">Kamar ${h.roomNumber}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:bold;">${h.name}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${h.phone || '-'}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${h.startDate}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${h.endDate}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;">${h.durationMonths} Bln</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#0f766e;">Rp ${shownPaid.toLocaleString('id-ID')}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:center;font-weight:bold;">${h.status || 'AKTIF'}</td>
                <td style="padding:6px 8px;border:1px solid #cbd5e1;">${h.checkoutDate || '-'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

  } else if (type === 'expenses') {
    title = currentLang === 'id' ? "LAPORAN BIAYA OPERASIONAL KOST" : "OPERATING EXPENSES REPORT";
    const totalExp = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    summaryHtml = `
      <div style="display:flex;gap:20px;margin-bottom:15px;background:#fff1f2;padding:12px;border-radius:8px;font-size:12px;border:1px solid #fecdd3;">
        <div><strong>Total Catatan:</strong> ${expenses.length} Catatan</div>
        <div><strong>Total Pengeluaran:</strong> <span style="color:#e11d48;font-weight:bold;">Rp ${totalExp.toLocaleString('id-ID')}</span></div>
      </div>
    `;

    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#be123c;color:#ffffff;text-align:left;">
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Tanggal</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Kategori</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;">Keterangan</th>
            <th style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">Nominal (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${expenses.map(e => `
            <tr style="border-bottom:1px solid #e2e8f0;">
              <td style="padding:6px 8px;border:1px solid #cbd5e1;font-family:monospace;">${e.date}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:bold;">${e.category}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;">${e.note || '-'}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#be123c;">Rp ${Number(e.amount || 0).toLocaleString('id-ID')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  return { title, summaryHtml, tableHtml, todayStr };
}

// ================= CETAK LAPORAN (PRINT) =================
function printReport(type) {
  if (type === 'revenue' || type === 'deposits' || type === 'combined') {
    exportFinancialReport(type, 'print');
    return;
  }

  const { title, summaryHtml, tableHtml, todayStr } = getReportContentData(type);

  const reportDocHtml = `
    <!DOCTYPE html>
    <html lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>${title} - ComfyZone Lombok</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; margin: 20px; color: #1e293b; background: #ffffff; }
        .header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0f766e; padding-bottom: 12px; margin-bottom: 15px; }
        .header-title h2 { margin: 0; color: #0f766e; font-size: 20px; font-weight: 800; }
        .header-title p { margin: 2px 0 0; font-size: 11px; color: #64748b; }
        .doc-title { text-align: center; margin: 15px 0 10px; font-size: 15px; font-weight: bold; letter-spacing: 0.5px; }
        .meta { font-size: 11px; color: #64748b; margin-bottom: 15px; display: flex; justify-content: space-between; }
        .footer-sign { display: flex; justify-content: flex-end; margin-top: 35px; }
        .sign-box { text-align: center; width: 200px; font-size: 11px; }
        @media print {
          body { margin: 10mm; background: #ffffff !important; }
          button { display: none !important; }
          @page { size: auto; margin: 10mm; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/logo.png" style="width:45px;height:45px;object-fit:contain;" onerror="this.style.display='none'">
          <div class="header-title">
            <h2>ComfyZone Lombok</h2>
            <p>Jl. Pesut - Ampenan, Mataram, Lombok</p>
          </div>
        </div>
        <div style="text-align:right;font-size:11px;color:#64748b;">
          <div>Sistem Manajemen Kost</div>
          <div>ComfyZone Lombok 360</div>
        </div>
      </div>

      <div class="doc-title">${title}</div>
      <div class="meta">
        <span>Tanggal Cetak: <strong>${todayStr}</strong></span>
        <span>Dicetak Oleh: <strong>${currentUser ? currentUser.name : 'Pengelola'}</strong></span>
      </div>

      ${summaryHtml}
      ${tableHtml}

      <div class="footer-sign">
        <div class="sign-box">
          <p style="margin-bottom:50px;">Pengelola ComfyZone Lombok,</p>
          <p style="border-top:1px solid #94a3b8;padding-top:4px;font-weight:bold;">${currentUser ? currentUser.name : 'Administrator'}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  executeReportPrint(reportDocHtml, title);
}

// ================= DOWNLOAD PDF (DIRECT .PDF DOWNLOAD) =================
function exportPDF(type) {
  if (type === 'revenue' || type === 'deposits' || type === 'combined') {
    exportFinancialReport(type, 'pdf');
    return;
  }

  const dateStr = getReportDateString();
  const filename = `ComfyZoneLombok_${type}_${dateStr}`;
  const { title, summaryHtml, tableHtml, todayStr } = getReportContentData(type);

  const element = document.createElement("div");
  element.style.padding = "20px";
  element.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
  element.style.color = "#1e293b";
  element.style.background = "#ffffff";

  element.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #0f766e;padding-bottom:12px;margin-bottom:15px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="/logo.png" style="width:45px;height:45px;object-fit:contain;" crossorigin="anonymous">
        <div>
          <h2 style="margin:0;color:#0f766e;font-size:18px;font-weight:800;">ComfyZone Lombok</h2>
          <p style="margin:2px 0 0;font-size:11px;color:#64748b;">Jl. Pesut - Ampenan, Mataram, Lombok</p>
        </div>
      </div>
      <div style="text-align:right;font-size:10px;color:#64748b;">
        <div>Sistem Manajemen Kost</div>
        <div>ComfyZone Lombok 360</div>
      </div>
    </div>

    <div style="text-align:center;margin:15px 0 10px;font-size:14px;font-weight:bold;">${title}</div>
    <div style="font-size:10px;color:#64748b;margin-bottom:12px;display:flex;justify-content:space-between;">
      <span>Tanggal Cetak: <strong>${todayStr}</strong></span>
      <span>Dicetak Oleh: <strong>${currentUser ? currentUser.name : 'Pengelola'}</strong></span>
    </div>

    ${summaryHtml}
    ${tableHtml}

    <div style="display:flex;justify-content:flex-end;margin-top:30px;">
      <div style="text-align:center;width:180px;font-size:10px;">
        <p style="margin-bottom:45px;">Pengelola ComfyZone Lombok,</p>
        <p style="border-top:1px solid #94a3b8;padding-top:4px;font-weight:bold;">${currentUser ? currentUser.name : 'Administrator'}</p>
      </div>
    </div>
  `;

  document.body.appendChild(element);

  if (typeof html2pdf !== 'undefined') {
    const isLandscape = (type === 'tenants' || type === 'history');
    const opt = {
      margin: [8, 8, 8, 8],
      filename: `${filename}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: isLandscape ? 'landscape' : 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      document.body.removeChild(element);
    }).catch(err => {
      console.warn("PDF save failed, opening print window instead:", err);
      document.body.removeChild(element);
      printReport(type);
    });
  } else {
    document.body.removeChild(element);
    printReport(type);
  }
}

// ================= EXPORT DATA (EXCEL / XLSX & CSV & PDF DISPATCHER) =================
function exportData(type, format = 'excel') {
  if (type === 'revenue' || type === 'deposits' || type === 'combined') {
    exportFinancialReport(type, format);
    return;
  }

  if (format === 'pdf') {
    exportPDF(type);
    return;
  }
  if (format === 'print') {
    printReport(type);
    return;
  }

  const dateStr = getReportDateString();
  let filename = `ComfyZoneLombok_${type}_${dateStr}`;
  let wsData = [];
  let sheetName = "Data";

  if (type === 'tenants' || type === 'rooms') {
    sheetName = "Status_Kamar";
    filename = `ComfyZoneLombok_Kamar_${dateStr}`;
    wsData.push([
      "No Kamar", "Lantai", "Tipe Kamar", "Tarif/Bln (Rp)", "Status",
      "Nama Penghuni / Booking", "No WhatsApp", "Email", "No KTP/NIK",
      "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi (Bln)", "Deposit (Rp)", "Sisa Hari"
    ]);

    rooms.forEach(r => {
      const isOcc = r.status === "OCCUPIED" && r.tenant;
      const bookings = Array.isArray(r.bookings) ? r.bookings : [];
      const nextB = bookings.length > 0 ? bookings[0] : null;
      const target = isOcc ? r.tenant : nextB;
      const statusText = isOcc ? "Terhuni" : (nextB ? "Akan Terhuni" : "Kosong");
      const days = isOcc ? getDaysRemaining(r.tenant.endDate) : "";
      wsData.push([
        `Kamar ${r.number}`,
        Number(r.floor),
        r.type,
        Number(r.price || 0),
        statusText,
        target ? (isOcc && nextB ? `${target.name} (Next: ${nextB.name})` : target.name) : "",
        target ? target.phone : "",
        target ? target.email : "",
        target ? target.nik : "",
        target ? target.startDate : "",
        target ? target.endDate : "",
        target ? Number(target.durationMonths) : "",
        target ? Number(target.depositAmount || 0) : 0,
        days
      ]);
    });

  } else if (type === 'history') {
    sheetName = "Riwayat_Sewa";
    filename = `ComfyZoneLombok_Riwayat_${dateStr}`;
    wsData.push([
      "ID Transaksi", "No Kamar", "Nama Penghuni", "No WhatsApp", "Email", "No KTP/NIK",
      "Tgl Mulai", "Tgl Jatuh Tempo", "Durasi (Bln)", "Tarif/Bln (Rp)",
      "Total Sewa (Rp)", "Sudah Dibayar (Rp)", "Deposit (Rp)", "Tgl Check-In", "Status", "Tgl Check-Out", "Catatan"
    ]);

    history.forEach(h => {
      const paidVal = Number(h.paidAmount !== undefined ? h.paidAmount : (h.totalPayment || 0));
      wsData.push([
        h.trxId || "",
        `Kamar ${h.roomNumber}`,
        h.name || "",
        h.phone || "",
        h.email || "",
        h.nik || "",
        h.startDate || "",
        h.endDate || "",
        Number(h.durationMonths) || 1,
        Number(h.pricePerMonth) || 0,
        Number(h.totalPayment) || 0,
        paidVal,
        Number(h.depositAmount) || 0,
        h.checkinDate || "",
        h.status || "AKTIF",
        h.checkoutDate || "",
        h.notes || ""
      ]);
    });

  } else if (type === 'expenses') {
    sheetName = "Biaya_Operasional";
    filename = `ComfyZoneLombok_Operasional_${dateStr}`;
    wsData.push([
      "ID Biaya", "Tanggal", "Kategori", "Nominal (Rp)", "Keterangan"
    ]);

    expenses.forEach(e => {
      wsData.push([
        e.id || "",
        e.date || "",
        e.category || "",
        Number(e.amount) || 0,
        e.note || ""
      ]);
    });
  }

  if (typeof XLSX !== 'undefined' && format === 'excel') {
    try {
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.aoa_to_sheet(wsData);

      const colWidths = wsData[0].map((_, colIdx) => {
        let maxLen = 10;
        wsData.forEach(row => {
          const val = row[colIdx] ? String(row[colIdx]) : "";
          if (val.length > maxLen) maxLen = Math.min(val.length, 35);
        });
        return { wch: maxLen + 2 };
      });
      ws['!cols'] = colWidths;

      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      XLSX.writeFile(wb, `${filename}.xlsx`);
      return;
    } catch (err) {
      console.warn("SheetJS error, falling back to CSV:", err);
    }
  }

  downloadCSV(wsData, `${filename}.csv`);
}

function downloadCSV(rows, filename) {
  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => {
    return e.map(item => {
      let str = item === null || item === undefined ? "" : String(item);
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        str = `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(",");
  }).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ====================================================================
// DRILL-DOWN TRANSAKSI KEUANGAN & CETAK LAPORAN REVENUE / PENGELUARAN / KOMBINASI
// ====================================================================

function getActivePeriodRange() {
  const now = new Date();
  let start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  let end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  let label = `${now.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', { month: 'long', year: 'numeric' })} (${currentLang === 'id' ? 'Bulan Ini' : 'This Month'})`;

  if (typeof currentPeriod !== 'undefined') {
    if (currentPeriod === "today") {
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      label = currentLang === 'id' ? 'Hari Ini' : 'Today';
    } else if (currentPeriod === "7days") {
      start = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
      start.setHours(0, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      label = currentLang === 'id' ? '7 Hari Terakhir' : 'Last 7 Days';
    } else if (currentPeriod === "prev_month") {
      const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      start = new Date(prevDate.getFullYear(), prevDate.getMonth(), 1, 0, 0, 0, 0);
      end = new Date(prevDate.getFullYear(), prevDate.getMonth() + 1, 0, 23, 59, 59, 999);
      label = `${prevDate.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', { month: 'long', year: 'numeric' })} (${currentLang === 'id' ? 'Bulan Lalu' : 'Last Month'})`;
    } else if (currentPeriod === "year") {
      start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
      end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
      label = `${currentLang === 'id' ? 'Tahun' : 'Year'} ${now.getFullYear()}`;
    } else if (currentPeriod === "custom_range" && typeof customStartDate !== 'undefined' && typeof customEndDate !== 'undefined' && customStartDate && customEndDate) {
      const [sy, sm, sd] = customStartDate.split('-').map(Number);
      const [ey, em, ed] = customEndDate.split('-').map(Number);
      start = new Date(sy, sm - 1, sd, 0, 0, 0, 0);
      end = new Date(ey, em - 1, ed, 23, 59, 59, 999);
      label = `${customStartDate} s/d ${customEndDate}`;
    } else if (currentPeriod === "custom_month" && typeof selectedCustomMonth !== 'undefined' && selectedCustomMonth) {
      const [yStr, mStr] = selectedCustomMonth.split('-');
      const y = parseInt(yStr, 10);
      const m = parseInt(mStr, 10) - 1;
      start = new Date(y, m, 1, 0, 0, 0, 0);
      end = new Date(y, m + 1, 0, 23, 59, 59, 999);
      label = new Date(y, m, 1).toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', { month: 'long', year: 'numeric' });
    }
  }

  return { start, end, label };
}

function getFilteredFinancialData() {
  const { start, end, label } = getActivePeriodRange();
  const startTime = start.getTime();
  const endTime = end.getTime();

  const normDate = (dVal) => {
    if (!dVal) return "";
    return typeof normalizeDate === 'function' ? normalizeDate(dVal) : String(dVal).slice(0, 10);
  };

  const parseToTime = (dVal) => {
    if (!dVal) return 0;
    const norm = normDate(dVal);
    if (!norm) return 0;
    const parts = norm.split('-');
    if (parts.length === 3) {
      return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 12, 0, 0).getTime();
    }
    const d = new Date(dVal);
    return isNaN(d.getTime()) ? 0 : d.getTime();
  };

  const classifyPayment = (p) => {
    const cat = String(p.category || "").toLowerCase();
    const typeStr = String(p.type || "");
    if (cat === "dp_refund" || cat === "deposit_refund" || /pengembalian|refund/i.test(typeStr)) {
      return "refund";
    }
    if (cat === "forfeited_dp" || /dp hangus/i.test(typeStr)) {
      return "forfeited_dp";
    }
    if (cat === "deposit_claim" || /potongan deposit|klaim deposit/i.test(typeStr)) {
      return "deposit_claim";
    }
    if (cat === "deposit" || (/deposit/i.test(typeStr) && !/potongan|klaim|hangus/i.test(typeStr))) {
      return "deposit";
    }
    if (cat === "extension" || /perpanjangan/i.test(typeStr)) {
      return "extension";
    }
    return "rent";
  };

  // 1. KUMPULKAN KONTRAK SEWA YANG SUDAH CHECK-IN (Rooms Aktif & History Non-Booking/Non-Batal)
  //    Alokasi Revenue tetap dimasukkan ke bulan sewa masing-masing (startDate + i bulan),
  //    bukan ditarik ke bulan penerimaan kas/check-in, dan dibatasi sesuai nominal sudah dibayar (paidAmount).
  const leaseMap = new Map();
  const activeRoomStays = [];
  const tenantInfoByRoom = new Map();

  rooms.forEach(r => {
    const rNum = String(r.number).trim();
    if (r.status === "OCCUPIED" && r.tenant && r.tenant.checkedIn !== false) {
      const t = r.tenant;
      tenantInfoByRoom.set(rNum, t);
      const startNorm = normDate(t.startDate);
      const endNorm = normDate(t.endDate);
      const dur = Math.max(1, Number(t.durationMonths) || 1);
      const rate = Number(t.pricePerMonth) || Number(r.price) || (dur > 0 && Number(t.totalRent || 0) > 0 ? Math.round(Number(t.totalRent) / dur) : 0);
      const totalRent = Number(t.totalRent) || (rate * dur);
      const hasPaidField = t.paidAmount !== undefined && t.paidAmount !== null && t.paidAmount !== "";
      const paid = Math.max(0, Number(hasPaidField ? t.paidAmount : totalRent));
      const hasBalField = t.balance !== undefined && t.balance !== null && t.balance !== "";
      const bal = Number(hasBalField ? t.balance : Math.max(0, totalRent - paid));
      const key = t.trxId || `room-${rNum}-${startNorm}-${t.name}`;

      leaseMap.set(key, {
        trxId: t.trxId || key,
        roomNumber: rNum,
        name: t.name || "Penghuni",
        phone: t.phone || "",
        startDate: startNorm,
        endDate: endNorm,
        durationMonths: dur,
        pricePerMonth: rate,
        totalRent: totalRent,
        paidAmount: paid,
        balance: bal,
        paymentStatus: t.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"),
        paymentType: t.paymentType || (bal > 0 ? "Down Payment (DP)" : "Sewa Kamar"),
        paymentMethod: t.paymentMethod || "Transfer / Tunai",
        notes: t.notes || ""
      });

      activeRoomStays.push({
        roomNumber: rNum,
        nameLower: String(t.name || "").trim().toLowerCase(),
        startDate: startNorm,
        endDate: endNorm
      });
    }
  });

  history.forEach(h => {
    const st = String(h.status || "AKTIF").toUpperCase();
    // Booking belum check-in & booking dibatalkan tidak masuk perhitungan sewa reguler
    if (st === "BOOKING" || st === "DIBATALKAN" || h.checkedIn === false) return;

    const rNum = String(h.roomNumber || "").trim();
    const hStart = normDate(h.startDate);
    const hEnd = normDate(h.endDate);
    const hNameLower = String(h.name || "").trim().toLowerCase();
    const key = h.trxId || `room-${rNum}-${hStart}-${h.name}`;
    if (leaseMap.has(key)) return;

    // Hindari double-count baris AKTIF hasil perpanjangan (renew) yang rentangnya sudah tercakup di Rooms.tenant
    if (st === "AKTIF") {
      const coveredByActiveStay = activeRoomStays.some(stay =>
        stay.roomNumber === rNum &&
        stay.nameLower === hNameLower &&
        stay.startDate &&
        hStart &&
        hStart >= stay.startDate &&
        (!stay.endDate || hStart < stay.endDate)
      );
      if (coveredByActiveStay) return;
    }

    const dur = Math.max(1, Number(h.durationMonths) || 1);
    const total = Number(h.totalPayment) || 0;
    const rate = Number(h.pricePerMonth) || (dur > 0 && total > 0 ? Math.round(total / dur) : 0);
    const hasHistPaid = h.paidAmount !== undefined && h.paidAmount !== null && h.paidAmount !== "";
    const paid = Math.max(0, Number(hasHistPaid ? h.paidAmount : total));
    const hasHistBal = h.balance !== undefined && h.balance !== null && h.balance !== "";
    const bal = Number(hasHistBal ? h.balance : Math.max(0, total - paid));

    leaseMap.set(key, {
      trxId: key,
      roomNumber: rNum,
      name: h.name || "Penghuni",
      phone: h.phone || "",
      startDate: hStart,
      endDate: hEnd,
      durationMonths: dur,
      pricePerMonth: rate,
      totalRent: total || (rate * dur),
      paidAmount: paid,
      balance: bal,
      paymentStatus: h.paymentStatus || (bal > 0 ? "BELUM LUNAS" : "LUNAS"),
      paymentType: h.paymentType || (h.notes && h.notes.includes("Perpanjang") ? "Perpanjangan" : "Sewa Kamar"),
      paymentMethod: h.paymentMethod || "Transfer / Tunai",
      notes: h.notes || ""
    });
  });

  const now = new Date();
  const matchesActivePeriod = (mDate, mY, mM) => {
    if (typeof currentPeriod !== 'undefined') {
      if (currentPeriod === 'month') {
        return (mY === now.getFullYear() && mM === now.getMonth());
      } else if (currentPeriod === 'prev_month') {
        const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        return (mY === prev.getFullYear() && mM === prev.getMonth());
      } else if (currentPeriod === 'custom_month' && typeof selectedCustomMonth !== 'undefined' && selectedCustomMonth) {
        const [cy, cm] = selectedCustomMonth.split('-').map(Number);
        return (mY === cy && (mM + 1) === cm);
      } else if (currentPeriod === 'year') {
        return (mY === start.getFullYear());
      }
    }
    const t = mDate.getTime();
    return (t >= startTime && t <= endTime);
  };

  const revenueItems = [];

  leaseMap.forEach(lease => {
    if (!lease.startDate || lease.paidAmount <= 0) return;
    const parts = lease.startDate.split('-');
    if (parts.length < 3) return;
    const startY = parseInt(parts[0], 10);
    const startM = parseInt(parts[1], 10) - 1;
    const startD = parseInt(parts[2], 10);
    const dur = Math.max(1, Number(lease.durationMonths) || 1);
    const monthlyRate = Number(lease.pricePerMonth) || (dur > 0 && lease.totalRent > 0 ? Math.round(lease.totalRent / dur) : 0);

    let remainingPaid = Math.max(0, Number(lease.paidAmount) || 0);

    for (let i = 0; i < dur; i++) {
      if (remainingPaid <= 0) break;

      const targetFirst = new Date(startY, startM + i, 1, 12, 0, 0);
      const mY = targetFirst.getFullYear();
      const mM = targetFirst.getMonth();
      const maxDay = new Date(mY, mM + 1, 0).getDate();
      const clampedDay = Math.min(startD, maxDay);
      const mDate = new Date(mY, mM, clampedDay, 12, 0, 0);
      const mDateStr = `${mY}-${String(mM + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`;

      let monthPaid = 0;
      if (i === dur - 1 || monthlyRate <= 0) {
        const lastTarget = (monthlyRate > 0 && lease.totalRent > 0)
          ? Math.max(monthlyRate, lease.totalRent - monthlyRate * (dur - 1))
          : remainingPaid;
        monthPaid = (i === dur - 1 && lease.balance === 0 && remainingPaid >= lastTarget)
          ? remainingPaid
          : Math.min(remainingPaid, lastTarget);
      } else {
        monthPaid = Math.min(remainingPaid, monthlyRate);
      }

      remainingPaid = Math.max(0, remainingPaid - monthPaid);
      if (monthPaid <= 0) continue;

      if (matchesActivePeriod(mDate, mY, mM)) {
        const isPartialMonth = monthlyRate > 0 && monthPaid < monthlyRate;
        const typeLabel = dur > 1
          ? `Sewa Bulan ke-${i + 1} (${dur} Bln)`
          : (lease.paymentType || (isPartialMonth ? "Down Payment (DP)" : "Sewa Kamar"));
        const itemStatus = isPartialMonth
          ? "DP / CICILAN"
          : (lease.balance > 0 && i === dur - 1 ? "BELUM LUNAS" : (lease.paymentStatus || "LUNAS"));

        revenueItems.push({
          date: mDateStr,
          monthIndex: i + 1,
          totalDuration: dur,
          trxId: lease.trxId || "",
          room: lease.roomNumber,
          name: lease.name,
          phone: lease.phone,
          type: typeLabel,
          category: "rent",
          method: lease.paymentMethod || "Transfer / Tunai",
          amount: monthPaid,
          paidAmount: monthPaid,
          balance: lease.balance,
          status: itemStatus,
          contractPeriod: `${lease.startDate} s/d ${lease.endDate}`,
          notes: `Periode sewa: ${lease.startDate} s/d ${lease.endDate} (Bln ke-${i + 1} dari ${dur})`
        });
      }
    }
  });

  // 2. TAMBAHAN REVENUE NON-SEWA: DP Hangus (Batal Booking) & Klaim/Potongan Deposit (Check-Out)
  // Dilengkapi deduplikasi agar klik ganda tidak menggandakan nilai Revenue
  const coveredForfeitTrx = new Set();
  const coveredForfeitKeys = new Set();
  const seenSpecialPayMap = new Map();
  const duplicatePaymentIds = [];
  const payList = Array.isArray(payments) ? payments : [];
  payList.forEach(p => {
    if (!p || p.canceled === true) return;
    const amt = Number(p.amount || 0);
    if (amt <= 0) return;

    const pClass = classifyPayment(p);
    if (pClass !== "forfeited_dp" && pClass !== "deposit_claim") return;

    const rNum = String(p.roomNumber || "").trim();
    const tName = String(p.tenantName || "").trim();
    if (pClass === "forfeited_dp") {
      if (p.trxId) coveredForfeitTrx.add(String(p.trxId));
      coveredForfeitKeys.add(`${rNum}::${tName.toLowerCase()}`);
    }

    const effDate = normDate(p.effectiveDate || p.date);
    const parts = effDate.split('-');
    let matches = false;
    if (parts.length === 3) {
      const pY = parseInt(parts[0], 10);
      const pM = parseInt(parts[1], 10) - 1;
      const pD = parseInt(parts[2], 10);
      matches = matchesActivePeriod(new Date(pY, pM, pD, 12, 0, 0), pY, pM);
    } else {
      const t = parseToTime(effDate);
      matches = (t >= startTime && t <= endTime);
    }
    if (!matches) return;

    // Kunci deduplikasi untuk DP Hangus / Klaim Deposit identik di tanggal & nominal yang sama
    const dedupKey = `${pClass}::${rNum}::${tName.toLowerCase()}::${effDate}::${amt}`;
    if (seenSpecialPayMap.has(dedupKey)) {
      const existingItem = seenSpecialPayMap.get(dedupKey);
      existingItem.duplicateCount = (existingItem.duplicateCount || 1) + 1;
      if (p.id) {
        existingItem.duplicateIds.push(String(p.id));
        duplicatePaymentIds.push(String(p.id));
      }
      return;
    }

    const activeT = tenantInfoByRoom.get(rNum);
    const matchedHist = history.find(h => (p.trxId && h.trxId === p.trxId) || (String(h.roomNumber).trim() === rNum && h.name === tName));
    const phone = (activeT && activeT.name === tName ? activeT.phone : "") || (matchedHist ? matchedHist.phone : "");

    const revEntry = {
      paymentId: p.id ? String(p.id) : "",
      trxId: p.trxId ? String(p.trxId) : "",
      date: effDate,
      room: rNum,
      name: tName || "Penghuni",
      phone,
      type: p.type || (pClass === "forfeited_dp" ? "DP Hangus (Batal Booking)" : "Potongan Deposit"),
      category: pClass,
      method: p.method || "Transfer / Tunai",
      amount: amt,
      paidAmount: amt,
      status: pClass === "forfeited_dp" ? "DP HANGUS" : "KLAIM DEPOSIT",
      notes: p.notes || "",
      duplicateCount: 1,
      duplicateIds: []
    };
    seenSpecialPayMap.set(dedupKey, revEntry);
    revenueItems.push(revEntry);
  });

  // Fallback jika ada history DIBATALKAN yang memiliki dpForfeited tetapi belum ada entri di payments
  history.forEach(h => {
    if (String(h.status || "").toUpperCase() !== "DIBATALKAN") return;
    const forfeitAmt = Number(h.dpForfeited || 0);
    if (forfeitAmt <= 0) return;
    const rNum = String(h.roomNumber || "").trim();
    const hKey = `${rNum}::${String(h.name || "").trim().toLowerCase()}`;
    if ((h.trxId && coveredForfeitTrx.has(String(h.trxId))) || coveredForfeitKeys.has(hKey)) return;

    const effDate = normDate(h.checkoutDate || h.startDate);
    const parts = effDate.split('-');
    if (parts.length === 3) {
      const pY = parseInt(parts[0], 10);
      const pM = parseInt(parts[1], 10) - 1;
      const pD = parseInt(parts[2], 10);
      if (!matchesActivePeriod(new Date(pY, pM, pD, 12, 0, 0), pY, pM)) return;
    }

    revenueItems.push({
      date: effDate,
      room: rNum,
      name: h.name || "Penghuni",
      phone: h.phone || "",
      type: "DP Hangus (Batal Booking)",
      category: "forfeited_dp",
      method: "Transfer / Tunai",
      amount: forfeitAmt,
      paidAmount: forfeitAmt,
      status: "DP HANGUS",
      notes: h.notes || "DP Hangus pembatalan booking"
    });
  });

  revenueItems.sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  // 3. TITIPAN DANA (DP BOOKING BELUM CHECK-IN + UANG DEPOSIT JAMINAN) — BUKAN REVENUE
  const heldDepositItems = [];
  let totalHeldBookingDP = 0;
  let totalHeldDeposits = 0;

  rooms.forEach(r => {
    const rNum = String(r.number).trim();
    if (r.status === "OCCUPIED" && r.tenant) {
      const depAmt = Number(r.tenant.depositAmount || 0);
      if (depAmt > 0) {
        totalHeldDeposits += depAmt;
        heldDepositItems.push({
          date: normDate(r.tenant.checkinDate || r.tenant.startDate),
          room: rNum,
          name: r.tenant.name || "Penghuni",
          phone: r.tenant.phone || "",
          category: "Uang Deposit",
          note: r.tenant.depositNote || "Jaminan kamar / titipan sewa",
          amount: depAmt
        });
      }
    }
    const bookings = Array.isArray(r.bookings) ? r.bookings : [];
    bookings.forEach(b => {
      const bPaid = Number(b.paidAmount || 0);
      const bDep = Number(b.depositAmount || 0);
      if (bPaid > 0) {
        totalHeldBookingDP += bPaid;
        heldDepositItems.push({
          date: normDate(b.createdAt || b.startDate),
          room: rNum,
          name: b.name || "Calon Penghuni",
          phone: b.phone || "",
          category: "DP Booking (Belum Check-In)",
          note: `Rencana Check-In: ${b.startDate} s/d ${b.endDate}`,
          amount: bPaid
        });
      }
      if (bDep > 0) {
        totalHeldDeposits += bDep;
        heldDepositItems.push({
          date: normDate(b.createdAt || b.startDate),
          room: rNum,
          name: b.name || "Calon Penghuni",
          phone: b.phone || "",
          category: "Deposit Booking",
          note: b.depositNote || `Rencana Check-In: ${b.startDate}`,
          amount: bDep
        });
      }
    });
  });

  heldDepositItems.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const totalHeldFunds = totalHeldBookingDP + totalHeldDeposits;

  // 4. FILTER PENGELUARAN OPERASIONAL (Expenses) DALAM RENTANG AKTIF
  const expenseItems = expenses.filter(e => {
    if (!e.date) return false;
    const t = parseToTime(e.date);
    return t >= startTime && t <= endTime;
  }).map(e => ({
    date: e.date,
    category: e.category,
    amount: Number(e.amount || 0),
    note: e.note || "",
    recordedBy: e.recordedBy || "Admin"
  }));

  const totalRev = revenueItems.reduce((acc, r) => acc + (r.paidAmount || r.amount || 0), 0);
  const totalExp = expenseItems.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalRev - totalExp;

  return {
    periodLabel: label,
    startDate: start.toISOString().split("T")[0],
    endDate: end.toISOString().split("T")[0],
    revenueItems,
    heldDepositItems,
    expenseItems,
    totalRev,
    totalExp,
    netProfit,
    totalHeldBookingDP,
    totalHeldDeposits,
    totalHeldFunds,
    duplicatePaymentIds
  };
}

let activeDrilldownCategory = "revenue";

function switchDrilldownCategory(category) {
  openFinancialDrilldown(category);
}

function openFinancialDrilldown(category = "revenue") {
  activeDrilldownCategory = category;
  const modal = document.getElementById("financial-drilldown-modal");
  if (!modal) {
    console.warn("financial-drilldown-modal not found in DOM");
    return;
  }

  const data = getFilteredFinancialData();
  const titleEl = document.getElementById("drilldown-modal-title");
  const periodBadge = document.getElementById("drilldown-modal-period");
  const totalBox = document.getElementById("drilldown-total-box");
  const tableContainer = document.getElementById("drilldown-table-container");

  // Highlight tombol tab kategori aktif di modal
  ['revenue', 'deposits', 'expenses', 'combined'].forEach(c => {
    const tabBtn = document.getElementById(`drilldown-tab-${c}`);
    if (tabBtn) {
      if (c === category) {
        tabBtn.className = "shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-800 text-white shadow-xs";
      } else {
        tabBtn.className = "shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200 transition";
      }
    }
  });

  if (periodBadge) periodBadge.innerText = `Periode: ${data.periodLabel}`;

  if (category === "revenue") {
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-rupiah-sign text-emerald-600 mr-2"></i> ${currentLang === 'id' ? 'Rincian Transaksi Pemasukan (Revenue)' : 'Revenue Transaction Details'}`;
    if (totalBox) {
      totalBox.innerHTML = `
        <div class="bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
          <div>
            <span class="text-slate-500 font-semibold block">${currentLang === 'id' ? 'Total Pemasukan Periode Ini (Alokasi Bulan Sewa):' : 'Total Period Revenue:'}</span>
            <span class="text-xs text-emerald-700 font-medium">${data.revenueItems.length} ${currentLang === 'id' ? 'transaksi' : 'transactions'}</span>
            ${data.totalHeldFunds > 0 ? `
              <div class="text-[11px] text-sky-800 mt-1">
                <i class="fa-solid fa-vault mr-1"></i> Catatan: Titipan DP Booking & Deposit <strong>Rp ${data.totalHeldFunds.toLocaleString('id-ID')}</strong> belum/tidak dihitung sebagai Revenue.
              </div>
            ` : ''}
            ${data.duplicatePaymentIds && data.duplicatePaymentIds.length > 0 ? `
              <div class="text-[11px] text-amber-900 bg-amber-100 border border-amber-300 rounded-lg px-2 py-1 mt-1.5 flex flex-wrap items-center gap-2">
                <span><i class="fa-solid fa-triangle-exclamation text-amber-700 mr-1"></i> Ditemukan <strong>${data.duplicatePaymentIds.length}</strong> data duplikat DP Hangus/Klaim Deposit (otomatis tidak dihitung ganda).</span>
                ${!(typeof isReadOnlyUser === 'function' && isReadOnlyUser()) ? `
                  <button type="button" onclick="cleanDuplicatePayments()" class="px-2 py-0.5 bg-amber-700 hover:bg-amber-800 text-white rounded font-bold text-[10px] transition">
                    <i class="fa-solid fa-broom mr-1"></i>Bersihkan Duplikat
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
          <div class="text-right self-end sm:self-auto">
            <span class="text-xl font-black text-emerald-700 font-mono">Rp ${data.totalRev.toLocaleString('id-ID')}</span>
          </div>
        </div>
      `;
    }

    const canEditRev = !(typeof isReadOnlyUser === 'function' && isReadOnlyUser());
    if (data.revenueItems.length === 0) {
      tableContainer.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">${currentLang === 'id' ? 'Tidak ada transaksi pemasukan pada periode ini.' : 'No revenue records in this period.'}</div>`;
    } else {
      tableContainer.innerHTML = `
        <table class="w-full min-w-[680px] text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b whitespace-nowrap">
              <th class="p-2.5">Tanggal</th>
              <th class="p-2.5">Kamar</th>
              <th class="p-2.5">Nama Penghuni</th>
              <th class="p-2.5">Jenis Pembayaran</th>
              <th class="p-2.5 text-center">Status</th>
              <th class="p-2.5 text-right">Nominal</th>
              ${canEditRev ? '<th class="p-2.5 text-center">Aksi</th>' : ''}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${data.revenueItems.map(item => {
              const safeRoom = String(item.room || '').replace(/'/g, "\\'");
              const safeName = String(item.name || '').replace(/'/g, "\\'");
              const safeTrx = String(item.trxId || '').replace(/'/g, "\\'");
              const safePayId = String(item.paymentId || '').replace(/'/g, "\\'");
              const isEditablePayment = Boolean(item.paymentId && (item.category === 'forfeited_dp' || item.category === 'deposit_claim'));
              return `
                <tr class="hover:bg-slate-50">
                  <td class="p-2.5 font-mono text-slate-500 whitespace-nowrap">${item.date}</td>
                  <td class="p-2.5 font-bold text-slate-800 whitespace-nowrap">Kamar ${item.room}</td>
                  <td class="p-2.5 font-semibold text-slate-800 whitespace-nowrap">
                    ${item.name}
                    ${item.duplicateCount > 1 ? `<span class="ml-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold" title="Ada baris duplikat di sheet Payments (${item.duplicateCount}x), hanya dihitung 1x">${item.duplicateCount}x duplikat</span>` : ''}
                  </td>
                  <td class="p-2.5 text-slate-600">${item.type}</td>
                  <td class="p-2.5 text-center whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.status === 'LUNAS' ? 'bg-emerald-100 text-emerald-800' : (item.status === 'DP HANGUS' || item.status === 'KLAIM DEPOSIT' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800')}">
                      ${item.status}
                    </span>
                  </td>
                  <td class="p-2.5 text-right font-mono font-bold text-emerald-600 whitespace-nowrap">Rp ${(item.paidAmount || item.amount).toLocaleString('id-ID')}</td>
                  ${canEditRev ? `
                    <td class="p-2.5 text-center whitespace-nowrap">
                      ${isEditablePayment ? `
                        <button type="button" onclick="openEditPaymentModal('${safePayId}')" class="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded text-[10px] font-bold mr-1" title="Edit transaksi ini">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button type="button" onclick="deletePaymentRecord('${safePayId}')" class="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] font-bold" title="Hapus transaksi ini">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      ` : `
                        <button type="button" onclick="jumpToEditHistory('${safeTrx}', '${safeRoom}', '${safeName}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded text-[10px] font-bold" title="Edit melalui tab Riwayat">
                          <i class="fa-solid fa-clock-rotate-left mr-0.5"></i> Edit
                        </button>
                      `}
                    </td>
                  ` : ''}
                </tr>
              `;
            }).join('')}
          </tbody>
          <tfoot>
            <tr class="bg-slate-50 font-black border-t-2 whitespace-nowrap">
              <td colspan="5" class="p-2.5 text-right">TOTAL:</td>
              <td class="p-2.5 text-right font-mono text-emerald-700 text-sm">Rp ${data.totalRev.toLocaleString('id-ID')}</td>
              ${canEditRev ? '<td></td>' : ''}
            </tr>
          </tfoot>
        </table>
      `;
    }

  } else if (category === "deposits") {
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-vault text-sky-600 mr-2"></i> ${currentLang === 'id' ? 'Titipan DP Booking & Uang Deposit Jaminan' : 'Held Booking DP & Security Deposits'}`;
    if (totalBox) {
      totalBox.innerHTML = `
        <div class="bg-sky-50 border border-sky-200 p-3 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
          <div>
            <span class="text-sky-900 font-bold block">Total Dana Titipan Aktif (Bukan Revenue):</span>
            <span class="text-[11px] text-sky-700">DP Booking: Rp ${data.totalHeldBookingDP.toLocaleString('id-ID')} • Deposit Jaminan: Rp ${data.totalHeldDeposits.toLocaleString('id-ID')}</span>
          </div>
          <div class="text-right self-end sm:self-auto">
            <span class="text-xl font-black text-sky-800 font-mono">Rp ${data.totalHeldFunds.toLocaleString('id-ID')}</span>
          </div>
        </div>
      `;
    }

    if (data.heldDepositItems.length === 0) {
      tableContainer.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">${currentLang === 'id' ? 'Tidak ada titipan DP Booking maupun Uang Deposit aktif saat ini.' : 'No held booking DP or deposits right now.'}</div>`;
    } else {
      tableContainer.innerHTML = `
        <table class="w-full min-w-[620px] text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b whitespace-nowrap">
              <th class="p-2.5">Tanggal</th>
              <th class="p-2.5">Kamar</th>
              <th class="p-2.5">Nama</th>
              <th class="p-2.5">Kategori Titipan</th>
              <th class="p-2.5">Keterangan</th>
              <th class="p-2.5 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${data.heldDepositItems.map(item => `
              <tr class="hover:bg-slate-50">
                <td class="p-2.5 font-mono text-slate-500 whitespace-nowrap">${item.date || '-'}</td>
                <td class="p-2.5 font-bold text-slate-800 whitespace-nowrap">Kamar ${item.room}</td>
                <td class="p-2.5 font-semibold text-slate-800 whitespace-nowrap">${item.name}</td>
                <td class="p-2.5 whitespace-nowrap">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.category.includes('Booking') ? 'bg-sky-100 text-sky-800' : 'bg-indigo-100 text-indigo-800'}">
                    ${item.category}
                  </span>
                </td>
                <td class="p-2.5 text-slate-600">${item.note || '-'}</td>
                <td class="p-2.5 text-right font-mono font-bold text-sky-700 whitespace-nowrap">Rp ${item.amount.toLocaleString('id-ID')}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr class="bg-slate-50 font-black border-t-2 whitespace-nowrap">
              <td colspan="5" class="p-2.5 text-right">TOTAL DANA TITIPAN:</td>
              <td class="p-2.5 text-right font-mono text-sky-800 text-sm">Rp ${data.totalHeldFunds.toLocaleString('id-ID')}</td>
            </tr>
          </tfoot>
        </table>
      `;
    }

  } else if (category === "expenses") {
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-arrow-trend-down text-rose-600 mr-2"></i> ${currentLang === 'id' ? 'Rincian Pengeluaran Operasional' : 'Operating Expenses Details'}`;
    if (totalBox) {
      totalBox.innerHTML = `
        <div class="bg-rose-50 border border-rose-200 p-3 rounded-xl flex justify-between items-center text-xs">
          <div>
            <span class="text-slate-500 font-semibold block">${currentLang === 'id' ? 'Total Pengeluaran Periode Ini:' : 'Total Period Expenses:'}</span>
            <span class="text-xs text-rose-700 font-medium">${data.expenseItems.length} ${currentLang === 'id' ? 'catatan' : 'records'}</span>
          </div>
          <div class="text-right">
            <span class="text-xl font-black text-rose-600 font-mono">Rp ${data.totalExp.toLocaleString('id-ID')}</span>
          </div>
        </div>
      `;
    }

    if (data.expenseItems.length === 0) {
      tableContainer.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">${currentLang === 'id' ? 'Tidak ada catatan pengeluaran pada periode ini.' : 'No expenses records in this period.'}</div>`;
    } else {
      tableContainer.innerHTML = `
        <table class="w-full min-w-[540px] text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b whitespace-nowrap">
              <th class="p-2.5">Tanggal</th>
              <th class="p-2.5">Kategori</th>
              <th class="p-2.5">Keterangan</th>
              <th class="p-2.5">Dicatat Oleh</th>
              <th class="p-2.5 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${data.expenseItems.map(item => `
              <tr class="hover:bg-slate-50">
                <td class="p-2.5 font-mono text-slate-500 whitespace-nowrap">${item.date}</td>
                <td class="p-2.5 font-bold text-slate-800 whitespace-nowrap">${item.category}</td>
                <td class="p-2.5 text-slate-600">${item.note || '-'}</td>
                <td class="p-2.5 text-slate-500 whitespace-nowrap">${item.recordedBy || '-'}</td>
                <td class="p-2.5 text-right font-mono font-bold text-rose-600 whitespace-nowrap">Rp ${item.amount.toLocaleString('id-ID')}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr class="bg-slate-50 font-black border-t-2 whitespace-nowrap">
              <td colspan="4" class="p-2.5 text-right">TOTAL:</td>
              <td class="p-2.5 text-right font-mono text-rose-700 text-sm">Rp ${data.totalExp.toLocaleString('id-ID')}</td>
            </tr>
          </tfoot>
        </table>
      `;
    }

  } else if (category === "combined") {
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-scale-balanced text-teal-800 mr-2"></i> ${currentLang === 'id' ? 'Rincian Arus Kas & Laba Bersih (Kombinasi)' : 'Cash Flow & Net Profit Details'}`;
    if (totalBox) {
      totalBox.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div class="bg-emerald-50 border border-emerald-200 px-3 py-2 sm:p-2.5 rounded-lg flex items-center justify-between sm:block sm:text-center">
            <span class="text-slate-500 block text-[11px] font-semibold">Total Revenue</span>
            <strong class="text-emerald-700 font-mono text-sm whitespace-nowrap">Rp ${data.totalRev.toLocaleString('id-ID')}</strong>
          </div>
          <div class="bg-rose-50 border border-rose-200 px-3 py-2 sm:p-2.5 rounded-lg flex items-center justify-between sm:block sm:text-center">
            <span class="text-slate-500 block text-[11px] font-semibold">Total Operasional</span>
            <strong class="text-rose-600 font-mono text-sm whitespace-nowrap">Rp ${data.totalExp.toLocaleString('id-ID')}</strong>
          </div>
          <div class="bg-teal-50 border border-teal-200 px-3 py-2 sm:p-2.5 rounded-lg flex items-center justify-between sm:block sm:text-center">
            <span class="text-slate-500 block text-[11px] font-semibold">Laba Bersih (Net)</span>
            <strong class="font-mono text-sm whitespace-nowrap ${data.netProfit >= 0 ? 'text-teal-800' : 'text-rose-600'}">Rp ${data.netProfit.toLocaleString('id-ID')}</strong>
          </div>
        </div>
      `;
    }

    const combinedLedger = [
      ...data.revenueItems.map(r => ({ date: r.date, type: 'IN', title: `[Kamar ${r.room}] ${r.name}`, note: r.type, inAmount: r.paidAmount || r.amount, outAmount: 0 })),
      ...data.expenseItems.map(e => ({ date: e.date, type: 'OUT', title: e.category, note: e.note || '-', inAmount: 0, outAmount: e.amount }))
    ].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    if (combinedLedger.length === 0) {
      tableContainer.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">${currentLang === 'id' ? 'Tidak ada arus kas pada periode ini.' : 'No cash flow records in this period.'}</div>`;
    } else {
      tableContainer.innerHTML = `
        <table class="w-full min-w-[620px] text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b whitespace-nowrap">
              <th class="p-2.5">Tanggal</th>
              <th class="p-2.5">Tipe</th>
              <th class="p-2.5">Uraian / Transaksi</th>
              <th class="p-2.5 text-right text-emerald-700">Masuk (Rp)</th>
              <th class="p-2.5 text-right text-rose-600">Keluar (Rp)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${combinedLedger.map(item => `
              <tr class="hover:bg-slate-50">
                <td class="p-2.5 font-mono text-slate-500 whitespace-nowrap">${item.date}</td>
                <td class="p-2.5 whitespace-nowrap">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.type === 'IN' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                    ${item.type === 'IN' ? 'Pemasukan' : 'Pengeluaran'}
                  </span>
                </td>
                <td class="p-2.5">
                  <div class="font-bold text-slate-800">${item.title}</div>
                  <div class="text-[10px] text-slate-400">${item.note}</div>
                </td>
                <td class="p-2.5 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                  ${item.inAmount > 0 ? `Rp ${item.inAmount.toLocaleString('id-ID')}` : '-'}
                </td>
                <td class="p-2.5 text-right font-mono font-bold text-rose-600 whitespace-nowrap">
                  ${item.outAmount > 0 ? `Rp ${item.outAmount.toLocaleString('id-ID')}` : '-'}
                </td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr class="bg-slate-100 font-black border-t-2 whitespace-nowrap">
              <td colspan="3" class="p-2.5 text-right">TOTAL:</td>
              <td class="p-2.5 text-right font-mono text-emerald-700">Rp ${data.totalRev.toLocaleString('id-ID')}</td>
              <td class="p-2.5 text-right font-mono text-rose-600">Rp ${data.totalExp.toLocaleString('id-ID')}</td>
            </tr>
            <tr class="bg-teal-50/50 font-black border-t whitespace-nowrap">
              <td colspan="3" class="p-2.5 text-right text-teal-900">LABA BERSIH (NET):</td>
              <td colspan="2" class="p-2.5 text-right font-mono text-base ${data.netProfit >= 0 ? 'text-teal-800' : 'text-rose-600'}">
                Rp ${data.netProfit.toLocaleString('id-ID')}
              </td>
            </tr>
          </tfoot>
        </table>
      `;
    }
  }

  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function closeFinancialDrilldownModal() {
  const modal = document.getElementById("financial-drilldown-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

// ================= CETAK / UNDUH LAPORAN KEUANGAN FLEKSIBEL =================
function exportFinancialReport(category = activeDrilldownCategory, format = 'print') {
  const data = getFilteredFinancialData();
  const dateStr = getReportDateString();
  let title = "";
  let filename = `ComfyZoneLombok_${category}_${dateStr}`;
  let summaryHtml = "";
  let tableHtml = "";

  if (category === "revenue") {
    title = `LAPORAN PENDAPATAN (REVENUE) - ${data.periodLabel.toUpperCase()}`;
    summaryHtml = `
      <div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:12px;border-radius:8px;margin-bottom:15px;font-size:12px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div><strong>Periode:</strong> ${data.periodLabel} (${data.revenueItems.length} Transaksi)</div>
          <div style="color:#15803d;font-size:11px;margin-top:2px;">Revenue dialokasikan ke masing-masing bulan sewa (hanya untuk penghuni check-in, sesuai nominal terbayar)</div>
          ${data.totalHeldFunds > 0 ? `<div style="color:#0369a1;font-size:11px;margin-top:2px;">Titipan DP Booking & Deposit aktif: Rp ${data.totalHeldFunds.toLocaleString('id-ID')} (belum/tidak masuk Revenue)</div>` : ''}
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;text-transform:uppercase;color:#15803d;font-weight:bold;">Total Revenue Periode Ini:</div>
          <span style="color:#0f766e;font-weight:900;font-size:16px;font-family:monospace;">Rp ${data.totalRev.toLocaleString('id-ID')}</span>
        </div>
      </div>
    `;
    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0f766e;color:#ffffff;">
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Tanggal</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Kamar</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Nama Penghuni</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">WhatsApp</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Jenis Transaksi</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:center;">Status</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Nominal (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${data.revenueItems.length === 0 ? `
            <tr><td colspan="7" style="text-align:center;padding:20px;color:#94a3b8;">Tidak ada catatan transaksi pada periode ini.</td></tr>
          ` : data.revenueItems.map(item => `
            <tr>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.date}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;color:#0f766e;">Kamar ${item.room}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;">${item.name}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.phone || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.type}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:center;">
                <span style="display:inline-block;padding:2px 6px;border-radius:4px;font-size:10px;font-weight:bold;background:${item.status === 'LUNAS' ? '#dcfce7;color:#166534;' : '#fef3c7;color:#92400e;'}">
                  ${item.status}
                </span>
              </td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#0f766e;font-family:monospace;">
                Rp ${(item.paidAmount || item.amount).toLocaleString('id-ID')}
              </td>
            </tr>
          `).join('')}
          <tr style="background:#f1f5f9;font-weight:bold;">
            <td colspan="6" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;font-size:12px;">TOTAL REVENUE:</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#0f766e;font-size:13px;font-family:monospace;">Rp ${data.totalRev.toLocaleString('id-ID')}</td>
          </tr>
        </tbody>
      </table>
    `;

  } else if (category === "deposits") {
    title = `LAPORAN TITIPAN DP BOOKING & DEPOSIT JAMINAN`;
    summaryHtml = `
      <div style="background:#f0f9ff;border:1px solid #bae6fd;padding:12px;border-radius:8px;margin-bottom:15px;font-size:12px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div><strong>Total Item Titipan:</strong> ${data.heldDepositItems.length} Catatan</div>
          <div style="color:#0369a1;font-size:11px;margin-top:2px;">DP Booking: Rp ${data.totalHeldBookingDP.toLocaleString('id-ID')} • Deposit Jaminan: Rp ${data.totalHeldDeposits.toLocaleString('id-ID')}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;text-transform:uppercase;color:#0369a1;font-weight:bold;">Total Dana Titipan:</div>
          <span style="color:#0369a1;font-weight:900;font-size:16px;font-family:monospace;">Rp ${data.totalHeldFunds.toLocaleString('id-ID')}</span>
        </div>
      </div>
    `;
    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0369a1;color:#ffffff;">
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Tanggal</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Kamar</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Nama</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Kategori</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Keterangan</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Nominal (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${data.heldDepositItems.length === 0 ? `
            <tr><td colspan="6" style="text-align:center;padding:20px;color:#94a3b8;">Tidak ada titipan DP Booking maupun Uang Deposit aktif.</td></tr>
          ` : data.heldDepositItems.map(item => `
            <tr>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.date || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;">Kamar ${item.room}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;">${item.name}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.category}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.note || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#0369a1;font-family:monospace;">Rp ${item.amount.toLocaleString('id-ID')}</td>
            </tr>
          `).join('')}
          <tr style="background:#f1f5f9;font-weight:bold;">
            <td colspan="5" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;font-size:12px;">TOTAL DANA TITIPAN:</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#0369a1;font-size:13px;font-family:monospace;">Rp ${data.totalHeldFunds.toLocaleString('id-ID')}</td>
          </tr>
        </tbody>
      </table>
    `;

  } else if (category === "expenses") {
    title = `LAPORAN BIAYA OPERASIONAL - ${data.periodLabel.toUpperCase()}`;
    summaryHtml = `
      <div style="background:#fff1f2;border:1px solid #fecdd3;padding:12px;border-radius:8px;margin-bottom:15px;font-size:12px;display:flex;justify-content:space-between;align-items:center;">
        <div><strong>Periode:</strong> ${data.periodLabel} (${data.expenseItems.length} Catatan)</div>
        <div style="text-align:right;">
          <div style="font-size:10px;text-transform:uppercase;color:#be123c;font-weight:bold;">Total Operasional:</div>
          <span style="color:#e11d48;font-weight:900;font-size:16px;font-family:monospace;">Rp ${data.totalExp.toLocaleString('id-ID')}</span>
        </div>
      </div>
    `;
    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#be123c;color:#ffffff;">
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Tanggal</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Kategori</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Keterangan</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Dicatat Oleh</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Nominal (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${data.expenseItems.map(item => `
            <tr>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.date}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-weight:bold;">${item.category}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.note || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.recordedBy || '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#be123c;font-family:monospace;">Rp ${item.amount.toLocaleString('id-ID')}</td>
            </tr>
          `).join('')}
          <tr style="background:#f1f5f9;font-weight:bold;">
            <td colspan="4" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;font-size:12px;">TOTAL BIAYA:</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#be123c;font-size:13px;font-family:monospace;">Rp ${data.totalExp.toLocaleString('id-ID')}</td>
          </tr>
        </tbody>
      </table>
    `;

  } else if (category === "combined") {
    title = `LAPORAN ARUS KAS & LABA BERSIH - ${data.periodLabel.toUpperCase()}`;
    summaryHtml = `
      <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:8px;margin-bottom:15px;font-size:12px;display:flex;justify-content:space-around;">
        <div>Total Revenue: <strong style="color:#0f766e;font-family:monospace;">Rp ${data.totalRev.toLocaleString('id-ID')}</strong></div>
        <div>Total Pengeluaran: <strong style="color:#be123c;font-family:monospace;">Rp ${data.totalExp.toLocaleString('id-ID')}</strong></div>
        <div>Laba Bersih: <strong style="color:${data.netProfit >= 0 ? '#0f766e' : '#be123c'};font-size:13px;font-family:monospace;">Rp ${data.netProfit.toLocaleString('id-ID')}</strong></div>
      </div>
    `;

    const combinedLedger = [
      ...data.revenueItems.map(r => ({ date: r.date, type: 'Pemasukan', desc: `[Kamar ${r.room}] ${r.name}`, inAmount: r.paidAmount || r.amount, outAmount: 0 })),
      ...data.expenseItems.map(e => ({ date: e.date, type: 'Pengeluaran', desc: `${e.category} - ${e.note || ''}`, inAmount: 0, outAmount: e.amount }))
    ].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    tableHtml = `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#0f766e;color:#ffffff;">
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Tanggal</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:center;">Jenis</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:left;">Uraian Transaksi</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Masuk (Rp)</th>
            <th style="padding:7px 9px;border:1px solid #cbd5e1;text-align:right;">Keluar (Rp)</th>
          </tr>
        </thead>
        <tbody>
          ${combinedLedger.map(item => `
            <tr>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;font-family:monospace;">${item.date}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:center;font-weight:bold;color:${item.type === 'Pemasukan' ? '#0f766e' : '#be123c'};">${item.type}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;">${item.desc}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#0f766e;font-family:monospace;">${item.inAmount > 0 ? `Rp ${item.inAmount.toLocaleString('id-ID')}` : '-'}</td>
              <td style="padding:6px 9px;border:1px solid #cbd5e1;text-align:right;font-weight:bold;color:#be123c;font-family:monospace;">${item.outAmount > 0 ? `Rp ${item.outAmount.toLocaleString('id-ID')}` : '-'}</td>
            </tr>
          `).join('')}
          <tr style="background:#f1f5f9;font-weight:bold;">
            <td colspan="3" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;font-size:12px;">TOTAL:</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#0f766e;font-family:monospace;">Rp ${data.totalRev.toLocaleString('id-ID')}</td>
            <td style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#be123c;font-family:monospace;">Rp ${data.totalExp.toLocaleString('id-ID')}</td>
          </tr>
          <tr style="background:#f0fdf4;font-weight:bold;">
            <td colspan="3" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:#0f766e;font-size:12px;">LABA BERSIH (NET):</td>
            <td colspan="2" style="padding:8px 9px;border:1px solid #cbd5e1;text-align:right;color:${data.netProfit >= 0 ? '#0f766e' : '#be123c'};font-size:13px;font-family:monospace;">Rp ${data.netProfit.toLocaleString('id-ID')}</td>
          </tr>
        </tbody>
      </table>
    `;
  }

  // Handle format EXCEL
  if (format === 'excel') {
    showSyncToast(currentLang === 'id' ? "Menyiapkan file Excel..." : "Preparing Excel file...");
    let wsData = [];
    let sheetName = category.toUpperCase();

    if (category === "revenue") {
      wsData.push(["LAPORAN REVENUE (PEMASUKAN) - COMFYZONE LOMBOK"]);
      wsData.push([`Periode: ${data.periodLabel}`]);
      wsData.push([`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`]);
      wsData.push([]);
      wsData.push(["Tanggal", "Kamar", "Nama Penghuni", "WhatsApp", "Jenis Pembayaran", "Status", "Nominal (Rp)"]);
      data.revenueItems.forEach(r => {
        wsData.push([r.date, `Kamar ${r.room}`, r.name, r.phone || "", r.type, r.status, Number(r.paidAmount || r.amount)]);
      });
      wsData.push([]);
      wsData.push(["TOTAL REVENUE", "", "", "", "", "", Number(data.totalRev)]);
    } else if (category === "deposits") {
      wsData.push(["LAPORAN TITIPAN DP BOOKING & DEPOSIT JAMINAN - COMFYZONE LOMBOK"]);
      wsData.push([`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`]);
      wsData.push([]);
      wsData.push([]);
      wsData.push(["Tanggal", "Kamar", "Nama", "Kategori Titipan", "Keterangan", "Nominal (Rp)"]);
      data.heldDepositItems.forEach(d => {
        wsData.push([d.date || "", `Kamar ${d.room}`, d.name, d.category, d.note || "", Number(d.amount)]);
      });
      wsData.push([]);
      wsData.push(["TOTAL DANA TITIPAN", "", "", "", "", Number(data.totalHeldFunds)]);
    } else if (category === "expenses") {
      wsData.push(["LAPORAN BIAYA OPERASIONAL - COMFYZONE LOMBOK"]);
      wsData.push([`Periode: ${data.periodLabel}`]);
      wsData.push([`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`]);
      wsData.push([]);
      wsData.push(["Tanggal", "Kategori", "Keterangan", "Dicatat Oleh", "Nominal (Rp)"]);
      data.expenseItems.forEach(e => {
        wsData.push([e.date, e.category, e.note, e.recordedBy, Number(e.amount)]);
      });
      wsData.push([]);
      wsData.push(["TOTAL OPERASIONAL", "", "", "", Number(data.totalExp)]);
    } else {
      wsData.push(["LAPORAN ARUS KAS & LABA BERSIH - COMFYZONE LOMBOK"]);
      wsData.push([`Periode: ${data.periodLabel}`]);
      wsData.push([`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`]);
      wsData.push([]);
      wsData.push(["Tanggal", "Jenis", "Uraian Transaksi", "Masuk (Rp)", "Keluar (Rp)"]);
      const combinedLedger = [
        ...data.revenueItems.map(r => ({ date: r.date, type: 'Pemasukan', desc: `[Kamar ${r.room}] ${r.name}`, inAmount: r.paidAmount || r.amount, outAmount: 0 })),
        ...data.expenseItems.map(e => ({ date: e.date, type: 'Pengeluaran', desc: `${e.category} - ${e.note || ''}`, inAmount: 0, outAmount: e.amount }))
      ].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      combinedLedger.forEach(item => {
        wsData.push([item.date, item.type, item.desc, item.inAmount, item.outAmount]);
      });
      wsData.push([]);
      wsData.push(["TOTAL PEMASUKAN", "", "", Number(data.totalRev), ""]);
      wsData.push(["TOTAL PENGELUARAN", "", "", "", Number(data.totalExp)]);
      wsData.push(["LABA BERSIH (NET)", "", "", Number(data.netProfit), ""]);
    }

    if (typeof XLSX !== 'undefined') {
      try {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(wsData);

        if (wsData.length > 0 && Array.isArray(wsData[0])) {
          const colWidths = wsData[4] ? wsData[4].map((_, colIdx) => {
            let maxLen = 10;
            wsData.forEach(row => {
              const val = row[colIdx] ? String(row[colIdx]) : "";
              if (val.length > maxLen) maxLen = Math.min(val.length, 36);
            });
            return { wch: maxLen + 2 };
          }) : [];
          if (colWidths.length > 0) ws['!cols'] = colWidths;
        }

        XLSX.utils.book_append_sheet(wb, ws, sheetName);
        XLSX.writeFile(wb, `${filename}.xlsx`);
        showSyncToast(currentLang === 'id' ? "Laporan Excel berhasil diunduh!" : "Excel report downloaded!");
        return;
      } catch (e) {
        console.warn("XLSX error, falling back to CSV:", e);
      }
    }
    downloadCSV(wsData, `${filename}.csv`);
    showSyncToast(currentLang === 'id' ? "Laporan CSV berhasil diunduh!" : "CSV report downloaded!");
    return;
  }

  // HTML Dokumen Lengkap untuk Print & PDF
  const todayStr = new Date().toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  const reportDocumentHtml = `
    <!DOCTYPE html>
    <html lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>${title} - ComfyZone Lombok</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; margin: 20px; color: #1e293b; background: #ffffff; }
        .header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0f766e; padding-bottom: 12px; margin-bottom: 15px; }
        .header-title h2 { margin: 0; color: #0f766e; font-size: 20px; font-weight: 800; }
        .header-title p { margin: 2px 0 0; font-size: 11px; color: #64748b; }
        .doc-title { text-align: center; margin: 15px 0 10px; font-size: 15px; font-weight: bold; letter-spacing: 0.5px; }
        .meta { font-size: 11px; color: #64748b; margin-bottom: 15px; display: flex; justify-content: space-between; }
        .footer-sign { display: flex; justify-content: flex-end; margin-top: 35px; }
        .sign-box { text-align: center; width: 200px; font-size: 11px; }
        .print-btn-bar { display: flex; justify-content: center; margin-bottom: 20px; }
        .print-btn { background: #0f766e; color: #ffffff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; font-size: 13px; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .print-btn:hover { background: #115e59; }
        @media print {
          body { margin: 10mm; background: #ffffff !important; }
          .print-btn-bar, button { display: none !important; }
          @page { size: auto; margin: 10mm; }
        }
      </style>
    </head>
    <body>
      <div class="print-btn-bar">
        <button class="print-btn" onclick="window.print()">🖨️ Cetak Dokumen Ini (Print)</button>
      </div>

      <div class="header">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/logo.png" style="width:48px;height:48px;object-fit:contain;" onerror="this.style.display='none'">
          <div class="header-title">
            <h2>ComfyZone Lombok</h2>
            <p>Jl. Pesut - Ampenan, Mataram, Lombok</p>
          </div>
        </div>
        <div style="text-align:right;font-size:11px;color:#64748b;">
          <div>Laporan Keuangan Resmi</div>
          <div>ComfyZone Lombok 360</div>
        </div>
      </div>

      <div class="doc-title">${title}</div>
      <div class="meta">
        <span>Periode: <strong>${data.periodLabel}</strong></span>
        <span>Tanggal Cetak: <strong>${todayStr}</strong></span>
      </div>

      ${summaryHtml}
      ${tableHtml}

      <div class="footer-sign">
        <div class="sign-box">
          <p style="margin-bottom:50px;">Pengelola ComfyZone Lombok,</p>
          <p style="border-top:1px solid #94a3b8;padding-top:4px;font-weight:bold;">${currentUser ? currentUser.name : 'Administrator'}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  // Handle format PDF
  if (format === 'pdf') {
    showSyncToast(currentLang === 'id' ? "Menyiapkan file PDF..." : "Generating PDF...");

    const element = document.createElement("div");
    element.style.padding = "20px";
    element.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
    element.style.color = "#1e293b";
    element.style.background = "#ffffff";
    element.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #0f766e;padding-bottom:12px;margin-bottom:15px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="/logo.png" style="width:45px;height:45px;object-fit:contain;" onerror="this.style.display='none'">
          <div>
            <h2 style="margin:0;color:#0f766e;font-size:18px;font-weight:800;">ComfyZone Lombok</h2>
            <p style="margin:2px 0 0;font-size:11px;color:#64748b;">Jl. Pesut - Ampenan, Mataram, Lombok</p>
          </div>
        </div>
        <div style="text-align:right;font-size:10px;color:#64748b;">
          <div>Laporan Keuangan Resmi</div>
          <div>ComfyZone Lombok 360</div>
        </div>
      </div>

      <div style="text-align:center;margin:15px 0 10px;font-size:14px;font-weight:bold;">${title}</div>
      <div style="font-size:10px;color:#64748b;margin-bottom:12px;display:flex;justify-content:space-between;">
        <span>Periode: <strong>${data.periodLabel}</strong></span>
        <span>Dicetak Oleh: <strong>${currentUser ? currentUser.name : 'Pengelola'}</strong></span>
      </div>

      ${summaryHtml}
      ${tableHtml}

      <div style="display:flex;justify-content:flex-end;margin-top:30px;">
        <div style="text-align:center;width:180px;font-size:10px;">
          <p style="margin-bottom:45px;">Pengelola ComfyZone Lombok,</p>
          <p style="border-top:1px solid #94a3b8;padding-top:4px;font-weight:bold;">${currentUser ? currentUser.name : 'Administrator'}</p>
        </div>
      </div>
    `;

    document.body.appendChild(element);

    if (typeof html2pdf !== 'undefined') {
      const opt = {
        margin: [8, 8, 8, 8],
        filename: `${filename}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: false, allowTaint: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(element).save().then(() => {
        if (element.parentNode) element.parentNode.removeChild(element);
        showSyncToast(currentLang === 'id' ? "File PDF berhasil diunduh!" : "PDF downloaded successfully!");
      }).catch(err => {
        console.warn("html2pdf failed, falling back to print dialog:", err);
        if (element.parentNode) element.parentNode.removeChild(element);
        executeReportPrint(reportDocumentHtml, title);
      });
    } else {
      if (element.parentNode) element.parentNode.removeChild(element);
      executeReportPrint(reportDocumentHtml, title);
    }
    return;
  }

  // Handle format PRINT
  executeReportPrint(reportDocumentHtml, title);
}

// ================= FUNGSI PRINT REPORT HANDAL (KEBAL DARI POPUP BLOCKER) =================
function executeReportPrint(htmlContent, title) {
  // Metode 1: Coba window.open (standar browser untuk membuka dialog print)
  let printWin = null;
  try {
    printWin = window.open('', '_blank', 'width=950,height=750,top=40,left=40');
  } catch (e) {
    console.warn("window.open failed or blocked:", e);
  }

  if (printWin && !printWin.closed) {
    try {
      printWin.document.open();
      printWin.document.write(htmlContent);
      printWin.document.close();

      setTimeout(() => {
        try {
          printWin.focus();
          printWin.print();
        } catch (e) {
          console.warn("Popup print call error:", e);
        }
      }, 350);
      return;
    } catch (err) {
      console.warn("Failed writing to print window:", err);
    }
  }

  // Metode 2 (Fallback Kebal Popup Blocker): Modal Pratinjau Cetak Dalam Halaman
  openInPagePrintModal(htmlContent, title);
}

// ================= MODAL PRATINJAU CETAK DALAM HALAMAN (FALLBACK POPUP BLOCKER) =================
function openInPagePrintModal(htmlContent, title) {
  let modal = document.getElementById("inpage-print-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "inpage-print-preview-modal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-content" style="max-width: 850px; max-height: 92vh; display: flex; flex-direction: column;">
        <div class="flex justify-between items-center pb-3 border-b mb-3">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-print text-teal-800 text-lg"></i>
            <h3 class="text-base font-bold text-slate-800" id="inpage-print-title">Pratinjau Cetak Laporan</h3>
          </div>
          <button type="button" onclick="closeInPagePrintModal()" class="text-slate-400 hover:text-slate-600">
            <i class="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div id="inpage-print-body" class="flex-1 overflow-x-auto overflow-y-auto table-scroll-x border rounded-xl p-4 bg-white shadow-inner mb-4"></div>

        <div class="pt-3 border-t flex justify-end gap-2">
          <button type="button" onclick="closeInPagePrintModal()" class="px-4 py-2 border rounded-lg text-xs font-semibold hover:bg-slate-50">
            Batal
          </button>
          <button type="button" onclick="triggerInPagePrint()" class="px-5 py-2 bg-teal-800 hover:bg-teal-900 text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center gap-1.5">
            <i class="fa-solid fa-print"></i> <span>Cetak Sekarang (Print)</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const titleEl = document.getElementById("inpage-print-title");
  if (titleEl) titleEl.innerText = title || "Pratinjau Cetak Laporan";

  const bodyEl = document.getElementById("inpage-print-body");
  if (bodyEl) {
    // Ambil isi dokumen di dalam tag <body>
    let cleanBody = htmlContent;
    const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
      cleanBody = bodyMatch[1];
    }
    bodyEl.innerHTML = cleanBody;
  }

  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

function closeInPagePrintModal() {
  const modal = document.getElementById("inpage-print-preview-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function triggerInPagePrint() {
  const bodyEl = document.getElementById("inpage-print-body");
  if (!bodyEl) return;

  // Cetak langsung lewat iframe temporer yang terpasang di DOM secara visible saat print
  let printFrame = document.getElementById("comfyzone-visible-print-frame");
  if (!printFrame) {
    printFrame = document.createElement("iframe");
    printFrame.id = "comfyzone-visible-print-frame";
    printFrame.style.position = "fixed";
    printFrame.style.right = "-9999px";
    printFrame.style.bottom = "-9999px";
    printFrame.style.width = "800px";
    printFrame.style.height = "1000px";
    printFrame.style.border = "none";
    document.body.appendChild(printFrame);
  }

  const doc = printFrame.contentWindow.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Laporan - ComfyZone Lombok</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; margin: 15mm; color: #1e293b; background: #ffffff; }
        .header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0f766e; padding-bottom: 12px; margin-bottom: 15px; }
        .header-title h2 { margin: 0; color: #0f766e; font-size: 20px; font-weight: 800; }
        .header-title p { margin: 2px 0 0; font-size: 11px; color: #64748b; }
        .doc-title { text-align: center; margin: 15px 0 10px; font-size: 15px; font-weight: bold; }
        .meta { font-size: 11px; color: #64748b; margin-bottom: 15px; display: flex; justify-content: space-between; }
        .footer-sign { display: flex; justify-content: flex-end; margin-top: 35px; }
        .sign-box { text-align: center; width: 200px; font-size: 11px; }
        .print-btn-bar { display: none !important; }
        @media print {
          body { margin: 10mm; background: #ffffff !important; }
          button { display: none !important; }
          @page { size: auto; margin: 10mm; }
        }
      </style>
    </head>
    <body>
      ${bodyEl.innerHTML}
    </body>
    </html>
  `);
  doc.close();

  setTimeout(() => {
    try {
      printFrame.contentWindow.focus();
      printFrame.contentWindow.print();
    } catch (e) {
      console.warn("Print error:", e);
      window.print();
    }
  }, 400);
}

// Pastikan fungsi-fungsi tersedia di window scope global
window.printReport = printReport;
window.exportPDF = exportPDF;
window.exportData = exportData;
window.exportFinancialReport = exportFinancialReport;
window.openFinancialDrilldown = openFinancialDrilldown;
window.closeFinancialDrilldownModal = closeFinancialDrilldownModal;
window.switchDrilldownCategory = switchDrilldownCategory;
window.openInPagePrintModal = openInPagePrintModal;
window.closeInPagePrintModal = closeInPagePrintModal;
window.triggerInPagePrint = triggerInPagePrint;
