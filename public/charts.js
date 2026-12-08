// ====================================================================
// CHARTS.JS - GRAFIK DONAT SVG & BATANG MANDIRI COMFYZONE LOMBOK
// ====================================================================

function renderCharts(revenue, expense, profit, occupied, vacant) {
  const totalKamar = occupied + vacant || 26;
  const persentaseTerisi = Math.round((occupied / totalKamar) * 100);

  // 1. GRAFIK DONAT SVG MURNI (OKUPANSI)
  const occWrapper = document.getElementById("occupancy-chart-wrapper");
  if (occWrapper) {
    const circumference = 251.2;
    const strokeDash = (persentaseTerisi / 100) * circumference;
    occWrapper.innerHTML = `
      <div class="relative w-36 h-36 flex items-center justify-center">
        <svg class="w-full h-full transform -rotate-90 drop-shadow-sm" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#e2e8f0" stroke-width="13" />
          <circle cx="50" cy="50" r="40" fill="transparent" stroke="#0d9488" stroke-width="13"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${circumference - strokeDash}"
            stroke-linecap="round"
            class="transition-all duration-700 ease-out" />
        </svg>
        <div class="absolute flex flex-col items-center justify-center text-center">
          <span class="text-3xl font-black text-slate-800 leading-none tracking-tight">${persentaseTerisi}%</span>
          <span class="text-[10px] text-teal-700 mt-1 font-bold tracking-wider uppercase">${currentLang === 'id' ? 'Terisi' : 'Occupied'}</span>
        </div>
      </div>
      <div class="flex items-center gap-5 mt-5 text-xs font-semibold">
        <div class="flex items-center gap-1.5">
          <span class="w-3 h-3 rounded-full bg-teal-600 inline-block shadow-sm"></span>
          <span>${currentLang === 'id' ? 'Terhuni' : 'Occupied'}: <strong class="text-slate-800">${occupied}</strong></span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="w-3 h-3 rounded-full bg-slate-300 inline-block shadow-sm"></span>
          <span>${currentLang === 'id' ? 'Kosong' : 'Vacant'}: <strong class="text-slate-800">${vacant}</strong></span>
        </div>
      </div>
    `;
  }

  // 2. GRAFIK BATANG KEUANGAN DINAMIS
  const finWrapper = document.getElementById("finance-chart-wrapper");
  if (finWrapper) {
    const maxVal = Math.max(revenue, expense, Math.abs(profit), 100000);
    const rH = Math.max(10, Math.round((revenue / maxVal) * 100));
    const eH = Math.max(10, Math.round((expense / maxVal) * 100));
    const pH = Math.max(10, Math.round((Math.max(0, profit) / maxVal) * 100));

    finWrapper.innerHTML = `
      <div class="w-full flex-1 flex items-end justify-around gap-6 px-4 pb-2 border-b border-slate-200">
        <div class="flex-1 flex flex-col items-center h-full justify-end group">
          <span class="text-[11px] font-bold text-emerald-700 mb-1.5 font-mono">Rp ${(revenue / 1000).toLocaleString('id-ID')}k</span>
          <div class="w-full max-w-[54px] bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg shadow-sm transition-all duration-500 hover:brightness-105" style="height: ${rH}%;"></div>
        </div>
        <div class="flex-1 flex flex-col items-center h-full justify-end group">
          <span class="text-[11px] font-bold text-rose-600 mb-1.5 font-mono">Rp ${(expense / 1000).toLocaleString('id-ID')}k</span>
          <div class="w-full max-w-[54px] bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-lg shadow-sm transition-all duration-500 hover:brightness-105" style="height: ${eH}%;"></div>
        </div>
        <div class="flex-1 flex flex-col items-center h-full justify-end group">
          <span class="text-[11px] font-bold ${profit >= 0 ? 'text-teal-700' : 'text-rose-700'} mb-1.5 font-mono">Rp ${(profit / 1000).toLocaleString('id-ID')}k</span>
          <div class="w-full max-w-[54px] ${profit >= 0 ? 'bg-gradient-to-t from-teal-700 to-teal-500' : 'bg-gradient-to-t from-rose-700 to-rose-500'} rounded-t-lg shadow-sm transition-all duration-500 hover:brightness-105" style="height: ${pH}%;"></div>
        </div>
      </div>
      <div class="flex justify-around text-center text-xs font-semibold text-slate-600 mt-2.5">
        <div class="flex-1 text-emerald-700 font-bold">Revenue</div>
        <div class="flex-1 text-rose-600 font-bold">${currentLang === 'id' ? 'Biaya Ops' : 'Expenses'}</div>
        <div class="flex-1 ${profit >= 0 ? 'text-teal-700' : 'text-rose-700'} font-bold">${currentLang === 'id' ? 'Laba Bersih' : 'Net Profit'}</div>
      </div>
    `;
  }
}
