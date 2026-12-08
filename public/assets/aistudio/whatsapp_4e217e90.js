// ====================================================================
// WHATSAPP.JS - PENGINGAT JATUH TEMPO & KUITANSI VIA WHATSAPP RESMI
// ====================================================================

function cleanWhatsAppPhone(phoneStr) {
  if (!phoneStr) return "";
  let clean = String(phoneStr).replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) {
    clean = "62" + clean.substring(1);
  } else if (clean.startsWith("8")) {
    clean = "62" + clean;
  }
  return clean;
}

function generateWhatsAppReminderText(room, tenant) {
  if (!room || !tenant) return "";
  const days = getDaysRemaining(tenant.endDate);
  const rate = Number(tenant.pricePerMonth || room.price || 0).toLocaleString("id-ID");

  if (currentLang === "en") {
    let urgency = `will be due in ${days} day(s)`;
    if (days === 0) urgency = "is due TODAY";
    if (days < 0) urgency = `is OVERDUE by ${Math.abs(days)} day(s)`;

    return `Hello ${tenant.name},

Warm greetings from *ComfyZone Kost Management* (Jl. Pesut - Ampenan) 🏢✨

Friendly reminder regarding your room lease:
📍 *Room:* ${room.number} (${room.type} - Floor ${room.floor})
📅 *Due Date:* ${tenant.endDate} (${urgency})
💰 *Monthly Rate:* Rp ${rate}

Please let us know if you would like to renew your stay or have other plans.

Thank you very much for staying with us! 🙏`;
  }

  // Indonesian message template
  let urgency = `jatuh tempo dalam ${days} hari ke depan`;
  if (days === 1) urgency = "jatuh tempo BESOK";
  if (days === 0) urgency = "jatuh tempo HARI INI";
  if (days < 0) urgency = `telah MELEWATI jatuh tempo (terlambat ${Math.abs(days)} hari)`;

  return `Halo Kak *${tenant.name}*,

Salam hangat dari Pengelola *Kost ComfyZone* (Jl. Pesut - Ampenan) 🏢✨

Mengingatkan masa sewa kamar Anda:
📍 *Kamar:* ${room.number} (${room.type} - Lantai ${room.floor})
📅 *Jatuh Tempo:* ${tenant.endDate} (${urgency})
💵 *Tarif Sewa:* Rp ${rate} / bulan

Mohon konfirmasi kesediaan untuk melanjutkan perpanjangan sewa atau konfirmasi jadwal lainnya ya Kak.

Pembayaran dapat ditransfer ke rekening pengelola atau tunai di tempat.
Terima kasih banyak atas kerjasamanya! 🙏`;
}

function generateWhatsAppPaymentReminderText(room, tenant) {
  if (!room || !tenant) return "";
  const totalRent = Number(tenant.totalRent || (Number(tenant.pricePerMonth) * Number(tenant.durationMonths)) || 0);
  const paid = Number(tenant.paidAmount || 0);
  const balance = Number(tenant.balance !== undefined ? tenant.balance : Math.max(0, totalRent - paid));

  if (currentLang === "en") {
    return `Hello ${tenant.name},

Warm greetings from *ComfyZone Kost Management* (Jl. Pesut - Ampenan) 🏢✨

Friendly reminder regarding the remaining rent balance for your room:
📍 *Room:* ${room.number} (${room.type} - Floor ${room.floor})
💰 *Total Rent:* Rp ${totalRent.toLocaleString('id-ID')}
💵 *Down Payment (Paid):* Rp ${paid.toLocaleString('id-ID')}
⚠️ *Remaining Balance:* Rp ${balance.toLocaleString('id-ID')}
📅 *Due Date:* ${tenant.endDate}

Kindly arrange the settlement payment at your convenience.
Bank transfer and on-site cash payments are welcome.

Thank you very much for your cooperation! 🙏`;
  }

  return `Halo Kak *${tenant.name}*,

Salam hangat dari Pengelola *Kost ComfyZone* (Jl. Pesut - Ampenan) 🏢✨

Mengingatkan perihal sisa tagihan sewa kamar Anda:
📍 *Kamar:* ${room.number} (${room.type} - Lantai ${room.floor})
💰 *Total Biaya Sewa:* Rp ${totalRent.toLocaleString('id-ID')}
💵 *DP / Sudah Dibayar:* Rp ${paid.toLocaleString('id-ID')}
⚠️ *Sisa Tagihan Belum Lunas:* *Rp ${balance.toLocaleString('id-ID')}*
📅 *Masa Sewa s/d:* ${tenant.endDate}

Mohon konfirmasi dan kesediaannya untuk pelunasan sisa sewa tersebut ya Kak.
Pembayaran dapat ditransfer ke rekening pengelola atau tunai di tempat.

Terima kasih banyak atas kerjasamanya! 🙏`;
}

function sendWhatsAppPaymentReminder(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) {
    alert(currentLang === "id" ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }
  const cleanPhone = cleanWhatsAppPhone(room.tenant.phone);
  const text = generateWhatsAppPaymentReminderText(room, room.tenant);
  if (cleanPhone && cleanPhone.length >= 9) {
    executeWhatsAppSend(cleanPhone, text);
  } else {
    openWhatsAppModal(room, room.tenant, cleanPhone, room.tenant.phone);
    const textInput = document.getElementById("wa-modal-text");
    if (textInput) textInput.value = text;
    updateWALinkHref();
  }
}

let activeWARoomNum = null;

function sendWhatsAppReminder(roomNum) {
  const room = rooms.find(r => String(r.number).trim() === String(roomNum).trim());
  if (!room || !room.tenant) {
    alert(currentLang === "id" ? "Data penghuni tidak ditemukan!" : "Tenant data not found!");
    return;
  }

  activeWARoomNum = String(roomNum);
  const tenant = room.tenant;
  const rawPhone = tenant.phone || "";
  const cleanPhone = cleanWhatsAppPhone(rawPhone);

  // Jika nomor sudah valid (minimal 9 digit), langsung buka WhatsApp secara native
  if (cleanPhone && cleanPhone.length >= 9) {
    const text = generateWhatsAppReminderText(room, tenant);
    executeWhatsAppSend(cleanPhone, text);
    return;
  }

  // Jika nomor belum valid atau belum diisi, buka modal agar pengelola bisa mengetik nomornya
  openWhatsAppModal(room, tenant, cleanPhone, rawPhone);
}

function openWhatsAppModal(room, tenant, cleanPhone, rawPhone = "") {
  const modal = document.getElementById("whatsapp-modal");
  if (!modal) {
    const text = generateWhatsAppReminderText(room, tenant);
    executeWhatsAppSend(cleanPhone, text);
    return;
  }

  const recipientEl = document.getElementById("wa-modal-recipient");
  const phoneInput = document.getElementById("wa-modal-phone");
  const textInput = document.getElementById("wa-modal-text");
  const warningEl = document.getElementById("wa-phone-warning");

  if (recipientEl) recipientEl.innerText = `${tenant.name} (Kamar ${room.number} - ${room.type})`;
  if (phoneInput) {
    phoneInput.value = cleanPhone || rawPhone || "";
  }
  if (textInput) {
    textInput.value = generateWhatsAppReminderText(room, tenant);
  }

  if (warningEl) {
    if (!cleanPhone || cleanPhone.length < 9) {
      warningEl.classList.remove("hidden");
    } else {
      warningEl.classList.add("hidden");
    }
  }

  updateWALinkHref();

  modal.classList.remove("hidden");
  modal.style.display = "flex";

  if (!cleanPhone || cleanPhone.length < 9) {
    setTimeout(() => { if (phoneInput) phoneInput.focus(); }, 150);
  }
}

function openWhatsAppReceiptModal(room, tenant, cleanPhone, rawPhone, receiptText) {
  const modal = document.getElementById("whatsapp-modal");
  if (!modal) {
    executeWhatsAppSend(cleanPhone, receiptText);
    return;
  }

  activeWARoomNum = String(room.number);
  const recipientEl = document.getElementById("wa-modal-recipient");
  const phoneInput = document.getElementById("wa-modal-phone");
  const textInput = document.getElementById("wa-modal-text");
  const warningEl = document.getElementById("wa-phone-warning");

  if (recipientEl) recipientEl.innerText = `Kuitansi: ${tenant.name} (Kamar ${room.number})`;
  if (phoneInput) {
    phoneInput.value = cleanPhone || rawPhone || "";
  }
  if (textInput) {
    textInput.value = receiptText;
  }

  if (warningEl) {
    if (!cleanPhone || cleanPhone.length < 9) {
      warningEl.classList.remove("hidden");
    } else {
      warningEl.classList.add("hidden");
    }
  }

  updateWALinkHref();

  modal.classList.remove("hidden");
  modal.style.display = "flex";

  if (!cleanPhone || cleanPhone.length < 9) {
    setTimeout(() => { if (phoneInput) phoneInput.focus(); }, 150);
  } else {
    executeWhatsAppSend(cleanPhone, receiptText);
  }
}

function closeWhatsAppModal() {
  const modal = document.getElementById("whatsapp-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
  activeWARoomNum = null;
}

function handleWAPhoneInput() {
  const phoneInput = document.getElementById("wa-modal-phone");
  const warningEl = document.getElementById("wa-phone-warning");
  if (!phoneInput) return;

  const clean = cleanWhatsAppPhone(phoneInput.value);
  if (warningEl) {
    if (!clean || clean.length < 9) {
      warningEl.classList.remove("hidden");
    } else {
      warningEl.classList.add("hidden");
    }
  }

  updateWALinkHref();
}

function updateWALinkHref() {
  const phoneInput = document.getElementById("wa-modal-phone");
  const textInput = document.getElementById("wa-modal-text");
  const linkBtn = document.getElementById("wa-direct-send-btn");
  if (!phoneInput || !textInput || !linkBtn) return;

  const rawPhone = phoneInput.value.trim();
  const clean = cleanWhatsAppPhone(rawPhone);
  const text = textInput.value.trim();
  const encodedText = encodeURIComponent(text);

  if (clean && clean.length >= 9) {
    linkBtn.href = `https://api.whatsapp.com/send?phone=${clean}&text=${encodedText}`;
    linkBtn.classList.remove("opacity-50", "pointer-events-none");
  } else {
    linkBtn.href = "javascript:void(0);";
    linkBtn.classList.add("opacity-50", "pointer-events-none");
  }
}

function onWhatsAppLinkClicked(e) {
  const phoneInput = document.getElementById("wa-modal-phone");
  if (!phoneInput) return;

  const rawPhone = phoneInput.value.trim();
  const clean = cleanWhatsAppPhone(rawPhone);

  if (!clean || clean.length < 9) {
    e.preventDefault();
    alert(currentLang === 'id' 
      ? "Harap masukkan nomor WhatsApp yang valid (contoh: 08123456789 atau 628123456789)!" 
      : "Please enter a valid WhatsApp number (e.g. 08123456789 or 628123456789)!");
    phoneInput.focus();
    return;
  }

  // Simpan nomor telepon yang baru di kamar
  if (activeWARoomNum) {
    const roomIndex = rooms.findIndex(r => String(r.number).trim() === activeWARoomNum);
    if (roomIndex !== -1 && rooms[roomIndex].tenant) {
      rooms[roomIndex].tenant.phone = rawPhone;
      safeSet("comfyzone_master_rooms", rooms);
    }
  }

  setTimeout(() => {
    closeWhatsAppModal();
  }, 400);
}

function copyWAMessage() {
  const textInput = document.getElementById("wa-modal-text");
  if (!textInput) return;

  navigator.clipboard.writeText(textInput.value).then(() => {
    alert(currentLang === 'id' ? "Pesan WhatsApp berhasil disalin ke clipboard!" : "WhatsApp message copied to clipboard!");
  }).catch(() => {
    textInput.select();
    document.execCommand("copy");
    alert(currentLang === 'id' ? "Pesan WhatsApp disalin!" : "Message copied!");
  });
}

function executeWhatsAppSend(cleanPhone, messageText) {
  if (!cleanPhone || cleanPhone.length < 9) {
    alert(currentLang === 'id' ? "Nomor WhatsApp belum lengkap/valid." : "WhatsApp number is invalid.");
    return;
  }
  const encodedText = encodeURIComponent(messageText);
  const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedText}`;

  // Metode anchor click yang kebal dari popup blocker
  const a = document.createElement("a");
  a.href = waUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    try { document.body.removeChild(a); } catch (e) {}
  }, 500);
}
