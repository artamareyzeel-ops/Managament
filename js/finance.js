// ============================================================================
// MODUL KEUANGAN & TABUNGAN BERSAMA v9
// COUPLE DREAM VAULT + DREAM JAR + JOURNEY TRACK + SPLIT BAR + CHIBI MODAL
// ============================================================================

let expenseChart = null;
let lastSavedTx = null;
let isSubmittingTx = false;
let isBalanceHidden = localStorage.getItem('ourFutureHideBalance') === 'true';

function formatMaskedRp(num) {
  return isBalanceHidden ? 'Rp •••••••' : formatRp(num);
}

function toggleHideBalance() {
  isBalanceHidden = !isBalanceHidden;
  localStorage.setItem('ourFutureHideBalance', String(isBalanceHidden));
  renderFinance();
  showToast(isBalanceHidden ? '🙈 Saldo disembunyikan' : '👁️ Saldo ditampilkan');
}


// ================= CHECKLIST PERSIAPAN IMPIAN (v10) =================

const openChecklistTargetIds = new Set();

const CHECKLIST_SUGGESTIONS = {
  wedding: ['Cincin nikah & mahar', 'Booking gedung / tempat akad', 'Katering & dekorasi', 'Undangan & dokumentasi'],
  travel: ['Tiket pesawat / transport', 'Booking penginapan / vila', 'Susun itinerary jalan', 'Packing outfit berdua'],
  house: ['Survei lokasi strategis', 'Siapkan dana DP & akad', 'Cek legalitas SHM', 'List perabot utama'],
  general: ['Tentukan nominal rutin bulanan', 'Cek progres tiap akhir bulan', 'Rayakan milestone 50%']
};

function parseTargetChecklists() {
  try {
    const obj = JSON.parse(window.state.settings.TargetChecklists || '{}');
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) {
    return {};
  }
}

function toggleTargetChecklist(targetId) {
  if (openChecklistTargetIds.has(targetId)) openChecklistTargetIds.delete(targetId);
  else openChecklistTargetIds.add(targetId);
  renderFinance();
}

async function addChecklistItem(targetId, presetText = '') {
  const input = document.getElementById(`chkInput_${targetId}`);
  const text = (presetText || input?.value || '').trim();
  if (!text) return showToast('Tulis item persiapan dulu ya ✅');

  const map = parseTargetChecklists();
  if (!Array.isArray(map[targetId])) map[targetId] = [];
  map[targetId].push({
    id: 'chk-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
    text,
    done: false
  });
  openChecklistTargetIds.add(targetId);
  try {
    await upsertSettingsKeys({ TargetChecklists: JSON.stringify(map) });
    renderFinance();
    showToast('Masuk checklist persiapan ✅');
  } catch (err) {
    showToast('Gagal menyimpan checklist: ' + err.message);
  }
}

async function toggleChecklistItem(targetId, itemId) {
  const map = parseTargetChecklists();
  const list = map[targetId];
  if (!Array.isArray(list)) return;
  const item = list.find(x => x.id === itemId);
  if (!item) return;
  item.done = !item.done;
  try {
    await upsertSettingsKeys({ TargetChecklists: JSON.stringify(map) });
    renderFinance();
    if (item.done) triggerHeartBurst(['✅', '✨', '💖']);
  } catch (err) {
    showToast('Gagal memperbarui checklist: ' + err.message);
  }
}

async function deleteChecklistItem(targetId, itemId) {
  const map = parseTargetChecklists();
  if (!Array.isArray(map[targetId])) return;
  map[targetId] = map[targetId].filter(x => x.id !== itemId);
  try {
    await upsertSettingsKeys({ TargetChecklists: JSON.stringify(map) });
    renderFinance();
  } catch (err) {
    showToast('Gagal menghapus item: ' + err.message);
  }
}

function getTargetVisualMeta(targetName, ikon, pct) {
  const name = String(targetName || '').toLowerCase();
  let theme = 'general';
  if (/nikah|menikah|wedding|lamaran|mahar|halal|akad|resepsi/.test(name)) theme = 'wedding';
  else if (/liburan|travel|honeymoon|jalan|wisata|trip|holiday/.test(name)) theme = 'travel';
  else if (/rumah|tanah|kavling|mobil|motor|properti|aset/.test(name)) theme = 'house';

  const palettes = {
    wedding: {
      cardClass: 'dream-theme-wedding',
      fillGrad: 'linear-gradient(180deg, #F472B6 0%, #DB2777 65%, #9D174D 100%)',
      barGrad: 'linear-gradient(90deg, #DB2777 0%, #F472B6 65%, #FBBF24 100%)',
      badgeText: '💍 Hari Bahagia',
      finishIcon: '💍'
    },
    travel: {
      cardClass: 'dream-theme-travel',
      fillGrad: 'linear-gradient(180deg, #60A5FA 0%, #3B82F6 65%, #2563EB 100%)',
      barGrad: 'linear-gradient(90deg, #2563EB 0%, #38BDF8 100%)',
      badgeText: '✈️ Petualangan',
      finishIcon: '🏝️'
    },
    house: {
      cardClass: 'dream-theme-house',
      fillGrad: 'linear-gradient(180deg, #6EE7B7 0%, #10B981 65%, #059669 100%)',
      barGrad: 'linear-gradient(90deg, #059669 0%, #34D399 100%)',
      badgeText: '🏡 Masa Depan',
      finishIcon: '🏡'
    },
    general: {
      cardClass: 'dream-theme-general',
      fillGrad: 'linear-gradient(180deg, #F472B6 0%, #DB2777 100%)',
      barGrad: 'var(--hero-grad)',
      badgeText: '💖 Impian Kita',
      finishIcon: '✨'
    }
  };

  let encourager = '🌱 Mulai dari setoran kecil hari ini!';
  if (pct >= 100) encourager = '🎉 Alhamdulillah, impian ini resmi tercapai!';
  else if (pct >= 75) encourager = '🚀 Sedikit lagi sampai garis finis!';
  else if (pct >= 50) encourager = '🔥 Hebat! Sudah lewat setengah jalan!';
  else if (pct >= 20) encourager = '✨ Progres makin cantik, terus konsisten!';
  else if (pct > 0) encourager = '💕 Langkah awal yang keren, semangat berdua!';

  return {
    theme,
    ...palettes[theme],
    runnerIcon: ikon || '💖',
    encourager
  };
}

function getMonthlyEstimate(targetNominal, terkumpul, deadline) {
  const sisa = Math.max(0, Number(targetNominal) - Number(terkumpul));
  if (sisa === 0) return '🎉 Target Tercapai!';
  const dStr = cleanDate(deadline);
  if (!dStr || dStr === '-') return `Kurang ${formatMaskedRp(sisa)}`;

  const today = new Date();
  const end = new Date(dStr + 'T00:00:00');
  if (isNaN(end.getTime())) return `Kurang ${formatMaskedRp(sisa)}`;

  const months = Math.max(1, (end.getFullYear() - today.getFullYear()) * 12 + (end.getMonth() - today.getMonth()));
  const perMonth = formatMaskedRp(Math.ceil(sisa / months));

  const cd = typeof getCountdownDuration === 'function' ? getCountdownDuration(dStr) : null;
  if (cd && cd.totalDays > 0) {
    return `~${perMonth}/bln • ${cd.compact} lagi`;
  }
  if (cd && cd.totalDays === 0) {
    return `Deadline hari ini • Kurang ${formatMaskedRp(sisa)}`;
  }
  return `~${perMonth}/bln (${months} bln)`;
}

function switchFinanceSubTab(sub) {
  window.state.financeSubTab = sub;
  document.getElementById('financeSubTargets')?.classList.toggle('hidden', sub !== 'targets');
  document.getElementById('financeSubReport')?.classList.toggle('hidden', sub !== 'report');
  document.getElementById('btnSubTargets')?.classList.toggle('active', sub === 'targets');
  document.getElementById('btnSubReport')?.classList.toggle('active', sub === 'report');
  if (sub === 'report') renderHistoryAndChart();
}

function renderFinance() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const targets = window.state.targets || [];
  const transaksi = window.state.transaksi || [];

  const totalSaved = targets.reduce((acc, t) => acc + Number(t.terkumpul || 0), 0);
  const totalGoal = targets.reduce((acc, t) => acc + Number(t.target_nominal || 0), 0);
  const overallPct = totalGoal > 0 ? Math.min(100, Math.round((totalSaved / totalGoal) * 100)) : 0;

  const masukSum = transaksi.filter(t => t.tipe === 'MASUK').reduce((a, b) => a + Number(b.nominal), 0);
  const nabungSum = transaksi.filter(t => t.tipe === 'NABUNG').reduce((a, b) => a + Number(b.nominal), 0);
  const keluarSum = transaksi.filter(t => t.tipe === 'KELUAR').reduce((a, b) => a + Number(b.nominal), 0);

  // Hitung jumlah setoran bulan ini untuk Streak Badge
  const curYM = new Date().toISOString().slice(0, 7);
  const monthlyDeposits = transaksi.filter(t => t.tipe === 'NABUNG' && cleanDate(t.tanggal).startsWith(curYM)).length;

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };

  // Home Savings Card
  setText('homeTotalTabungan', formatMaskedRp(totalSaved));
  setText('homeOverallGoalLabel', totalGoal > 0 ? `${overallPct}% dari total ${formatMaskedRp(totalGoal)}` : 'Yuk mulai buat target impian pertama!');
  const overallBar = document.getElementById('homeOverallBar');
  if (overallBar) overallBar.style.width = `${overallPct}%`;

  const eyeIcon = isBalanceHidden ? '🙈' : '👁️';
  ['homeHideBalanceBtn', 'vaultHideBalanceBtn'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.innerText = eyeIcon;
  });

  // Finance Couple Dream Vault Card
  setText('vaultCoupleNames', `${p1.toUpperCase()}  ♥  ${p2.toUpperCase()}`);
  setText('totalTabungan', formatMaskedRp(totalSaved));
  setText('vaultOverallPct', `${overallPct}%`);
  setText('vaultOverallSub', totalGoal > 0 ? `dari total impian ${formatMaskedRp(totalGoal)}` : 'Belum ada target impian');
  setText('vaultStreakBadge', monthlyDeposits > 0 ? `🔥 ${monthlyDeposits}x setor bln ini` : '✨ Yuk setor bulan ini');

  const ringEl = document.getElementById('vaultRingProgress');
  if (ringEl) {
    const circumference = 2 * Math.PI * 22; // r=22 -> ~138.23
    ringEl.style.strokeDasharray = `${circumference}`;
    ringEl.style.strokeDashoffset = `${circumference * (1 - overallPct / 100)}`;
  }

  // Update Chibi di Vault Card (pakai chibi-4 yang tersimpan/kustom agar serasi)
  const vaultChibi = document.getElementById('vaultChibiImg');
  if (vaultChibi && typeof getChibiUrlForDigit === 'function') {
    vaultChibi.src = getChibiUrlForDigit('4');
  }

  setText('statMasuk', '+ ' + formatMaskedRp(masukSum));
  setText('statNabung', formatMaskedRp(nabungSum));
  setText('statKeluar', '- ' + formatMaskedRp(keluarSum));

  // Populate dropdown "Oleh Siapa?"
  const txOlehEl = document.getElementById('txOleh');
  if (txOlehEl) {
    txOlehEl.innerHTML = `
      <option value="${escapeHtml(p1)}">${escapeHtml(p1)}</option>
      <option value="${escapeHtml(p2)}">${escapeHtml(p2)}</option>
      <option value="Patungan">Patungan Berdua</option>
    `;
    txOlehEl.value = getCurrentActorName();
  }

  // Render Target Card (Dream Jar + Journey Map + Couple Split Bar)
  const renderTargetCard = (t, showActions) => {
    const targetNom = Number(t.target_nominal) || 0;
    const savedNom = Number(t.terkumpul) || 0;
    const pct = targetNom > 0 ? Math.min(100, Math.round((savedNom / targetNom) * 100)) : 0;
    const liquidHeight = pct === 0 ? 4 : Math.max(12, pct);
    const runnerLeft = Math.min(93, Math.max(7, pct));

    const txTarget = transaksi.filter(tx => tx.tipe === 'NABUNG' && tx.target_id === t.id);
    const sumP1 = txTarget.filter(x => x.oleh === p1).reduce((a, b) => a + Number(b.nominal), 0);
    const sumP2 = txTarget.filter(x => x.oleh === p2).reduce((a, b) => a + Number(b.nominal), 0);
    const sumPatungan = txTarget.filter(x => x.oleh === 'Patungan').reduce((a, b) => a + Number(b.nominal), 0);
    const sumTotalContrib = sumP1 + sumP2 + sumPatungan;

    const p1Share = sumTotalContrib > 0 ? Math.round((sumP1 / sumTotalContrib) * 100) : 0;
    const p2Share = sumTotalContrib > 0 ? Math.round((sumP2 / sumTotalContrib) * 100) : 0;
    const bothShare = sumTotalContrib > 0 ? Math.max(0, 100 - p1Share - p2Share) : 0;

    const estimate = getMonthlyEstimate(targetNom, savedNom, t.deadline);
    const meta = getTargetVisualMeta(t.nama, t.ikon, pct);
    const safeId = escapeHtml(t.id);

    return `
      <div class="dream-target-card ${meta.cardClass} p-4 rounded-[1.85rem] shadow-sm space-y-3">
        <!-- Top Row: Dream Jar + Title + Quick % / Setor -->
        <div class="flex items-center gap-3.5">
          <!-- Mini Celengan Toples (Dream Jar) -->
          <div class="dream-jar-wrap" title="Celengan ${pct}% terisi">
            <div class="dream-jar-lid"></div>
            <div class="dream-jar-glass">
              <div class="dream-jar-liquid" style="height: ${liquidHeight}%; background: ${meta.fillGrad};"></div>
              <span class="dream-jar-icon">${escapeHtml(t.ikon || '💖')}</span>
            </div>
          </div>

          <div class="flex-1 min-w-0 space-y-0.5">
            <div class="flex items-center justify-between gap-1.5">
              <span class="text-[9px] font-bold uppercase tracking-wider text-accent">${meta.badgeText}</span>
              <span class="text-xs font-extrabold theme-badge px-2.5 py-0.5 rounded-full shrink-0">${pct}%</span>
            </div>
            <h4 class="font-serif-romantic text-base font-bold text-strong truncate leading-snug">${escapeHtml(t.nama)}</h4>
            <p class="text-[11px] text-muted">
              <strong class="text-strong">${formatMaskedRp(savedNom)}</strong> / ${formatMaskedRp(targetNom)}
            </p>
          </div>
        </div>

        <!-- Peta Perjalanan Impian (Journey Track + Walking Marker + Milestones) -->
        <div class="journey-track-wrap">
          <div class="journey-runner" style="left: ${runnerLeft}%;">${escapeHtml(meta.runnerIcon)}</div>
          <div class="journey-bar-bg">
            <div class="progress-fill h-full rounded-full" style="width: ${pct}%; background: ${meta.barGrad};"></div>
          </div>
          <div class="journey-milestones">
            <span class="journey-ms-dot ${pct > 0 ? 'reached' : ''}">Start</span>
            <span class="journey-ms-dot ${pct >= 25 ? 'reached' : ''}">• 25%</span>
            <span class="journey-ms-dot ${pct >= 50 ? 'reached' : ''}">• 50%</span>
            <span class="journey-ms-dot ${pct >= 75 ? 'reached' : ''}">• 75%</span>
            <span class="journey-ms-dot ${pct >= 100 ? 'reached' : ''}">${meta.finishIcon} 100%</span>
          </div>
        </div>

        <!-- Estimate & Encourager Strip -->
        <div class="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
          <span class="text-muted font-medium">${meta.encourager}</span>
          <span class="font-bold text-accent">${escapeHtml(estimate)}</span>
        </div>

        ${showActions ? `
          <!-- Couple Contribution Split Bar & Actions -->
          <div class="pt-3 border-t border-dashed border-theme space-y-2.5">
            <div class="space-y-1.5">
              <div class="contrib-split-bar">
                ${sumTotalContrib > 0 ? `
                  ${p1Share > 0 ? `<div class="contrib-seg-p1" style="width:${p1Share}%"></div>` : ''}
                  ${p2Share > 0 ? `<div class="contrib-seg-p2" style="width:${p2Share}%"></div>` : ''}
                  ${bothShare > 0 ? `<div class="contrib-seg-both" style="width:${bothShare}%"></div>` : ''}
                ` : `<div class="w-full h-full opacity-25" style="background: var(--border-color);"></div>`}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] text-muted">
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-pink-500 inline-block"></span>${escapeHtml(p1)}: <b class="text-strong">${formatMaskedRp(sumP1)}</b>${sumTotalContrib > 0 ? ` (${p1Share}%)` : ''}</span>
                  <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>${escapeHtml(p2)}: <b class="text-strong">${formatMaskedRp(sumP2)}</b>${sumTotalContrib > 0 ? ` (${p2Share}%)` : ''}</span>
                  ${sumPatungan > 0 ? `<span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>Patungan: <b class="text-strong">${formatMaskedRp(sumPatungan)}</b></span>` : ''}
                </div>
              </div>
            </div>

            ${(() => {
              const allChk = parseTargetChecklists();
              const chkItems = Array.isArray(allChk[t.id]) ? allChk[t.id] : [];
              const doneCnt = chkItems.filter(x => x.done).length;
              const isOpen = openChecklistTargetIds.has(t.id);
              const suggestions = CHECKLIST_SUGGESTIONS[meta.theme] || CHECKLIST_SUGGESTIONS.general;
              return `
                <div class="space-y-2">
                  <button type="button" onclick="toggleTargetChecklist('${safeId}')"
                    class="w-full py-1.5 px-3 rounded-xl theme-soft flex items-center justify-between text-[11px] font-bold text-strong active:scale-[0.99] transition">
                    <span>✅ Checklist Persiapan ${chkItems.length ? `(${doneCnt}/${chkItems.length})` : ''}</span>
                    <span class="text-accent text-[10px]">${isOpen ? 'Tutup ▲' : 'Buka ▼'}</span>
                  </button>
                  ${isOpen ? `
                    <div class="checklist-panel space-y-2">
                      ${chkItems.length ? `
                        <div class="space-y-1.5">
                          ${chkItems.map(ci => `
                            <div class="checklist-item-row ${ci.done ? 'done' : ''}">
                              <input type="checkbox" ${ci.done ? 'checked' : ''} onchange="toggleChecklistItem('${safeId}', '${escapeHtml(ci.id)}')" class="w-4 h-4 accent-pink-600 shrink-0 cursor-pointer">
                              <span class="checklist-text text-[11px] font-medium text-strong flex-1 min-w-0 break-words">${escapeHtml(ci.text)}</span>
                              <button type="button" onclick="deleteChecklistItem('${safeId}', '${escapeHtml(ci.id)}')" class="text-muted hover:text-rose-500 text-xs px-1 shrink-0">✕</button>
                            </div>
                          `).join('')}
                        </div>
                      ` : `
                        <div class="flex flex-wrap gap-1">
                          ${suggestions.map(sg => `
                            <button type="button" onclick="addChecklistItem('${safeId}', '${escapeHtml(sg)}')"
                              class="text-[10px] btn-soft px-2 py-1 rounded-full font-semibold active:scale-95 transition">+ ${escapeHtml(sg)}</button>
                          `).join('')}
                        </div>
                      `}
                      <div class="flex gap-1.5 pt-0.5">
                        <input type="text" id="chkInput_${safeId}" placeholder="Tambah persiapan..." onkeydown="if(event.key==='Enter'){event.preventDefault();addChecklistItem('${safeId}');}" class="theme-input flex-1 px-2.5 py-1.5 rounded-xl text-[11px]">
                        <button type="button" onclick="addChecklistItem('${safeId}')" class="btn-primary text-[10px] font-bold px-3 py-1.5 rounded-xl shrink-0">+ Tambah</button>
                      </div>
                    </div>
                  ` : ''}
                </div>`;
            })()}

            <div class="flex items-center justify-between gap-2 pt-0.5">
              <button onclick="openTxModal('NABUNG', '${safeId}')" class="flex-1 text-xs btn-primary py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1">
                <span>💖</span><span>+ Setor ke Celengan</span>
              </button>
              <button onclick="openSimulatorModal('${safeId}')" class="text-xs btn-soft py-2 px-2.5 rounded-xl font-bold" title="Simulasi Target">🧮</button>
              <button onclick="openTargetModal('${safeId}')" class="text-xs btn-soft py-2 px-2.5 rounded-xl font-bold" title="Edit Target">✏️</button>
              <button onclick="deleteTarget('${safeId}')" class="text-xs bg-rose-500/10 text-rose-500 py-2 px-3 rounded-xl font-bold" title="Hapus Target">🗑️</button>
            </div>
          </div>
        ` : `
          <div class="flex justify-end pt-1">
            <button onclick="openTxModal('NABUNG', '${safeId}')" class="text-[11px] btn-primary px-3 py-1.5 rounded-full font-bold">+ Setor Cepat</button>
          </div>
        `}
      </div>`;
  };

  const homeList = document.getElementById('homeTargetsList');
  if (homeList) {
    homeList.innerHTML = targets.slice(0, 2).map(t => renderTargetCard(t, false)).join('') || `
      <div onclick="openTargetModal()" class="theme-card p-5 rounded-3xl text-center space-y-1.5 cursor-pointer border-dashed border-2 border-theme active:scale-[0.98] transition">
        <div class="text-2xl">💍✨</div>
        <p class="text-xs font-bold text-strong">Belum ada target tabungan</p>
        <p class="text-[11px] text-muted">Ketuk di sini untuk buat celengan impian pertama kita!</p>
      </div>`;
  }

  const allList = document.getElementById('allTargetsList');
  if (allList) {
    allList.innerHTML = targets.map(t => renderTargetCard(t, true)).join('') ||
      '<div class="theme-card p-6 rounded-3xl text-center text-xs text-muted">Klik <b>+ Target</b> untuk memulai celengan impian masa depan kita.</div>';
  }

  const txTargetId = document.getElementById('txTargetId');
  if (txTargetId) {
    txTargetId.innerHTML = targets.length
      ? targets.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.ikon || '💖')} ${escapeHtml(t.nama)}</option>`).join('')
      : '<option value="">Belum ada target — buat dulu ya</option>';
  }

  const txSumberDana = document.getElementById('txSumberDana');
  if (txSumberDana) {
    txSumberDana.innerHTML =
      `<option value="">👛 Kas Harian / Dompet Biasa</option>` +
      targets.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.ikon || '💖')} ${escapeHtml(t.nama)} (${formatRp(t.terkumpul)})</option>`).join('');
  }

  renderHistoryAndChart();
}

// ================= LAPORAN, GRAFIK, INSIGHT & RIWAYAT TERKELOMPOK PER TANGGAL =================

function getFilteredTransactions() {
  const monthInput = document.getElementById('filterMonth');
  const selectedMonth = monthInput ? monthInput.value : '';
  return selectedMonth
    ? (window.state.transaksi || []).filter(tx => cleanDate(tx.tanggal).startsWith(selectedMonth))
    : (window.state.transaksi || []);
}

function resetMonthFilter() {
  const el = document.getElementById('filterMonth');
  if (el) el.value = '';
  renderHistoryAndChart();
}

function formatGroupDateHeading(dateStr) {
  const clean = cleanDate(dateStr);
  if (!clean) return 'Tanggal Lainnya';
  const today = new Date().toISOString().slice(0, 10);
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterday = yestDate.toISOString().slice(0, 10);
  if (clean === today) return `Hari Ini • ${formatPrettyDate(clean)}`;
  if (clean === yesterday) return `Kemarin • ${formatPrettyDate(clean)}`;
  const d = new Date(clean + 'T00:00:00');
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const dayName = isNaN(d.getTime()) ? '' : dayNames[d.getDay()] + ', ';
  return `${dayName}${formatPrettyDate(clean)}`;
}

function renderHistoryAndChart() {
  const filtered = getFilteredTransactions();
  const sumMasuk = filtered.filter(t => t.tipe === 'MASUK').reduce((a, b) => a + Number(b.nominal), 0);
  const sumNabung = filtered.filter(t => t.tipe === 'NABUNG').reduce((a, b) => a + Number(b.nominal), 0);
  const sumKeluar = filtered.filter(t => t.tipe === 'KELUAR').reduce((a, b) => a + Number(b.nominal), 0);

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
  setText('filterSumMasuk', formatMaskedRp(sumMasuk));
  setText('filterSumNabung', formatMaskedRp(sumNabung));
  setText('filterSumKeluar', formatMaskedRp(sumKeluar));

  // Group transactions by date
  const historyEl = document.getElementById('historyList');
  if (historyEl) {
    if (!filtered.length) {
      historyEl.innerHTML = '<div class="theme-card p-6 rounded-3xl text-center text-xs text-muted">Belum ada transaksi di periode ini.</div>';
    } else {
      const groupedByDate = {};
      filtered.forEach(tx => {
        const key = cleanDate(tx.tanggal) || 'unknown';
        if (!groupedByDate[key]) groupedByDate[key] = [];
        groupedByDate[key].push(tx);
      });

      historyEl.innerHTML = Object.entries(groupedByDate).map(([dateKey, items]) => {
        const dayTotalNabung = items.filter(x => x.tipe === 'NABUNG').reduce((a, b) => a + Number(b.nominal), 0);
        const dayTotalKeluar = items.filter(x => x.tipe === 'KELUAR').reduce((a, b) => a + Number(b.nominal), 0);
        let dayPill = `${items.length} catatan`;
        if (dayTotalNabung > 0 && dayTotalKeluar === 0) dayPill = `💖 +${formatMaskedRp(dayTotalNabung)}`;
        else if (dayTotalKeluar > 0 && dayTotalNabung === 0) dayPill = `💸 -${formatMaskedRp(dayTotalKeluar)}`;

        return `
          <div class="space-y-2 mb-3.5">
            <div class="tx-date-header">
              <span class="text-[11px] font-bold text-strong">${escapeHtml(formatGroupDateHeading(dateKey))}</span>
              <span class="text-[10px] font-semibold text-muted">${escapeHtml(dayPill)}</span>
            </div>
            <div class="space-y-2">
              ${items.map(tx => {
                let icon = '💖', badgeBg = 'theme-badge', textCol = 'text-accent', sign = '+';
                let sourceTag = '';
                if (tx.tipe === 'MASUK') {
                  icon = '💵'; badgeBg = 'bg-emerald-500/15 text-emerald-500'; textCol = 'text-emerald-500'; sign = '+';
                } else if (tx.tipe === 'KELUAR') {
                  icon = '💸'; badgeBg = 'bg-rose-500/15 text-rose-500'; textCol = 'text-rose-500'; sign = '-';
                  if (tx.target_id) {
                    const srcTarget = window.state.targets.find(t => t.id === tx.target_id);
                    const srcName = srcTarget ? `${srcTarget.ikon || '💖'} ${srcTarget.nama}` : 'Tabungan';
                    sourceTag = `<span class="inline-block text-[10px] bg-rose-500/15 text-rose-500 px-1.5 py-0.5 rounded-md font-semibold mt-0.5">Dari: ${escapeHtml(srcName)}</span>`;
                  }
                }
                return `
                  <div class="theme-card p-3.5 rounded-2xl flex justify-between items-center gap-2">
                    <div class="flex items-center gap-3 min-w-0">
                      <div class="w-9 h-9 rounded-xl ${badgeBg} flex items-center justify-center text-sm shrink-0">${icon}</div>
                      <div class="min-w-0">
                        <p class="text-xs font-bold text-strong truncate">${escapeHtml(tx.kategori)}</p>
                        <p class="text-[11px] text-muted truncate">${escapeHtml(tx.oleh)}${tx.catatan ? ' • ' + escapeHtml(tx.catatan) : ''}</p>
                        ${sourceTag}
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <p class="text-xs font-bold ${textCol}">${sign} ${formatMaskedRp(tx.nominal)}</p>
                      <button onclick="deleteTransaksi('${escapeHtml(tx.id)}')" class="text-muted hover:text-rose-500 text-xs px-1 transition" title="Hapus">✕</button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      }).join('');
    }
  }

  // Expense Doughnut Chart + Top Category Insight
  const expenses = filtered.filter(t => t.tipe === 'KELUAR');
  const canvas = document.getElementById('expenseChart');
  const emptyMsg = document.getElementById('emptyChartMsg');
  const insightBox = document.getElementById('reportInsightBox');
  if (!canvas || !emptyMsg) return;

  const grouped = {};
  expenses.forEach(e => { grouped[e.kategori] = (grouped[e.kategori] || 0) + Number(e.nominal); });

  if (insightBox) {
    const sortedExp = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
    const topCat = sortedExp[0];
    const totalActivity = sumNabung + sumKeluar;
    const saveRatio = totalActivity > 0 ? Math.round((sumNabung / totalActivity) * 100) : 0;

    if (filtered.length > 0) {
      insightBox.classList.remove('hidden');
      insightBox.innerHTML = `
        <div class="theme-soft p-2.5 rounded-2xl">
          <p class="text-[9px] uppercase tracking-wider text-muted font-bold">Pengeluaran Terbesar</p>
          <p class="text-xs font-bold text-strong truncate mt-0.5">${topCat ? escapeHtml(topCat[0]) : 'Belum ada 🎉'}</p>
          <p class="text-[10px] text-accent font-semibold">${topCat ? `${formatMaskedRp(topCat[1])} (${Math.round((topCat[1] / sumKeluar) * 100)}%)` : 'Hemat banget periode ini!'}</p>
        </div>
        <div class="theme-soft p-2.5 rounded-2xl">
          <p class="text-[9px] uppercase tracking-wider text-muted font-bold">Rasio Menabung</p>
          <p class="text-xs font-bold text-strong mt-0.5">${saveRatio}% Disisihkan 💖</p>
          <p class="text-[10px] text-muted">${filtered.filter(t => t.tipe === 'NABUNG').length}x nabung • ${expenses.length}x keluar</p>
        </div>`;
    } else {
      insightBox.classList.add('hidden');
    }
  }

  if (expenses.length === 0) {
    canvas.classList.add('hidden');
    emptyMsg.classList.remove('hidden');
    if (expenseChart) { expenseChart.destroy(); expenseChart = null; }
    return;
  }

  canvas.classList.remove('hidden');
  emptyMsg.classList.add('hidden');

  const styles = getComputedStyle(document.documentElement);
  const colors = [1, 2, 3, 4, 5, 6].map(i => styles.getPropertyValue(`--chart-${i}`).trim() || '#DB2777');
  const labelColor = styles.getPropertyValue('--text-main').trim() || '#501B35';

  if (expenseChart) expenseChart.destroy();
  if (typeof Chart === 'undefined') return;
  expenseChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: Object.keys(grouped),
      datasets: [{
        data: Object.values(grouped),
        backgroundColor: colors,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '64%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: labelColor,
            boxWidth: 10,
            font: { size: 11, family: 'Plus Jakarta Sans' }
          }
        }
      }
    }
  });
}

function exportCSV() {
  const data = getFilteredTransactions();
  if (!data.length) return showToast('Tidak ada data untuk diekspor');
  const lines = ['Tanggal,Tipe,Kategori,SumberTarget,Nominal,Oleh,Catatan'];
  data.forEach(tx => {
    const note = String(tx.catatan || '').replace(/"/g, '""');
    const srcTarget = tx.target_id ? (window.state.targets.find(t => t.id === tx.target_id)?.nama || tx.target_id) : '-';
    lines.push(`${cleanDate(tx.tanggal)},${tx.tipe},"${tx.kategori}","${srcTarget}",${tx.nominal},"${tx.oleh}","${note}"`);
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const period = document.getElementById('filterMonth')?.value || 'Semua';
  a.download = `OurFuture_Laporan_${period}.csv`;
  a.click();
  showToast('Laporan Excel (.csv) diunduh 📥');
}

// ================= MODAL TRANSAKSI =================

function openTxModal(presetType = 'NABUNG', presetTargetId = '') {
  closeQuickAddSheet();
  setTxType(presetType);
  document.getElementById('txForm').reset();
  document.getElementById('txTanggal').value = new Date().toISOString().slice(0, 10);
  document.getElementById('txOleh').value = getCurrentActorName();
  if (presetTargetId) {
    document.getElementById('txTargetId').value = presetTargetId;
  }
  const modal = document.getElementById('txModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => document.getElementById('txNominal')?.focus(), 120);
}

function closeTxModal() {
  const modal = document.getElementById('txModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function setTxType(type) {
  document.getElementById('txTipe').value = type;
  document.getElementById('fieldTarget').classList.toggle('hidden', type !== 'NABUNG');
  document.getElementById('fieldMasuk').classList.toggle('hidden', type !== 'MASUK');
  document.getElementById('fieldKeluar').classList.toggle('hidden', type !== 'KELUAR');

  document.getElementById('btnTypeNabung').classList.toggle('active', type === 'NABUNG');
  document.getElementById('btnTypeMasuk').classList.toggle('active', type === 'MASUK');
  document.getElementById('btnTypeKeluar').classList.toggle('active', type === 'KELUAR');
}

function addQuickAmount(amount) {
  const el = document.getElementById('txNominal');
  el.value = (parseCurrency(el.value) + amount).toLocaleString('id-ID');
}

async function submitTransaksi(e) {
  e.preventDefault();
  if (isSubmittingTx || !window.sb) return;

  const nominal = parseCurrency(document.getElementById('txNominal').value);
  if (nominal <= 0) return showToast('Masukkan nominal yang valid!');

  const tipe = document.getElementById('txTipe').value;
  const targetSelect = document.getElementById('txTargetId');
  const sumberDanaId = tipe === 'KELUAR' ? document.getElementById('txSumberDana').value : '';

  if (tipe === 'NABUNG' && !targetSelect.value) {
    return showToast('Buat target tabungan dulu ya!');
  }

  if (tipe === 'KELUAR' && sumberDanaId) {
    const srcTarget = window.state.targets.find(t => t.id === sumberDanaId);
    if (srcTarget && nominal > Number(srcTarget.terkumpul)) {
      if (!confirm(`Nominal (${formatRp(nominal)}) lebih besar dari saldo ${srcTarget.nama} (${formatRp(srcTarget.terkumpul)}). Tetap lanjutkan?`)) {
        return;
      }
    }
  }

  isSubmittingTx = true;
  const btn = document.getElementById('btnSubmitTx');
  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  let kategori = '';
  let targetId = null;
  let sumberDanaNama = '';

  if (tipe === 'NABUNG') {
    targetId = targetSelect.value || null;
    const tObj = window.state.targets.find(t => t.id === targetId);
    kategori = tObj ? `${tObj.ikon || '💖'} ${tObj.nama}` : 'Tabungan';
  } else if (tipe === 'MASUK') {
    kategori = document.getElementById('txKategoriMasuk').value;
  } else {
    kategori = document.getElementById('txKategoriKeluar').value;
    targetId = sumberDanaId || null;
    if (targetId) {
      const st = window.state.targets.find(t => t.id === targetId);
      sumberDanaNama = st ? `${st.ikon || '💖'} ${st.nama}` : '';
    }
  }

  const record = {
    tanggal: document.getElementById('txTanggal').value || new Date().toISOString().slice(0, 10),
    tipe,
    kategori,
    target_id: targetId,
    nominal,
    oleh: document.getElementById('txOleh').value,
    catatan: document.getElementById('txCatatan').value.trim()
  };

  try {
    if (typeof markLocalTableWrite === 'function') { markLocalTableWrite('transaksi'); markLocalTableWrite('targets'); }
    const { error } = await window.sb.from('transaksi').insert(record);
    if (error) throw error;

    lastSavedTx = { ...record, sumberDanaNama };
    if (typeof recordCoupleActivity === 'function') {
      const verb = tipe === 'NABUNG' ? 'menabung' : (tipe === 'MASUK' ? 'mencatat pemasukan' : 'mencatat pengeluaran');
      await recordCoupleActivity('finance', `${verb} ${formatRp(nominal)} (${kategori})`, record.catatan ? `Catatan: "${record.catatan}"` : 'Cek perkembangan celengan impian kita di tab Tabungan!');
    }
    closeTxModal();
    await loadAllData(true);

    if (tipe === 'NABUNG') {
      if (typeof playAppSound === 'function') playAppSound('success');
      triggerHeartBurst();
      openAppreciationModal(lastSavedTx);
    } else {
      const labelTipe = tipe === 'MASUK' ? 'Pemasukan' : 'Pengeluaran';
      let desc = `${labelTipe} ${formatRp(record.nominal)} berhasil dicatat.`;
      if (sumberDanaNama) desc += ` Saldo ${sumberDanaNama} otomatis disesuaikan.`;
      openWaModal(desc);
    }
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan transaksi: ' + (err.message || 'Cek koneksi'));
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan Transaksi';
    isSubmittingTx = false;
  }
}

async function deleteTransaksi(id) {
  if (!confirm('Hapus transaksi ini? Saldo target terkait akan otomatis disesuaikan kembali.')) return;
  try {
    if (typeof markLocalTableWrite === 'function') { markLocalTableWrite('transaksi'); markLocalTableWrite('targets'); }
    const { error } = await window.sb.from('transaksi').delete().eq('id', id);
    if (error) throw error;
    showToast('Transaksi dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}

// ================= MODAL TARGET =================

function openTargetModal(editId = '') {
  const m = document.getElementById('targetModal');
  document.getElementById('editTargetId').value = editId;
  if (editId) {
    const t = window.state.targets.find(x => x.id === editId);
    if (!t) return;
    document.getElementById('targetModalTitle').innerText = 'Edit Target ✏️';
    document.getElementById('newTargetNama').value = t.nama;
    document.getElementById('newTargetNominal').value = Number(t.target_nominal).toLocaleString('id-ID');
    document.getElementById('newTargetIkon').value = t.ikon || '💖';
    document.getElementById('newTargetDeadline').value = cleanDate(t.deadline);
  } else {
    document.getElementById('targetModalTitle').innerText = 'Buat Target Impian 💖';
    document.getElementById('newTargetNama').value = '';
    document.getElementById('newTargetNominal').value = '';
    document.getElementById('newTargetIkon').value = '💖';
    document.getElementById('newTargetDeadline').value = '';
  }
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeTargetModal() {
  const m = document.getElementById('targetModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveTarget(e) {
  if (e) e.preventDefault();
  const editId = document.getElementById('editTargetId').value;
  const nama = document.getElementById('newTargetNama').value.trim();
  const target_nominal = parseCurrency(document.getElementById('newTargetNominal').value);
  if (!nama || !target_nominal) return showToast('Lengkapi nama & nominal target!');

  const btn = document.getElementById('btnSaveTarget');
  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  const payload = {
    nama,
    target_nominal,
    ikon: document.getElementById('newTargetIkon').value.trim() || '💖',
    deadline: document.getElementById('newTargetDeadline').value || null
  };

  try {
    let res;
    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('targets');
    if (editId) {
      res = await window.sb.from('targets').update(payload).eq('id', editId);
    } else {
      res = await window.sb.from('targets').insert({ ...payload, terkumpul: 0 });
    }
    if (res.error) throw res.error;

    closeTargetModal();
    await loadAllData(true);
    showToast(editId ? 'Target diperbarui ✨' : 'Celengan impian ditambahkan 💖');
    if (!editId) triggerHeartBurst();
  } catch (err) {
    showToast('Gagal menyimpan target: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan';
  }
}

async function deleteTarget(id) {
  const target = window.state.targets.find(t => t.id === id);
  const nama = target ? target.nama : 'target ini';
  if (!confirm(`Hapus target "${nama}"?`)) return;
  try {
    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('targets');
    const { error } = await window.sb.from('targets').delete().eq('id', id);
    if (error) throw error;
    showToast('Target dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus target: ' + err.message);
  }
}

// ================= MODAL APRESIASI MENABUNG (CHIBI ANIMATION) =================

function getAppreciationTheme(targetName) {
  const name = String(targetName || '').toLowerCase();
  if (/nikah|menikah|wedding|lamaran|mahar|halal|akad|resepsi/.test(name)) return 'wedding';
  if (/liburan|travel|honeymoon|jalan|wisata|trip|holiday/.test(name)) return 'travel';
  if (/rumah|tanah|kavling|mobil|motor|properti|aset/.test(name)) return 'house';
  return 'general';
}

function buildStagePetals(icons) {
  let html = '';
  for (let i = 0; i < 12; i++) {
    const left = 5 + (i * 8) % 90;
    const dur = (2.8 + (i % 4) * 0.7).toFixed(1);
    const delay = (-i * 0.45).toFixed(2);
    const size = 12 + (i % 3) * 4;
    html += `<span class="stage-petal" style="left:${left}%; font-size:${size}px; animation-duration:${dur}s; animation-delay:${delay}s;">${icons[i % icons.length]}</span>`;
  }
  return html;
}

function openAppreciationModal(txPayload) {
  const target = window.state.targets.find(t => t.id === txPayload.target_id);
  const targetName = target ? target.nama : txPayload.kategori;
  const targetIkon = target ? (target.ikon || '💖') : '💖';
  const targetNominal = target ? Number(target.target_nominal) : 0;
  const terkumpul = target ? Number(target.terkumpul) : txPayload.nominal;
  const sisa = Math.max(0, targetNominal - terkumpul);
  const pct = targetNominal > 0 ? Math.min(100, Math.round((terkumpul / targetNominal) * 100)) : 100;

  const theme = getAppreciationTheme(targetName);
  const stage = document.getElementById('appreciationStage');
  const olehSafe = escapeHtml(txPayload.oleh);
  const targetSafe = escapeHtml(targetName);

  let stageHTML = '';
  let titleText = '';
  let msgText = '';

  if (theme === 'wedding') {
    titleText = sisa === 0 ? 'Alhamdulillah, Siap ke Pelaminan! 💍' : 'Selangkah Lebih Dekat ke Pelaminan! 💍';
    msgText = sisa === 0
      ? `Selamat! <b>${olehSafe}</b> baru saja menabung <b>${formatRp(txPayload.nominal)}</b> dan target <b>${targetSafe}</b> resmi tercapai 100%!`
      : `Selamat <b>${olehSafe}</b> telah menabung <b>${formatRp(txPayload.nominal)}</b> hari ini! Tinggal <b>${formatRp(sisa)}</b> lagi menuju hari bahagia kita.`;

    stageHTML = `
      ${buildStagePetals(['🌸', '💗', '✨', '💍'])}
      <div class="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span class="text-2xl animate-heartbeat">💍</span>
        <span class="text-lg -mt-1 animate-float">💖</span>
      </div>
      <div class="flex items-end justify-center gap-1 relative z-10">
        <svg class="chibi-left w-24 h-28" viewBox="0 0 100 120">
          <path d="M24 38 C22 14, 78 14, 76 38 C70 28, 30 28, 24 38 Z" fill="#2D232E"/>
          <path d="M26 30 Q38 12 56 16 Q72 18 75 34 Q62 24 46 28 Q35 25 26 30 Z" fill="#2D232E"/>
          <circle cx="50" cy="44" r="22" fill="#FFE0C8"/>
          <ellipse cx="36" cy="48" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7"/>
          <ellipse cx="64" cy="48" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7"/>
          <path d="M38 42 Q42 38 46 42" stroke="#2D232E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M54 42 Q58 38 62 42" stroke="#2D232E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M45 51 Q50 56 55 51" stroke="#B45309" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M28 70 Q50 64 72 70 L76 112 L24 112 Z" fill="#1F2937"/>
          <polygon points="41,68 59,68 50,90" fill="#FFFFFF"/>
          <path d="M43 71 L50 75 L43 79 Z M57 71 L50 75 L57 79 Z" fill="#EC4899"/>
          <circle cx="50" cy="75" r="2.5" fill="#BE185D"/>
          <circle cx="75" cy="90" r="6" fill="#FFE0C8"/>
          <circle cx="25" cy="90" r="6" fill="#FFE0C8"/>
        </svg>
        <svg class="chibi-right w-24 h-28" viewBox="0 0 100 120">
          <path d="M22 36 Q12 75 18 106 L82 106 Q88 75 78 36 Z" fill="#FFFFFF" opacity="0.88" stroke="#FBCFE8" stroke-width="1.5"/>
          <path d="M38 22 L43 13 L50 19 L57 13 L62 22 Z" fill="#FBBF24"/>
          <path d="M25 40 C24 16, 76 16, 75 40 C66 28, 34 28, 25 40 Z" fill="#4A2C2A"/>
          <circle cx="50" cy="45" r="22" fill="#FFE0C8"/>
          <ellipse cx="36" cy="49" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.65"/>
          <ellipse cx="64" cy="49" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.65"/>
          <path d="M38 43 Q42 39 46 43" stroke="#4A2C2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M54 43 Q58 39 62 43" stroke="#4A2C2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M45 52 Q50 57 55 52" stroke="#DB2777" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M35 68 Q50 64 65 68 L82 114 L18 114 Z" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2"/>
          <rect x="33" y="79" width="34" height="5" rx="2.5" fill="#F472B6"/>
          <circle cx="32" cy="88" r="5" fill="#F472B6"/>
          <circle cx="38" cy="86" r="4.5" fill="#FB7185"/>
          <circle cx="35" cy="92" r="4" fill="#FDE047"/>
          <circle cx="26" cy="88" r="5.5" fill="#FFE0C8"/>
          <circle cx="72" cy="88" r="5.5" fill="#FFE0C8"/>
        </svg>
      </div>`;
  } else if (theme === 'travel') {
    titleText = sisa === 0 ? 'Koper Siap, Waktunya Berangkat! ✈️' : 'Tiket Liburan Makin Dekat! ✈️';
    msgText = sisa === 0
      ? `Yeay! Target <b>${targetSafe}</b> sudah penuh 100% berkat setoran <b>${formatRp(txPayload.nominal)}</b> dari <b>${olehSafe}</b>!`
      : `Keren <b>${olehSafe}</b> sudah menabung <b>${formatRp(txPayload.nominal)}</b> hari ini! Kurang <b>${formatRp(sisa)}</b> lagi buat liburan berdua.`;

    stageHTML = `
      ${buildStagePetals(['✨', '☁️', '💖', '🌴'])}
      <div class="absolute top-6 left-10 text-3xl opacity-70 cloud-anim">☁️</div>
      <div class="absolute top-12 right-10 text-2xl opacity-60 cloud-anim" style="animation-delay:-3s;">☁️</div>
      <div class="plane-anim text-5xl mb-14 relative z-10">✈️</div>
      <div class="absolute bottom-3 flex items-center gap-3 text-3xl z-10">
        <span class="chibi-left">🧳</span>
        <span class="animate-heartbeat text-2xl">💕</span>
        <span class="chibi-right">🌴</span>
      </div>`;
  } else if (theme === 'house') {
    titleText = sisa === 0 ? 'Impian Kita Resmi Terwujud! 🏡' : 'Fondasi Masa Depan Makin Kokoh! 🏡';
    msgText = sisa === 0
      ? `Luar biasa! Target <b>${targetSafe}</b> tercapai 100% setelah setoran <b>${formatRp(txPayload.nominal)}</b> dari <b>${olehSafe}</b>!`
      : `Hebat <b>${olehSafe}</b> sudah menabung <b>${formatRp(txPayload.nominal)}</b>! Sisa <b>${formatRp(sisa)}</b> lagi menuju target <b>${targetSafe}</b>.`;

    stageHTML = `
      ${buildStagePetals(['✨', '💛', '💗'])}
      <div class="relative flex flex-col items-center mb-2 z-10">
        <span class="smoke-anim text-xl absolute -top-6 right-5">💖</span>
        <span class="smoke-anim text-sm absolute -top-3 right-3" style="animation-delay:1.2s;">💗</span>
        <svg class="w-32 h-28 animate-float" viewBox="0 0 120 110">
          <rect x="82" y="18" width="12" height="24" rx="2" fill="#BE185D"/>
          <polygon points="15,52 60,14 105,52" fill="#DB2777"/>
          <rect x="24" y="50" width="72" height="52" rx="6" fill="#FFF5F7" stroke="#F9A8D4" stroke-width="3"/>
          <rect x="50" y="70" width="20" height="32" rx="4" fill="#F472B6"/>
          <circle cx="65" cy="86" r="2" fill="#FFF"/>
          <rect x="31" y="60" width="13" height="13" rx="3" fill="#FDE047"/>
          <rect x="76" y="60" width="13" height="13" rx="3" fill="#FDE047"/>
        </svg>
      </div>`;
  } else {
    titleText = sisa === 0 ? 'Target Tercapai 100%! 🎉' : 'Konsisten Nabung Hari Ini! 💖';
    msgText = sisa === 0
      ? `Selamat! <b>${olehSafe}</b> baru saja menabung <b>${formatRp(txPayload.nominal)}</b> dan melengkapi target <b>${targetSafe}</b>!`
      : `Terima kasih <b>${olehSafe}</b> telah menabung <b>${formatRp(txPayload.nominal)}</b> hari ini! Tinggal <b>${formatRp(sisa)}</b> lagi mencapai target.`;

    stageHTML = `
      ${buildStagePetals(['💖', '✨', '🪙', '🌸'])}
      <div class="absolute top-5 left-1/2 -translate-x-1/2 text-3xl animate-heartbeat">💖</div>
      <div class="flex items-end justify-center gap-2 relative z-10">
        <svg class="chibi-left" width="88" height="104" viewBox="0 0 100 120">
          <path d="M24 38 C22 14, 78 14, 76 38 C70 28, 30 28, 24 38 Z" fill="#3B2F2F"/>
          <circle cx="50" cy="44" r="22" fill="#FFE0C8"/>
          <ellipse cx="36" cy="48" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7"/>
          <ellipse cx="64" cy="48" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7"/>
          <path d="M38 42 Q42 38 46 42" stroke="#3B2F2F" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M54 42 Q58 38 62 42" stroke="#3B2F2F" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M45 51 Q50 56 55 51" stroke="#B45309" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M28 70 Q50 64 72 70 L74 112 L26 112 Z" fill="#9D174D"/>
          <circle cx="50" cy="86" r="7" fill="#FDE047"/>
        </svg>
        <svg class="chibi-right" width="88" height="104" viewBox="0 0 100 120">
          <path d="M24 44 C20 16, 80 16, 76 44 L80 76 L20 76 Z" fill="#4A2C2A"/>
          <circle cx="50" cy="45" r="22" fill="#FFE0C8"/>
          <ellipse cx="36" cy="49" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.7"/>
          <ellipse cx="64" cy="49" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.7"/>
          <path d="M38 43 Q42 39 46 43" stroke="#4A2C2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M54 43 Q58 39 62 43" stroke="#4A2C2A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M45 52 Q50 57 55 52" stroke="#DB2777" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M32 68 Q50 64 68 68 L78 112 L22 112 Z" fill="#F472B6"/>
          <circle cx="50" cy="86" r="7" fill="#FFF5F7"/>
        </svg>
      </div>`;
  }

  stage.innerHTML = stageHTML;
  document.getElementById('apprecTitle').innerText = titleText;
  document.getElementById('apprecMessage').innerHTML = msgText;
  document.getElementById('apprecTargetName').innerText = `${targetIkon} ${targetName}`;
  document.getElementById('apprecPct').innerText = `${pct}%`;
  document.getElementById('apprecSaved').innerText = formatRp(terkumpul);
  document.getElementById('apprecRemaining').innerText = sisa === 0 ? '🎉 Lunas!' : `Sisa ${formatRp(sisa)}`;

  const bar = document.getElementById('apprecProgressBar');
  bar.style.width = '0%';
  const modal = document.getElementById('appreciationModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => { bar.style.width = `${pct}%`; }, 160);
}

function closeAppreciationModal() {
  const modal = document.getElementById('appreciationModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.getElementById('appreciationStage').innerHTML = '';
}

// ================= WHATSAPP SHARE =================

function openWaModal(desc) {
  document.getElementById('waSuccessDesc').innerText = desc;
  const m = document.getElementById('waSuccessModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeWaModal() {
  const m = document.getElementById('waSuccessModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function sendLastTxWA(fromAppreciation = false) {
  if (!lastSavedTx) return;
  const title = window.state.settings.AppTitle || 'Our Future';
  const lines = [];
  if (lastSavedTx.tipe === 'NABUNG') {
    const target = window.state.targets.find(t => t.id === lastSavedTx.target_id);
    const pct = target ? Math.min(100, Math.round((Number(target.terkumpul) / Number(target.target_nominal)) * 100)) : 0;
    const sisa = target ? Math.max(0, Number(target.target_nominal) - Number(target.terkumpul)) : 0;
    lines.push(`💖 *Update ${title}*`);
    lines.push(`Alhamdulillah, *${lastSavedTx.oleh}* baru saja nabung *${formatRp(lastSavedTx.nominal)}* ke target *${lastSavedTx.kategori}* ✨`);
    lines.push(`📊 Progress sekarang: *${pct}%*` + (sisa > 0 ? ` (Kurang ${formatRp(sisa)} lagi!)` : ' (🎉 Target Tercapai!)'));
  } else if (lastSavedTx.tipe === 'MASUK') {
    lines.push('💵 *Pemasukan Tercatat*');
    lines.push(`*${lastSavedTx.oleh}* baru mencatat pemasukan *${formatRp(lastSavedTx.nominal)}* (${lastSavedTx.kategori}).`);
  } else {
    lines.push('💸 *Catatan Pengeluaran*');
    lines.push(`*${lastSavedTx.oleh}* baru mencatat pengeluaran *${formatRp(lastSavedTx.nominal)}* untuk *${lastSavedTx.kategori}*.`);
    if (lastSavedTx.sumberDanaNama) lines.push(`🏦 Diambil dari: *${lastSavedTx.sumberDanaNama}*`);
  }
  if (lastSavedTx.catatan) lines.push(`📝 Catatan: ${lastSavedTx.catatan}`);
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  if (fromAppreciation) closeAppreciationModal();
  else closeWaModal();
}

function shareSummaryWA() {
  const title = window.state.settings.AppTitle || 'Our Future';
  const totalSaved = window.state.targets.reduce((acc, t) => acc + Number(t.terkumpul || 0), 0);
  const lines = [
    `👩‍❤️‍👨 *Rekap ${title} Kita*`,
    `💰 Total Tabungan: *${formatRp(totalSaved)}*`,
    '',
    '*Progress Target:*'
  ];
  window.state.targets.forEach(t => {
    const pct = Math.min(100, Math.round((Number(t.terkumpul) / Number(t.target_nominal)) * 100)) || 0;
    lines.push(`${t.ikon || '💖'} ${t.nama}: ${formatRp(t.terkumpul)} / ${formatRp(t.target_nominal)} (*${pct}%*)`);
  });
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}



// ============================================================================
// SIMULASI TARGET IMPIAN (WHAT-IF CALCULATOR v11 — 100% REALTIME LOKAL)
// ============================================================================

let simState = {
  targetId: '',
  targetName: 'Target Impian',
  targetNominal: 10000000,
  savedNominal: 0,
  deadline: '',
  monthlyTotal: 1000000,
  p1SplitPct: 50,
  recommendedMonthly: 0
};

function openSimulatorModal(presetTargetId = '') {
  const targets = window.state.targets || [];
  const selectEl = document.getElementById('simTargetSelect');
  if (selectEl) {
    selectEl.innerHTML =
      targets.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.ikon || '💖')} ${escapeHtml(t.nama)} (${formatRp(t.target_nominal)})</option>`).join('') +
      `<option value="__custom__">✨ Simulasi Target Kustom Baru</option>`;

    if (presetTargetId && targets.some(t => t.id === presetTargetId)) {
      selectEl.value = presetTargetId;
    } else if (targets.length) {
      selectEl.value = targets[0].id;
    } else {
      selectEl.value = '__custom__';
    }
  }

  onSimulatorTargetChange();
  const m = document.getElementById('simulatorModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeSimulatorModal() {
  const m = document.getElementById('simulatorModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function onSimulatorTargetChange() {
  const selVal = document.getElementById('simTargetSelect')?.value || '__custom__';
  const customWrap = document.getElementById('simCustomFields');
  const targets = window.state.targets || [];

  if (selVal === '__custom__') {
    simState.targetId = '';
    simState.targetName = 'Impian Kustom Kita';
    simState.targetNominal = parseCurrency(document.getElementById('simCustomNominal')?.value) || 20000000;
    simState.savedNominal = parseCurrency(document.getElementById('simCustomSaved')?.value) || 0;
    simState.deadline = document.getElementById('simCustomDeadline')?.value || '';
    if (customWrap) customWrap.classList.remove('hidden');

    const nomEl = document.getElementById('simCustomNominal');
    const savEl = document.getElementById('simCustomSaved');
    if (nomEl && !nomEl.value) nomEl.value = simState.targetNominal.toLocaleString('id-ID');
    if (savEl && !savEl.value) savEl.value = simState.savedNominal ? simState.savedNominal.toLocaleString('id-ID') : '0';
  } else {
    const t = targets.find(x => x.id === selVal);
    if (customWrap) customWrap.classList.add('hidden');
    if (t) {
      simState.targetId = t.id;
      simState.targetName = `${t.ikon || '💖'} ${t.nama}`;
      simState.targetNominal = Number(t.target_nominal) || 0;
      simState.savedNominal = Number(t.terkumpul) || 0;
      simState.deadline = cleanDate(t.deadline);
    }
  }

  // Atur rentang slider bulanan yang cerdas sesuai sisa target
  const sisa = Math.max(100000, simState.targetNominal - simState.savedNominal);
  const slider = document.getElementById('simMonthlySlider');
  const defaultMax = Math.max(10000000, Math.ceil((sisa / 3) / 100000) * 100000);
  const cappedMax = Math.min(100000000, defaultMax);

  // Hitung saran awal agar pas deadline (atau 12 bulan jika tanpa deadline)
  let initMonthly = Math.ceil((sisa / 12) / 50000) * 50000;
  if (simState.deadline) {
    const today = new Date();
    const end = new Date(simState.deadline + 'T00:00:00');
    if (!isNaN(end.getTime())) {
      const months = Math.max(1, (end.getFullYear() - today.getFullYear()) * 12 + (end.getMonth() - today.getMonth()));
      initMonthly = Math.ceil((sisa / months) / 50000) * 50000;
    }
  }
  initMonthly = Math.max(100000, Math.min(cappedMax, initMonthly));
  simState.monthlyTotal = initMonthly;

  if (slider) {
    slider.min = 100000;
    slider.max = cappedMax;
    slider.step = cappedMax > 25000000 ? 100000 : 50000;
    slider.value = initMonthly;
  }
  const monthlyInput = document.getElementById('simMonthlyInput');
  if (monthlyInput) monthlyInput.value = initMonthly.toLocaleString('id-ID');

  const splitSlider = document.getElementById('simSplitSlider');
  if (splitSlider) splitSlider.value = simState.p1SplitPct;

  updateSimulatorView();
}

function onSimulatorCustomInput() {
  simState.targetNominal = parseCurrency(document.getElementById('simCustomNominal')?.value) || 0;
  simState.savedNominal = parseCurrency(document.getElementById('simCustomSaved')?.value) || 0;
  simState.deadline = document.getElementById('simCustomDeadline')?.value || '';
  updateSimulatorView();
}

function onSimulatorMonthlySlider(val) {
  simState.monthlyTotal = Math.max(50000, Number(val) || 100000);
  const input = document.getElementById('simMonthlyInput');
  if (input) input.value = simState.monthlyTotal.toLocaleString('id-ID');
  updateSimulatorView();
}

function onSimulatorMonthlyText(el) {
  formatCurrencyInput(el);
  const parsed = parseCurrency(el.value);
  if (parsed > 0) {
    simState.monthlyTotal = parsed;
    const slider = document.getElementById('simMonthlySlider');
    if (slider) {
      if (parsed > Number(slider.max)) slider.max = Math.ceil(parsed / 100000) * 100000;
      slider.value = parsed;
    }
  }
  updateSimulatorView();
}

function onSimulatorSplitChange(val) {
  simState.p1SplitPct = Number(val);
  updateSimulatorView();
}

function snapSimulatorToDeadline() {
  if (!simState.recommendedMonthly) return;
  simState.monthlyTotal = simState.recommendedMonthly;
  const slider = document.getElementById('simMonthlySlider');
  if (slider) {
    if (simState.monthlyTotal > Number(slider.max)) {
      slider.max = Math.ceil((simState.monthlyTotal * 1.5) / 100000) * 100000;
    }
    slider.value = simState.monthlyTotal;
  }
  const input = document.getElementById('simMonthlyInput');
  if (input) input.value = simState.monthlyTotal.toLocaleString('id-ID');
  updateSimulatorView();
  showToast('Disetel pas sesuai deadline 🎯');
}

function updateSimulatorView() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const sisa = Math.max(0, simState.targetNominal - simState.savedNominal);
  const monthly = Math.max(1, simState.monthlyTotal);
  const monthsNeeded = sisa === 0 ? 0 : Math.ceil(sisa / monthly);

  const now = new Date();
  const etaDate = new Date(now.getFullYear(), now.getMonth() + monthsNeeded, 1);
  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const etaLabel = sisa === 0
    ? 'Sudah Tercapai! 🎉'
    : `${monthNames[etaDate.getMonth()]} ${etaDate.getFullYear()}`;

  const yrs = Math.floor(monthsNeeded / 12);
  const remM = monthsNeeded % 12;
  const durParts = [];
  if (yrs > 0) durParts.push(`${yrs} thn`);
  if (remM > 0 || durParts.length === 0) durParts.push(`${remM} bln`);
  const durLabel = sisa === 0 ? 'Target sudah penuh 100%' : `${durParts.join(' ')} lagi • Sisa ${formatRp(sisa)}`;

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
  setText('simEtaDate', etaLabel);
  setText('simEtaSub', durLabel);

  // Deadline Comparison
  const badgeEl = document.getElementById('simDeadlineBadge');
  const snapBtn = document.getElementById('btnSimSnapDeadline');
  simState.recommendedMonthly = 0;

  if (badgeEl) {
    if (sisa === 0) {
      badgeEl.innerText = '🎉 Alhamdulillah target ini sudah lunas!';
      badgeEl.className = 'inline-block text-[10px] font-bold bg-emerald-400/25 text-emerald-100 px-3 py-1 rounded-full';
      snapBtn?.classList.add('hidden');
    } else if (simState.deadline) {
      const end = new Date(simState.deadline + 'T00:00:00');
      if (!isNaN(end.getTime())) {
        const deadlineMonths = Math.max(1, (end.getFullYear() - now.getFullYear()) * 12 + (end.getMonth() - now.getMonth()));
        const diff = deadlineMonths - monthsNeeded;
        const neededPerMonth = Math.ceil(sisa / deadlineMonths);
        simState.recommendedMonthly = neededPerMonth;

        if (diff > 0) {
          badgeEl.innerText = `⚡ ${diff} bln lebih cepat dari deadline (${formatPrettyDate(simState.deadline)})!`;
          badgeEl.className = 'inline-block text-[10px] font-bold bg-emerald-400/25 text-emerald-100 px-3 py-1 rounded-full';
          snapBtn?.classList.add('hidden');
        } else if (diff === 0) {
          badgeEl.innerText = `🎯 Pas tepat di deadline (${formatPrettyDate(simState.deadline)})!`;
          badgeEl.className = 'inline-block text-[10px] font-bold bg-emerald-400/25 text-emerald-100 px-3 py-1 rounded-full';
          snapBtn?.classList.add('hidden');
        } else {
          const extra = Math.max(0, neededPerMonth - monthly);
          badgeEl.innerText = `💡 Tambah ${formatRp(extra)}/bln agar pas deadline ${formatPrettyDate(simState.deadline)}`;
          badgeEl.className = 'inline-block text-[10px] font-bold bg-amber-300/25 text-amber-100 px-3 py-1 rounded-full';
          snapBtn?.classList.remove('hidden');
        }
      } else {
        badgeEl.innerText = '✨ Atur deadline di target untuk bandingkan kecepatan';
        badgeEl.className = 'inline-block text-[10px] font-bold bg-white/15 text-white/90 px-3 py-1 rounded-full';
        snapBtn?.classList.add('hidden');
      }
    } else {
      badgeEl.innerText = '✨ Tanpa deadline — menabung santai & konsisten';
      badgeEl.className = 'inline-block text-[10px] font-bold bg-white/15 text-white/90 px-3 py-1 rounded-full';
      snapBtn?.classList.add('hidden');
    }
  }

  // Split Contribution Partner 1 & Partner 2
  const p1Pct = simState.p1SplitPct;
  const p2Pct = 100 - p1Pct;
  const p1Monthly = Math.round((monthly * p1Pct) / 100);
  const p2Monthly = monthly - p1Monthly;

  setText('simSplitP1Label', `${p1} (${p1Pct}%)`);
  setText('simSplitP2Label', `${p2} (${p2Pct}%)`);
  setText('simSplitP1Val', `${formatRp(p1Monthly)}/bln`);
  setText('simSplitP2Val', `${formatRp(p2Monthly)}/bln`);

  // Pecahan Harian & Mingguan
  const perWeekTotal = Math.ceil(monthly / 4);
  const perDayTotal = Math.ceil(monthly / 30);
  const perDayP1 = Math.ceil(p1Monthly / 30);
  const perDayP2 = Math.ceil(p2Monthly / 30);

  setText('simWeeklyTotal', formatRp(perWeekTotal));
  setText('simDailyTotal', formatRp(perDayTotal));
  setText('simDailySplitDesc', `${p1} ~${formatRp(perDayP1)}/hr • ${p2} ~${formatRp(perDayP2)}/hr`);
}

function goDepositFromSimulator() {
  const targetId = simState.targetId;
  closeSimulatorModal();
  openTxModal('NABUNG', targetId);
}

function shareSimulatorWA() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const eta = document.getElementById('simEtaDate')?.innerText || '-';
  const p1Monthly = Math.round((simState.monthlyTotal * simState.p1SplitPct) / 100);
  const p2Monthly = simState.monthlyTotal - p1Monthly;

  const lines = [
    `🧮 *Rencana Nabung: ${simState.targetName}*`,
    `🎯 Target: *${formatRp(simState.targetNominal)}* (Terkumpul ${formatRp(simState.savedNominal)})`,
    `💰 Nabung/bulan: *${formatRp(simState.monthlyTotal)}*`,
    `• ${p1}: ${formatRp(p1Monthly)}/bln`,
    `• ${p2}: ${formatRp(p2Monthly)}/bln`,
    `📅 Estimasi tercapai: *${eta}* ✨`,
    '',
    `— ${s.AppTitle || 'Our Future'} 💖`
  ];
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}


// ================= KARTU GAMBAR WA SIMULASI IMPIAN LUCU & ESTETIK (v21 — 1080x1350 HD) =================

async function drawSimulatorShareCard(canvas, pal) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const appTitle = s.AppTitle || 'Our Future';

  const etaLabel = document.getElementById('simEtaDate')?.innerText || '-';
  const etaSub = document.getElementById('simEtaSub')?.innerText || '-';
  const deadlineTxt = document.getElementById('simDeadlineBadge')?.innerText || '';

  const targetNom = Math.max(0, Number(simState.targetNominal) || 0);
  const savedNom = Math.max(0, Number(simState.savedNominal) || 0);
  const pct = targetNom > 0 ? Math.min(100, Math.round((savedNom / targetNom) * 100)) : 0;

  const monthly = Math.max(1, Number(simState.monthlyTotal) || 0);
  const p1Pct = Number(simState.p1SplitPct) || 50;
  const p2Pct = 100 - p1Pct;
  const p1Monthly = Math.round((monthly * p1Pct) / 100);
  const p2Monthly = monthly - p1Monthly;
  const perWeekTotal = Math.ceil(monthly / 4);
  const perDayTotal = Math.ceil(monthly / 30);
  const perDayP1 = Math.ceil(p1Monthly / 30);
  const perDayP2 = Math.ceil(p2Monthly / 30);

  const coupleChibiSrc = typeof getCoupleShareCardChibiUrl === 'function'
    ? getCoupleShareCardChibiUrl('cheer')
    : (typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('5') : './assets/chibi/chibi-5.png');
  const [chibiTop, av1, av2] = await Promise.all([
    loadCanvasSafeImage(coupleChibiSrc),
    loadCanvasSafeImage(getPartnerAvatarUrl('1')),
    loadCanvasSafeImage(getPartnerAvatarUrl('2'))
  ]);

  try {
    drawBoutiqueCardBase(ctx, W, H, pal);

    if (chibiTop?.img) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.20)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      const isWideDuo = (chibiTop.img.naturalWidth || 1) > (chibiTop.img.naturalHeight || 1) * 1.15;
      if (isWideDuo) {
        ctx.drawImage(chibiTop.img, W - 274, 38, 192, 144);
      } else {
        ctx.drawImage(chibiTop.img, W - 246, 36, 154, 154);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = pal.paperSoft;
    drawBoutiqueRoundedRect(ctx, W / 2 - 230, 122, 460, 42, 21);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = pal.accent;
    ctx.font = '800 19px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨  RENCANA CELENGAN IMPIAN KITA  ✨', W / 2, 150);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.text;
    ctx.font = '700 50px "Playfair Display", Georgia, serif';
    ctx.fillText(String(simState.targetName || 'Impian Kita').slice(0, 26), W / 2, 224);

    const pBoxX = 114, pBoxY = 252, pBoxW = W - 228, pBoxH = 98;
    ctx.fillStyle = pal.paperSoft;
    drawBoutiqueRoundedRect(ctx, pBoxX, pBoxY, pBoxW, pBoxH, 26);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.muted;
    ctx.fillText(`Terkumpul: ${formatRp(savedNom)}`, pBoxX + 26, pBoxY + 38);

    ctx.textAlign = 'right';
    ctx.fillStyle = pal.accent;
    ctx.fillText(`Target: ${formatRp(targetNom)} (${pct}%)`, pBoxX + pBoxW - 26, pBoxY + 38);

    const barX = pBoxX + 26, barY = pBoxY + 58, barW = pBoxW - 52, barH = 18;
    ctx.fillStyle = pal.isDark ? 'rgba(255,255,255,0.12)' : '#FCE7F3';
    drawBoutiqueRoundedRect(ctx, barX, barY, barW, barH, 9);
    ctx.fill();

    const fillW = Math.max(pct > 0 ? 22 : 0, Math.round((barW * pct) / 100));
    if (fillW > 0) {
      const pGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      pGrad.addColorStop(0, pal.grad1);
      pGrad.addColorStop(1, pal.grad2);
      ctx.fillStyle = pGrad;
      drawBoutiqueRoundedRect(ctx, barX, barY, fillW, barH, 9);
      ctx.fill();
    }

    const tX = 114, tY = 374, tW = W - 228, tH = 224;
    const heroG = ctx.createLinearGradient(tX, tY, tX + tW, tY + tH);
    heroG.addColorStop(0, pal.grad1);
    heroG.addColorStop(1, pal.grad2);
    ctx.save();
    ctx.shadowColor = pal.accent + '38';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = heroG;
    drawBoutiqueRoundedRect(ctx, tX, tY, tW, tH, 34);
    ctx.fill();
    ctx.restore();

    [tX, tX + tW].forEach(nx => {
      ctx.beginPath();
      ctx.arc(nx, tY + tH / 2, 18, 0, Math.PI * 2);
      ctx.fillStyle = pal.paper;
      ctx.fill();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('✦  ESTIMASI IMPIAN TERCAPAI  ✦', W / 2, tY + 42);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 60px "Playfair Display", Georgia, serif';
    ctx.fillText(etaLabel.slice(0, 24), W / 2, tY + 108);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(etaSub.slice(0, 44), W / 2, tY + 148);

    if (deadlineTxt) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
      drawBoutiqueRoundedRect(ctx, tX + 54, tY + 166, tW - 108, 40, 20);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(deadlineTxt.slice(0, 48), W / 2, tY + 193);
    }

    const sY = 626, sH = 266, sGap = 28;
    const sCardW = Math.round((tW - sGap) / 2);
    const leftX = tX;
    const rightX = tX + sCardW + sGap;

    const drawPartnerSplitCard = (x, bgTint, avObj, name, sharePct, monthVal, dayVal, pillCol) => {
      ctx.fillStyle = bgTint;
      drawBoutiqueRoundedRect(ctx, x, sY, sCardW, sH, 30);
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      drawCanvasAvatarCircle(ctx, avObj, x + sCardW / 2, sY + 62, 42, pal);

      ctx.textAlign = 'center';
      ctx.fillStyle = pal.text;
      ctx.font = '800 25px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${name.slice(0, 12)} (${sharePct}%)`, x + sCardW / 2, sY + 144);

      ctx.fillStyle = pillCol;
      ctx.font = '800 31px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${formatRp(monthVal)}`, x + sCardW / 2, sY + 188);

      ctx.fillStyle = pal.muted;
      ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`per bulan • ~${formatRp(dayVal)}/hr`, x + sCardW / 2, sY + 224);
    };

    drawPartnerSplitCard(leftX, pal.paperSoft, av1, p1, p1Pct, p1Monthly, perDayP1, pal.accent);
    drawPartnerSplitCard(rightX, pal.paperSoft2, av2, p2, p2Pct, p2Monthly, perDayP2, pal.isDark ? '#FBBF24' : '#D97706');

    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, sY + sH / 2, 25, 0, Math.PI * 2);
    ctx.fillStyle = pal.paper;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = pal.accent;
    ctx.stroke();
    ctx.fillStyle = pal.accent;
    ctx.font = '700 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', W / 2, sY + sH / 2 + 1);
    ctx.restore();

    const sbY = sY + sH + 18;
    ctx.fillStyle = pal.isDark ? 'rgba(255,255,255,0.12)' : '#F5E1EC';
    drawBoutiqueRoundedRect(ctx, tX, sbY, tW, 14, 7);
    ctx.fill();
    const p1BarW = Math.round((tW * p1Pct) / 100);
    if (p1BarW > 0) {
      ctx.fillStyle = pal.accent;
      drawBoutiqueRoundedRect(ctx, tX, sbY, p1BarW, 14, 7);
      ctx.fill();
    }
    if (p2Pct > 0) {
      ctx.fillStyle = '#F59E0B';
      drawBoutiqueRoundedRect(ctx, tX + p1BarW, sbY, tW - p1BarW, 14, 7);
      ctx.fill();
    }

    const rY = sbY + 34, rH = 112, rGap = 18;
    const rW = Math.round((tW - rGap * 2) / 3);
    const rhythmItems = [
      { lbl: '💖 TOTAL / BULAN', val: formatRp(monthly) },
      { lbl: '📅 PER MINGGU', val: formatRp(perWeekTotal) },
      { lbl: '☀️ PER HARI BERDUA', val: formatRp(perDayTotal) }
    ];

    rhythmItems.forEach((ri, idx) => {
      const rx = tX + idx * (rW + rGap);
      ctx.fillStyle = pal.paperSoft;
      drawBoutiqueRoundedRect(ctx, rx, rY, rW, rH, 24);
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = pal.muted;
      ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(ri.lbl, rx + rW / 2, rY + 42);

      ctx.fillStyle = idx === 0 ? pal.accent : pal.text;
      ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(ri.val, rx + rW / 2, rY + 82);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.text;
    ctx.font = '700 40px "Caveat", cursive';
    ctx.fillText('"Pelan-pelan bareng kamu, semua impian pasti terwujud ♥"', W / 2, 1142);

    ctx.fillStyle = pal.accent;
    ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${appTitle.toUpperCase()}   •   ${p1.toUpperCase()} ♥ ${p2.toUpperCase()}`, W / 2, 1196);
  } finally {
    [chibiTop, av1, av2].forEach(o => { if (o?.objUrl) URL.revokeObjectURL(o.objUrl); });
  }
}

async function shareSimulatorImageWA() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const eta = document.getElementById('simEtaDate')?.innerText || '-';
  const caption = `💖 Rencana Nabung Kita: ${simState.targetName} (${formatRp(simState.monthlyTotal)}/bln • Estimasi tercapai ${eta}) — ${p1} & ${p2} ✨`;

  await openShareCardPreviewModal({
    title: '📸 Kartu Rencana Nabung WA',
    filename: `OurFuture_Simulasi_${Date.now()}.png`,
    shareCaption: caption,
    rendererFn: drawSimulatorShareCard
  });
}
