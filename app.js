/* Língua Viva — aplicativo (sem dependências) */
(function () {
  'use strict';
  const LV = window.LV || { trilhas: [] };
  const BIB = window.LV_BIB || { guias: [], estudiosos: [], referencias: [] };
  const STORE = 'lingua-viva-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $('#conteudo');
  const app = $('#app');
  const modal = $('#modal');
  const esc = (v = '') => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = (v = '') => esc(v).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const ICONS = {
    path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8 17.5c4-1 1.5-5 4-7s4-1.5 4-3.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/><path d="M8 7.5h8M8 11h5"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 7-2.8 7-6.7 0-2.8-1.8-4.7-3.5-6.3C14 7.6 13 6 13 3c-3 2-5 5-5 8-1-.5-1.8-1.5-2-2.7C4.7 10 5 11.6 5 13.5 5 18.5 8 22 12 22z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.7-3.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.7 3.5L20 15M20 20v-5h-5"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>'
  };
  const icon = (name, attr = 'data-icon') => `<span ${attr}>${ICONS[name] || ''}</span>`;

  /* ---------- Professor Arara (personagem-guia) ---------- */
  const ARARA = window.LV_ARARA || { identidade: {}, principios: [], gestos: [], saudacoes: {}, incentivo: {}, regrasDeOuro: [], limites: [] };
  const ARARA_MOODS = {
    aceno: 'Professor Arara de jaleco acenando com a mão',
    dica: 'Professor Arara de jaleco dando uma dica, com a mão erguida',
    comemora: 'Professor Arara comemorando com os dois braços para cima',
    erro: 'Professor Arara com ar engraçado de surpresa, braços abertos e uma gota de suor'
  };
  function araraSvg(mood = 'dica', cls = '') {
    const m = ARARA_MOODS[mood] ? mood : 'dica';
    return `<svg class="arara arara--${m} ${cls}" viewBox="0 0 220 244" role="img" aria-label="${ARARA_MOODS[m]}">
      <ellipse cx="110" cy="240" rx="56" ry="6.5" fill="#17233B" opacity=".13"/>
      <g class="arara-char">
        <path d="M136 184 C 168 192 196 212 208 236 C 188 236 158 222 130 202 Z" fill="#2B63C9" stroke="#17233B" stroke-width="5" stroke-linejoin="round"/>
        <path d="M142 192 C 164 202 184 216 196 228" fill="none" stroke="#7FB2F5" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <path d="M88 190 L102 190 L100 226 L88 226 Z" fill="#3B4A66" stroke="#17233B" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M118 190 L132 190 L132 226 L120 226 Z" fill="#3B4A66" stroke="#17233B" stroke-width="4.5" stroke-linejoin="round"/>
        <rect x="80" y="225" width="24" height="12" rx="5.5" fill="#1E2536" stroke="#17233B" stroke-width="4"/>
        <rect x="116" y="225" width="24" height="12" rx="5.5" fill="#1E2536" stroke="#17233B" stroke-width="4"/>
        <path d="M110 104 C 94 104 76 108 68 116 C 60 128 58 162 54 200 L166 200 C 162 162 160 128 152 116 C 144 108 126 104 110 104 Z" fill="#FDFDFB" stroke="#17233B" stroke-width="5" stroke-linejoin="round"/>
        <path d="M93 106 L110 136 L127 106 Z" fill="#DCEAF5" stroke="#17233B" stroke-width="4" stroke-linejoin="round"/>
        <path d="M104 109 L116 109 L113 117 L107 117 Z" fill="#D9482B" stroke="#17233B" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M107 117 L113 117 L115 128 L110 135 L105 128 Z" fill="#D9482B" stroke="#17233B" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M92 105 L110 136 L96 155 L82 120 Z" fill="#FFFFFF" stroke="#17233B" stroke-width="4" stroke-linejoin="round"/>
        <path d="M128 105 L110 136 L124 155 L138 120 Z" fill="#FFFFFF" stroke="#17233B" stroke-width="4" stroke-linejoin="round"/>
        <path d="M110 137 C 111 158 110 180 109 200" fill="none" stroke="#17233B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="116" cy="156" r="3.4" fill="#CBD7E2" stroke="#17233B" stroke-width="2.4"/>
        <circle cx="116" cy="174" r="3.4" fill="#CBD7E2" stroke="#17233B" stroke-width="2.4"/>
        <circle cx="116" cy="191" r="3.4" fill="#CBD7E2" stroke="#17233B" stroke-width="2.4"/>
        <rect x="81" y="148" width="4.5" height="18" rx="2.2" fill="#D9482B" stroke="#17233B" stroke-width="2.4"/>
        <rect x="88" y="146" width="4.5" height="20" rx="2.2" fill="#0E7C74" stroke="#17233B" stroke-width="2.4"/>
        <rect x="74" y="158" width="26" height="22" rx="4" fill="#FDFDFB" stroke="#17233B" stroke-width="3.5"/>
        <rect x="134" y="143" width="6" height="8" rx="2" fill="#9AA7B8" stroke="#17233B" stroke-width="2.4"/>
        <rect x="128" y="148" width="18" height="23" rx="3" fill="#E5F5F2" stroke="#17233B" stroke-width="3"/>
        <circle cx="137" cy="156" r="3.4" fill="#2E6FD8"/>
        <path d="M132 163 H142 M132 167 H140" fill="none" stroke="#0E7C74" stroke-width="2.6" stroke-linecap="round"/>
        <g class="arara-arm arara-arm-l">
          <path d="M78 112 C 70 128 60 152 54 170 L70 178 C 78 160 88 138 92 118 Z" fill="#FDFDFB" stroke="#17233B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M56 164 L72 172" fill="none" stroke="#17233B" stroke-width="3.2" stroke-linecap="round"/>
          <ellipse cx="56" cy="180" rx="10.5" ry="11.5" fill="#2B63C9" stroke="#17233B" stroke-width="4.5"/>
          <ellipse cx="49" cy="190" rx="3.4" ry="5.6" fill="#2B63C9" stroke="#17233B" stroke-width="3" transform="rotate(14 49 190)"/>
          <ellipse cx="56" cy="192" rx="3.4" ry="5.8" fill="#2B63C9" stroke="#17233B" stroke-width="3"/>
          <ellipse cx="63" cy="190" rx="3.4" ry="5.6" fill="#2B63C9" stroke="#17233B" stroke-width="3" transform="rotate(-14 63 190)"/>
        </g>
        <g class="arara-arm arara-arm-r">
          <path d="M142 112 C 150 130 160 152 166 170 L150 178 C 142 160 132 138 128 118 Z" fill="#FDFDFB" stroke="#17233B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M164 164 L148 172" fill="none" stroke="#17233B" stroke-width="3.2" stroke-linecap="round"/>
          <ellipse cx="164" cy="180" rx="10.5" ry="11.5" fill="#2B63C9" stroke="#17233B" stroke-width="4.5"/>
          <ellipse cx="157" cy="190" rx="3.4" ry="5.6" fill="#2B63C9" stroke="#17233B" stroke-width="3" transform="rotate(14 157 190)"/>
          <ellipse cx="164" cy="192" rx="3.4" ry="5.8" fill="#2B63C9" stroke="#17233B" stroke-width="3"/>
          <ellipse cx="171" cy="190" rx="3.4" ry="5.6" fill="#2B63C9" stroke="#17233B" stroke-width="3" transform="rotate(-14 171 190)"/>
        </g>
        <g class="arara-head">
          <path d="M104 40 C 101 31 105 23 112 21 C 111 28 113 33 116 36 C 120 32 125 31 129 33 C 125 36 123 39 122 42 Z" fill="#2E6FD8" stroke="#17233B" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="110" cy="70" r="35" fill="#2E6FD8" stroke="#17233B" stroke-width="5"/>
          <path d="M85 53 C 92 45 107 42 121 46" fill="none" stroke="#6FA8F5" stroke-width="6" stroke-linecap="round" opacity=".85"/>
          <ellipse cx="110" cy="78" rx="24" ry="21" fill="#FFF6E6"/>
          <path d="M84 72 q-6 2 -9 6 M86 82 q-6 2 -9 6 M136 72 q6 2 9 6 M134 82 q6 2 9 6" fill="none" stroke="#17233B" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
          <ellipse cx="91" cy="88" rx="5" ry="3" fill="#F59E0B" opacity=".55"/>
          <ellipse cx="129" cy="88" rx="5" ry="3" fill="#F59E0B" opacity=".55"/>
          <path class="arara-tongue" d="M105 98 Q110 112 115 98 Z" fill="#E8664A" stroke="#17233B" stroke-width="2.5" stroke-linejoin="round"/>
          <g class="arara-beak">
            <path d="M100 83 C 105 79 115 79 120 83 C 120 94 115 104 110 108 C 105 104 100 94 100 83 Z" fill="#20263A" stroke="#17233B" stroke-width="4" stroke-linejoin="round"/>
            <path d="M104 85 C 107 83 111 83 114 84" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".4"/>
          </g>
          <g class="arara-eyes-open">
            <circle cx="96" cy="68" r="4.8" fill="#17233B"/><circle cx="97.5" cy="66.3" r="1.7" fill="#fff"/>
            <circle cx="124" cy="68" r="4.8" fill="#17233B"/><circle cx="125.5" cy="66.3" r="1.7" fill="#fff"/>
          </g>
          <g class="arara-eyes-side">
            <circle cx="98" cy="69" r="4.5" fill="#17233B"/><circle cx="99.5" cy="67.4" r="1.6" fill="#fff"/>
            <circle cx="126" cy="69" r="4.5" fill="#17233B"/><circle cx="127.5" cy="67.4" r="1.6" fill="#fff"/>
          </g>
          <g class="arara-eyes-happy">
            <path d="M89 70 q7-9 14 0 M117 70 q7-9 14 0" fill="none" stroke="#17233B" stroke-width="4.2" stroke-linecap="round"/>
          </g>
          <g class="arara-glasses" fill="none" stroke="#0E7C74" stroke-width="4" stroke-linecap="round">
            <circle cx="96" cy="68" r="12" fill="rgba(255,255,255,.25)"/>
            <circle cx="124" cy="68" r="12" fill="rgba(255,255,255,.25)"/>
            <path d="M108 66 Q110 63 112 66"/>
            <path d="M84 66 L78 63 M136 66 L142 63"/>
          </g>
        </g>
        <g class="arara-sweat">
          <path d="M164 26 C 158 36 154 43 158 50 C 162 55 171 55 173 49 C 176 42 169 34 164 26 Z" fill="#9AD7F5" stroke="#17233B" stroke-width="3.5" stroke-linejoin="round"/>
        </g>
        <g class="arara-sparkles" fill="#F4B740" stroke="#17233B" stroke-width="3.5" stroke-linejoin="round">
          <path d="M34 52 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z"/>
          <path d="M186 32 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z"/>
          <circle cx="24" cy="100" r="4"/>
          <circle cx="198" cy="92" r="4"/>
        </g>
      </g>
    </svg>`;
  }
  function araraPick(bank, seed = '') {
    if (!bank || !bank.length) return '';
    if (seed) {
      let h = 0;
      for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
      return bank[h % bank.length];
    }
    return bank[Math.floor(Math.random() * bank.length)];
  }
  function araraBubble(text) {
    return `<div class="arara-bubble"><span class="arara-bubble-ico" aria-hidden="true">💬</span><p>${esc(text)}</p></div>`;
  }
  function araraLineFor(step, ok) {
    const inc = ARARA.incentivo || {};
    const bank = ok ? ((step.tipo === 'escrita' && inc.escrita && inc.escrita.length ? inc.escrita : inc.acerto) || []) : ((inc.erro && (inc.erro[step.tipo] || inc.erro.geral)) || []);
    return araraPick(bank, `${step.key || 'passo'}:${ok ? 'ok' : 'erro'}`);
  }
  function araraGreeting(done, total) {
    const S = ARARA.saudacoes || {};
    const today = dayKey();
    const yest = dayKey(addDays(new Date(), -1));
    const last = state.lastStudy;
    const has = k => Array.isArray(S[k]) && S[k].length > 0;
    if (total > 0 && done >= total && has('completa')) return araraPick(S.completa, 'completa:' + today);
    if (state.stats.sessions === 0 && done === 0 && has('primeira')) return araraPick(S.primeira, 'primeira');
    if (last && last !== today && last !== yest && has('voltou')) return araraPick(S.voltou, 'voltou:' + today);
    if (last !== today && state.streak >= 2 && has('sequencia')) return araraPick(S.sequencia, 'sequencia:' + today + ':' + state.streak);
    return araraPick(has('retorno') ? S.retorno : ['Oi! Vamos aprender?'], 'retorno:' + today + ':' + done);
  }

  /* ---------- Estado ---------- */
  const fresh = () => ({ xp: 0, streak: 0, lastStudy: null, goal: 50, today: { date: dayKey(), xp: 0 }, progress: {}, missed: {}, days: {}, stats: { lessons: 0, reviews: 0, reviewCorrect: 0, sessions: 0, perfect: 0 } });
  let state = fresh();
  try { const raw = localStorage.getItem(STORE); if (raw) { const s = JSON.parse(raw); state = Object.assign(fresh(), s); state.stats = Object.assign(fresh().stats, s.stats || {}); state.progress = s.progress || {}; state.missed = s.missed || {}; state.days = s.days || {}; } } catch (e) { /* memória apenas */ }
  function rollover() { const k = dayKey(); if (state.today.date !== k) state.today = { date: k, xp: 0 }; }
  let persistGranted = false;
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); }
    catch (e) { toast('Não foi possível salvar o progresso neste aparelho. Faça um backup agora, em Meu ritmo.'); }
  }
  /* ---------- Backup do progresso ---------- */
  const BACKUP_META = 'lingua-viva-backup-meta';
  const backupMeta = () => { try { return JSON.parse(localStorage.getItem(BACKUP_META)) || {}; } catch (e) { return {}; } };
  const hasProgress = () => state.xp > 0 || Object.keys(state.progress).length > 0;
  function daysSince(iso) { return iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity; }
  function exportProgress() {
    const data = { app: 'lingua-viva', schema: 1, exportedAt: new Date().toISOString(), state };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `lingua-viva-progresso-${dayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    try { localStorage.setItem(BACKUP_META, JSON.stringify({ at: data.exportedAt })); } catch (e) { /* ignora */ }
    toast('Backup salvo. Guarde o arquivo em um lugar seguro.');
    if (view === 'profile') render();
  }
  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      let data = null;
      try { data = JSON.parse(reader.result); } catch (e) { /* tratado abaixo */ }
      if (!data || data.app !== 'lingua-viva' || !data.state || typeof data.state !== 'object') { toast('Este arquivo não é um backup válido do Língua Viva.'); return; }
      const d = data.state; const base = fresh();
      const when = data.exportedAt ? new Date(data.exportedAt).toLocaleDateString('pt-BR') : 'data desconhecida';
      const ok = await askDialog({ title: 'Restaurar este backup?', text: `O progresso atual deste aparelho será substituído pelo backup de ${when}.`, ok: 'Restaurar backup', cancel: 'Cancelar', art: '🗂️', danger: true });
      if (!ok) return;
      state = Object.assign(base, {
        xp: Number(d.xp) || 0,
        streak: Number(d.streak) || 0,
        lastStudy: typeof d.lastStudy === 'string' ? d.lastStudy : null,
        goal: [30, 50, 80].includes(Number(d.goal)) ? Number(d.goal) : 50,
        progress: d.progress && typeof d.progress === 'object' ? d.progress : {},
        missed: d.missed && typeof d.missed === 'object' ? d.missed : {},
        days: d.days && typeof d.days === 'object' ? d.days : {},
        stats: Object.assign(base.stats, d.stats || {})
      });
      save(); renderChrome(); setView('profile'); toast('Progresso restaurado com sucesso.');
    };
    reader.readAsText(file);
  }
  function backupCardHtml() {
    const m = backupMeta(); const last = m.at ? new Date(m.at).toLocaleDateString('pt-BR') : null;
    const prot = persistGranted ? 'Seu navegador protege este armazenamento.' : 'Seu navegador ainda não protegeu este armazenamento, então um backup evita perdas.';
    return `<section class="profile-card backup-card"><h2>Backup do progresso</h2><p>${prot} ${last ? `Último backup: ${esc(last)}.` : 'Nenhum backup feito ainda.'}</p><div class="backup-actions"><button class="btn btn-primary" data-action="export-progress">Salvar backup</button><button class="btn btn-ghost" data-action="import-progress">Restaurar backup</button></div><input type="file" id="import-file" accept="application/json,.json" hidden><small class="muted">O arquivo fica no seu aparelho. Guarde-o em um lugar seguro, como o Drive ou o e-mail.</small></section>`;
  }
  function backupBannerHtml() {
    if (!hasProgress() || daysSince(backupMeta().at) < 14) return '';
    return `<div class="review-banner"><div class="rb-left"><span class="rb-ico" aria-hidden="true">💾</span><div><strong>Proteja seu progresso</strong><span>Faça um backup e não perca suas aulas caso o navegador limpe os dados.</span></div></div><button class="btn btn-ghost" data-nav="profile">Fazer backup</button></div>`;
  }

  const lessonsFlat = [];
  LV.trilhas.slice().sort((a, b) => a.ordem - b.ordem).forEach(t => (t.aulas || []).forEach((a, i) => lessonsFlat.push(Object.assign({}, a, { trilhaId: t.id, trilhaTitulo: t.titulo, trilhaCor: t.cor, trilhaSuave: t.corSuave, trilhaIcone: t.icone, trilhaOrdem: t.ordem, numNaTrilha: i + 1, totalNaTrilha: t.aulas.length }))));
  const byId = id => lessonsFlat.find(l => l.id === id);
  const isDone = id => !!(state.progress[id] && state.progress[id].concluida);
  const doneCount = () => lessonsFlat.filter(l => isDone(l.id)).length;
  const nextLesson = () => lessonsFlat.find(l => !isDone(l.id)) || null;
  const missedList = () => Object.entries(state.missed).map(([key, v]) => { const l = byId(v.lessonId); return l && l.passos[v.stepIndex] ? { key, lesson: l, index: v.stepIndex } : null; }).filter(Boolean);
  const levelFor = xp => { const levels = [[0, 'Semente curiosa'], [150, 'Explorador(a) de palavras'], [400, 'Praticante da clareza'], [800, 'Escrevente atento(a)'], [1400, 'Redator(a) de ideias'], [2400, 'Mestre(a) da língua viva']]; let cur = levels[0], next = null; for (let i = 0; i < levels.length; i++) { if (xp >= levels[i][0]) { cur = levels[i]; next = levels[i + 1] || null; } } return { nome: cur[1], min: cur[0], next: next ? next[0] : null, nextNome: next ? next[1] : null }; };
  const fmtNum = n => n.toLocaleString('pt-BR');

  /* ---------- Navegação ---------- */
  let view = 'home';
  let session = null;
  let result = null;
  let focusNext = 'heading';

  function setView(v, opts = {}) {
    view = v; rollover();
    if (v !== 'result') result = null;
    closeSidebarMobile();
    render(opts);
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }
  function closeSidebarMobile() { /* nada a fechar; navegação inferior fixa */ }

  function render(opts = {}) {
    rollover();
    app.classList.toggle('focus-mode', !!session);
    $$('.nav-item,.bottom-item').forEach(b => b.classList.toggle('active', b.dataset.nav === view && !session));
    renderChrome();
    if (session) { renderSession(); return; }
    if (view === 'home') main.innerHTML = homeHtml();
    else if (view === 'library') { main.innerHTML = libraryHtml(); filterLibrary(); }
    else if (view === 'profile') main.innerHTML = profileHtml();
    else if (view === 'result') main.innerHTML = resultHtml();
    afterRender(opts);
  }
  function afterRender(opts = {}) {
    const target = opts.focus === 'heading' ? main.querySelector('[data-autofocus]') : null;
    if (opts.focus === 'feedback') { const b = main.querySelector('.feedback .btn'); if (b) { b.focus(); } }
    else if (opts.focus === 'question') { const h = main.querySelector('.question-title'); if (h) h.focus({ preventScroll: true }); }
    else if (target) target.focus({ preventScroll: true });
    if (opts.feedbackScroll) { const fb = main.querySelector('.feedback'); if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (opts.confetti) fireConfetti();
  }

  function renderChrome() {
    const pct = Math.min(100, Math.round(state.today.xp / state.goal * 100));
    const dash = 2 * Math.PI * 24;
    const dc = $('#daily-card');
    if (dc) dc.innerHTML = `<div class="dc-top"><svg class="ring" viewBox="0 0 56 56" aria-hidden="true"><circle class="bg" cx="28" cy="28" r="24"/><circle class="fg" cx="28" cy="28" r="24" stroke-dasharray="${dash.toFixed(1)}" stroke-dashoffset="${(dash * (1 - pct / 100)).toFixed(1)}"/></svg><div><h3>Meta de hoje</h3><p><strong>${state.today.xp} de ${state.goal} XP</strong><br>${pct >= 100 ? 'Meta batida. Que alegria!' : pct > 0 ? 'Você já começou. Siga no seu ritmo.' : 'Um passo pequeno já vale.'}</p></div></div><button class="link-btn" data-nav="profile">Ajustar meu ritmo ${'→'}</button>`;
    const ms = $('#mobile-streak'); if (ms) ms.innerHTML = `${icon('flame')} ${state.streak} ${state.streak === 1 ? 'dia' : 'dias'}`;
  }

  /* ---------- Home ---------- */
  function homeHtml() {
    const hour = new Date().getHours();
    const hello = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
    const dateTxt = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    const next = nextLesson(); const done = doneCount(); const total = lessonsFlat.length; const missed = missedList();
    let hero;
    if (next) {
      const started = !!state.progress[next.id] || done > 0;
      hero = `<div class="hero-copy"><span class="eyebrow">${done === 0 ? 'Sua primeira parada' : 'Sua próxima parada'}</span><h1>${done === 0 ? 'Aprender português pode ser leve.' : rich(next.titulo)}</h1><p>${done === 0 ? 'Lições curtinhas, exemplos do dia a dia e zero cobrança. Venha aprender no seu ritmo, uma ideia de cada vez.' : rich(next.resumo)}</p><div class="hero-meta"><span class="pill">${icon('clock')} ${next.duracao} min</span><span class="pill">${esc(next.trilhaIcone)} ${esc(next.trilhaTitulo)}</span><span class="pill">Aula ${next.numNaTrilha} de ${next.totalNaTrilha}</span></div><button class="btn btn-primary" data-action="start-lesson" data-id="${next.id}">${icon('play')} ${done === 0 ? 'Começar agora' : started ? 'Continuar aula' : 'Fazer esta aula'}</button></div><div class="hero-art">${araraSvg('aceno', 'arara-hero')}<div class="speech"><span class="speech-ico" aria-hidden="true">💬</span> ${esc(araraGreeting(done, total))}</div></div>`;
    } else {
      hero = `<div class="hero-copy"><span class="eyebrow">Trilha completa</span><h1>Você concluiu as ${total} aulas. Que jornada!</h1><p>Seu português ficou mais afiado. Agora é hora de revisar o que vale a pena, praticar pontos fracos ou refazer uma aula com calma.</p><div class="hero-meta"><span class="pill">${icon('star')} ${fmtNum(state.xp)} XP</span><span class="pill">${icon('check')} ${done} de ${total} aulas</span></div><button class="btn btn-primary" data-action="${missed.length ? 'start-review' : 'start-lesson'}" ${missed.length ? '' : `data-id="${lessonsFlat[0].id}"`}>${icon('refresh')} ${missed.length ? 'Revisar pontos fracos' : 'Rever a primeira aula'}</button></div><div class="hero-art">${araraSvg('comemora', 'arara-hero')}<div class="speech"><span class="speech-ico" aria-hidden="true">💬</span> ${esc(araraGreeting(done, total))}</div></div>`;
    }
    const units = LV.trilhas.slice().sort((a, b) => a.ordem - b.ordem).map(t => {
      const its = lessonsFlat.filter(l => l.trilhaId === t.id); const d = its.filter(l => isDone(l.id)).length; const pct = its.length ? Math.round(d / its.length * 100) : 0;
      const rows = its.map(l => {
        const p = state.progress[l.id]; const current = next && next.id === l.id; const doneL = isDone(l.id);
        return `<button class="lesson-row ${doneL ? 'done' : ''} ${current ? 'current' : ''}" data-action="start-lesson" data-id="${l.id}"><span class="lesson-num" aria-hidden="true">${doneL ? '✓' : l.numNaTrilha}</span><span class="lesson-info"><strong>${rich(l.titulo)}${current ? '<span class="current-tag">próxima</span>' : ''}</strong><small>${l.duracao} min · ${esc(l.nivel)}${doneL ? ` · melhor: ${p.melhor}%` : ''}</small></span><span class="lesson-go" aria-hidden="true">${doneL ? 'Refazer' : '→'}</span></button>`;
      }).join('');
      return `<section class="unit-card" style="--cor:${t.cor};--cor-suave:${t.corSuave}" aria-labelledby="unit-${t.id}"><div class="unit-head"><div class="unit-ico" aria-hidden="true">${t.icone}</div><div><h3 id="unit-${t.id}">${esc(t.ordem)}. ${esc(t.titulo)}</h3><p>${esc(t.descricao)}</p></div></div><div class="unit-progress"><div class="unit-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progresso em ${esc(t.titulo)}"><span style="width:${pct}%"></span></div><small>${d}/${its.length} aulas</small></div><div class="lesson-list">${rows}</div></section>`;
    }).join('');
    const review = missed.length ? `<div class="review-banner"><div class="rb-left"><span class="rb-ico" aria-hidden="true">🎯</span><div><strong>Revisão sob medida</strong><span>${missed.length} ${missed.length === 1 ? 'questão que você errou' : 'questões que você errou'} ${missed.length === 1 ? 'está' : 'estão'} esperando uma segunda chance.</span></div></div><button class="btn btn-teal btn-sm" data-action="start-review">Revisar agora</button></div>` : '';
    return `<div class="view">
      <header class="greeting"><div><h1>${hello}! <span aria-hidden="true">👋</span></h1><p>${esc(dateTxt)} · Que bom te ver por aqui.</p></div><span class="pill pill-flame">${icon('flame')} ${state.streak} ${state.streak === 1 ? 'dia' : 'dias'} de sequência</span></header>
      <section class="hero" aria-label="Próxima aula">${hero}</section>
      <div class="stats-row">
        <div class="stat-card"><span class="stat-ico flame">${icon('flame')}</span><div><strong>${state.streak} ${state.streak === 1 ? 'dia' : 'dias'}</strong><small>de sequência<br>sem cobrança</small></div></div>
        <div class="stat-card"><span class="stat-ico star">${icon('star')}</span><div><strong>${fmtNum(state.xp)} XP</strong><small>${esc(levelFor(state.xp).nome)}</small></div></div>
        <div class="stat-card"><span class="stat-ico check">${icon('check')}</span><div><strong>${done} de ${total}</strong><small>aulas concluídas<br>${done === total ? 'trilha completa!' : 'uma por vez, sem pressa'}</small></div></div>
      </div>
      ${review}
      ${backupBannerHtml()}
      <div class="section-head"><div><h2>Sua trilha</h2><p>${done === 0 ? 'Comece pela primeira. As aulas ficam abertas para você escolher seu caminho.' : 'Escolha uma aula livremente. A sugestão é seguir a ordem das setas.'}</p></div><span class="pill">${icon('book')} ${done}/${total} aulas</span></div>
      <div class="trilhas-grid">${units}</div>
      <p class="muted" style="font-size:.82rem;margin-top:22px;text-align:center">Feito para aprender com calma. Seu progresso fica salvo neste aparelho.</p>
    </div>`;
  }

  /* ---------- Biblioteca ---------- */
  function araraManualHtml() {
    const id = ARARA.identidade || {};
    if (!id.nome) return '';
    const princ = (ARARA.principios || []).map(p => `<div class="guide-row"><b>${esc(p.nome)}</b><span>${rich(p.como)}<em class="arara-source">${esc(p.fonte)}</em></span></div>`).join('');
    const gest = (ARARA.gestos || []).map(g => `<div class="guide-row"><b>${esc(g.nome)}</b><span>${rich(g.quando)} ${rich(g.psicologia)}<em class="arara-source">${esc(g.animacao)}</em></span></div>`).join('');
    const regras = (ARARA.regrasDeOuro || []).map(r => `<li>${esc(r)}</li>`).join('');
    const limites = (ARARA.limites || []).map(r => `<li>${esc(r)}</li>`).join('');
    return `<section class="arara-manual" aria-labelledby="arara-manual-title">
      <div class="arara-manual-card">
        <div class="arara-manual-art">${araraSvg('aceno')}</div>
        <div class="arara-manual-copy">
          <span class="eyebrow">Quem ensina com você</span>
          <h2 id="arara-manual-title">${esc(id.nome || 'Professor Arara')}</h2>
          <p>${esc(id.bio || '')}</p>
          <p class="arara-motto"><strong>${esc(id.bordao || 'Arara-ra-rá!')}</strong> ${esc(id.missao || '')}</p>
          <p class="arara-tiny">${esc(id.aparencia || '')}</p>
        </div>
      </div>
      <details class="guide-card arara-method">
        <summary><span class="guide-ico" aria-hidden="true">🧠</span><span class="guide-sum"><small>Manual do personagem</small>Como o Professor Arara usa a psicologia para ensinar sem assustar</span><span class="chev" aria-hidden="true">${icon('chevron', '')}</span></summary>
        <div class="guide-body">
          <p>${esc(id.voz || '')} Cada gesto e cada fala existem por um motivo: acolher, explicar, celebrar ou desarmar o erro. Os princípios abaixo orientam o personagem.</p>
          <h3 class="arara-sub">Princípios que guiam as falas e os gestos</h3>
          ${princ}
          <h3 class="arara-sub">Gestos e o que eles comunicam</h3>
          ${gest}
          <h3 class="arara-sub">Regras de ouro</h3>
          <ul class="arara-rules">${regras}</ul>
          <h3 class="arara-sub">Limites éticos</h3>
          <ul class="arara-rules">${limites}</ul>
        </div>
      </details>
    </section>`;
  }
  function libraryHtml() {
    const guides = (BIB.guias || []).map(g => `<details class="guide-card" data-guide data-search="${esc(norm(g.titulo + ' ' + g.categoria + ' ' + (g.tags || '') + ' ' + g.descricao))}"><summary><span class="guide-ico" aria-hidden="true">${g.icone}</span><span class="guide-sum"><small>${esc(g.categoria)}</small>${esc(g.titulo)}</span><span class="chev" aria-hidden="true">${icon('chevron', '')}</span></summary><div class="guide-body"><p>${rich(g.descricao)}</p>${(g.linhas || []).map(r => `<div class="guide-row"><b>${rich(r[0])}</b><span>${rich(r[1])}</span></div>`).join('')}${g.dica ? `<div class="nota arara-nota"><span class="nota-avatar">${araraSvg('dica')}</span><div><strong><span aria-hidden="true">💬</span> Dica do Professor Arara</strong> ${rich(g.dica)}</div></div>` : ''}${g.aula ? `<div class="guide-foot">${(g.fontes || []).map(f => `<span class="source-chip">${esc(f)}</span>`).join('')}<button class="btn btn-teal btn-sm" data-action="start-lesson" data-id="${g.aula}">Praticar este tema ${icon('arrow')}</button></div>` : ''}</div></details>`).join('');
    const scholars = (BIB.estudiosos || []).map(s => `<article class="scholar-card" data-scholar data-search="${esc(norm(s.nome + ' ' + s.area + ' ' + s.contribuicao + ' ' + (s.obras || '') + ' ' + (s.paises || '')))}"><div class="scholar-init" aria-hidden="true">${esc(s.iniciais)}</div><h3>${esc(s.nome)}</h3><span class="area">${esc(s.area)}</span><p>${rich(s.contribuicao)}</p><div class="works"><b>Obras de destaque:</b> ${esc(s.obras)}</div></article>`).join('');
    const refs = (BIB.referencias || []).map(r => `<li>${esc(r)}</li>`).join('');
    return `<div class="view">
      <header class="page-head"><span class="eyebrow">Biblioteca de bolso</span><h1>Consulte quando quiser.</h1><p>Guias rápidos, vozes que estudam a língua e as obras que fundamentam as aulas. Nada aqui substitui a prática — mas ajuda muito na hora da dúvida.</p></header>
      <div class="search-box"><span aria-hidden="true">${icon('search', '')}</span><input id="lib-search" type="search" placeholder="Buscar: crase, vírgula, concordância, Bagno..." aria-label="Buscar na biblioteca" autocomplete="off"></div>
      <p class="search-count" id="lib-count" aria-live="polite"></p>
      <div class="section-head" style="margin-top:8px"><div><h2>Guias rápidos</h2><p>Abra, revise e volte a praticar.</p></div></div>
      <div class="guides-grid" id="guides-grid">${guides}<div class="empty-state" id="guides-empty" hidden><strong>Nada encontrado por aqui.</strong>Tente outra palavra, como “vírgula” ou “crase”.</div></div>
      <div class="section-head"><div><h2>Quem estuda a língua</h2><p>Pesquisadores e pesquisadoras que ajudam a pensar o português e seu ensino.</p></div></div>
      <div class="scholars-grid" id="scholars-grid">${scholars}<div class="empty-state" id="scholars-empty" hidden><strong>Nenhum nome encontrado.</strong>Tente buscar por “gramática”, “variação” ou “coesão”.</div></div>
      <div class="section-head"><div><h2>Obras que fundamentam as aulas</h2><p>As explicações são autorais e didáticas; estas são referências centrais.</p></div></div>
      <div class="card" style="padding:20px 22px"><ul class="refs-list">${refs}</ul></div>
      ${araraManualHtml()}
      <div class="nota"><strong>Um recado importante:</strong> a norma-padrão é uma variedade de prestígio, não a única forma de falar português. As aulas mostram o que as gramáticas e os estudos do uso descrevem. Quando uma regra é rígida, dizemos; quando há variação aceita, avisamos. Em dúvidas de uso, consulte também um bom dicionário.</div>
    </div>`;
  }
  function filterLibrary() {
    const input = $('#lib-search'); if (!input) return; const q = norm(input.value.trim());
    let shownG = 0, shownS = 0;
    $$('[data-guide]').forEach(el => { const show = !q || el.dataset.search.includes(q); el.hidden = !show; if (show) shownG++; });
    $$('[data-scholar]').forEach(el => { const show = !q || el.dataset.search.includes(q); el.hidden = !show; if (show) shownS++; });
    const ge = $('#guides-empty'), se = $('#scholars-empty'); if (ge) ge.hidden = shownG > 0; if (se) se.hidden = shownS > 0;
    const c = $('#lib-count'); if (c) c.textContent = q ? `${shownG} ${shownG === 1 ? 'guia' : 'guias'} e ${shownS} ${shownS === 1 ? 'nome' : 'nomes'} encontrados` : `${(BIB.guias || []).length} guias rápidos e ${(BIB.estudiosos || []).length} nomes para explorar`;
  }

  /* ---------- Perfil ---------- */
  const BADGES = () => [
    { icone: '🌱', titulo: 'Primeiro passo', desc: 'Conclua 1 aula.', ok: state.stats.lessons >= 1 },
    { icone: '🔥', titulo: 'Em chamas', desc: 'Estude por 3 dias seguidos.', ok: state.streak >= 3 },
    { icone: '🗓️', titulo: 'Constância', desc: 'Estude por 7 dias seguidos.', ok: state.streak >= 7 },
    { icone: '📚', titulo: 'Colecionador(a)', desc: 'Conclua 10 aulas.', ok: state.stats.lessons >= 10 },
    { icone: '🧭', titulo: 'Meia jornada', desc: 'Conclua 20 aulas.', ok: state.stats.lessons >= 20 },
    { icone: '🏆', titulo: 'Trilha inteira', desc: 'Conclua todas as aulas.', ok: doneCount() >= lessonsFlat.length && lessonsFlat.length > 0 },
    { icone: '💯', titulo: 'Gabarito', desc: 'Acerte todas em uma aula.', ok: state.stats.perfect >= 1 },
    { icone: '🎯', titulo: 'Revisor(a)', desc: 'Acerte 5 questões na revisão.', ok: state.stats.reviewCorrect >= 5 }
  ];
  function profileHtml() {
    const lv = levelFor(state.xp); const pct = lv.next ? Math.min(100, Math.round((state.xp - lv.min) / (lv.next - lv.min) * 100)) : 100;
    const badges = BADGES(); const earned = badges.filter(b => b.ok).length;
    const cols = []; const hoje = new Date(); let maxDay = 10;
    for (let i = 6; i >= 0; i--) { const d = addDays(hoje, -i); const k = dayKey(d); const xp = state.days[k] || 0; maxDay = Math.max(maxDay, xp); cols.push({ d, k, xp }); }
    const week = cols.map(c => `<div class="week-col ${c.xp ? 'has' : ''} ${c.k === dayKey() ? 'today' : ''}"><span>${c.xp ? c.xp : ''}</span><div class="week-bar" style="height:${Math.max(6, Math.round(c.xp / maxDay * 86))}%" title="${c.xp} XP"></div><small>${new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(c.d).replace('.', '')}</small></div>`).join('');
    return `<div class="view">
      <header class="page-head"><span class="eyebrow">Meu ritmo</span><h1>Seu progresso, do seu jeito.</h1><p>Sem vidas para perder, sem ranking e sem pressão. Aqui, constância vale mais que velocidade.</p></header>
      <div class="profile-grid">
        <div style="display:flex;flex-direction:column;gap:18px">
          <section class="profile-card"><h2>Seu momento</h2><p>${esc(lv.next ? `${lv.next - state.xp} XP para virar ${lv.nextNome}.` : 'Você chegou ao nível mais alto. Que trajetória!')}</p><div class="level-row"><div class="level-badge" aria-hidden="true">${state.streak > 0 ? '✦' : '🌱'}</div><div><strong>${esc(lv.nome)}</strong><small>${fmtNum(state.xp)} XP acumulados</small></div></div><div class="level-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progresso do nível"><span style="width:${pct}%"></span></div><div class="profile-stats"><div class="ps-item"><strong>${state.stats.lessons}</strong><small>aulas concluídas</small></div><div class="ps-item"><strong>${state.streak} ${state.streak === 1 ? 'dia' : 'dias'}</strong><small>de sequência</small></div><div class="ps-item"><strong>${state.stats.sessions}</strong><small>sessões de estudo</small></div><div class="ps-item"><strong>${state.stats.perfect}</strong><small>aulas gabaritadas</small></div></div></section>
          <section class="profile-card"><h2>Meta diária</h2><p>Escolha um tamanho que caiba na sua rotina. Você pode mudar quando quiser.</p><div class="goal-opts" role="group" aria-label="Meta diária de XP">${[[30, 'Leve', 'uns 5 min'], [50, 'Equilibrada', 'uns 8 min'], [80, 'Intensa', 'uns 12 min']].map(([g, n, s]) => `<button class="goal-opt ${state.goal === g ? 'active' : ''}" data-action="set-goal" data-goal="${g}" aria-pressed="${state.goal === g}">${n}<small>${g} XP · ${s}</small></button>`).join('')}</div></section>
          <section class="profile-card"><h2>Últimos 7 dias</h2><p>XP conquistado em cada dia.</p><div class="week-chart" role="img" aria-label="Gráfico de XP dos últimos sete dias">${week}</div></section>
        </div>
        <div style="display:flex;flex-direction:column;gap:18px">
          ${backupCardHtml()}<section class="profile-card"><h2>Selos</h2><p>${earned} de ${badges.length} conquistados. Eles celebram hábitos, não competição.</p><div class="badges">${badges.map(b => `<div class="badge ${b.ok ? 'earned' : ''}"><span class="badge-ico" aria-hidden="true">${b.icone}</span><div><strong>${esc(b.titulo)}</strong><small>${esc(b.desc)}${b.ok ? ' · conquistado' : ''}</small></div></div>`).join('')}</div></section>
          <section class="profile-card"><h2>Como cuidamos do seu ritmo</h2><p>Para aprender sem cansar.</p><ul class="care-list"><li>As aulas levam de 4 a 6 minutos e misturam explicação curta com prática.</li><li>Você não perde vidas nem é bloqueado(a) por errar. Erro aqui é pista de estudo.</li><li>Todas as aulas ficam abertas: siga a trilha ou escolha o que precisa revisar.</li><li>As questões que você erra voltam na “Revisão sob medida”.</li><li>O Professor Arara usa humor leve para transformar erro em pista, nunca em vergonha.</li><li>Seu progresso fica salvo neste aparelho. Use o backup para não perdê-lo.</li></ul><div class="danger-zone"><small>Quer começar do zero? Isso apaga aulas, XP, selos e revisões deste aparelho.</small><button class="btn-danger-ghost" data-action="reset">Zerar progresso</button></div></section>
        </div>
      </div>
    </div>`;
  }

  /* ---------- Sessão de aula ---------- */
  function makeSession(lesson, type, steps) {
    const sess = { type, lesson, steps, learnIndex: 0, skippedLearn: false, mode: type === 'lesson' && lesson.aprenda && lesson.aprenda.length ? 'learn' : 'quiz', stepIndex: 0, selected: null, checked: false, lastCorrect: false, correct: 0, results: [], orderPool: [], orderPicked: [], araraLine: null };
    if (sess.mode === 'quiz' && steps[0] && steps[0].tipo === 'order') prepareOrder(steps[0], sess);
    return sess;
  }
  function startLesson(id) {
    const lesson = byId(id); if (!lesson) return;
    session = makeSession(lesson, 'lesson', lesson.passos.map((p, i) => Object.assign({}, p, { lessonId: lesson.id, stepIndex: i, key: `${lesson.id}:${i}` })));
    focusNext = 'heading'; render(); window.scrollTo(0, 0);
  }
  function startReview() {
    const list = missedList(); if (!list.length) { toast('Você não tem questões para revisar. Que tal fazer uma aula?'); return; }
    const pick = shuffle(list).slice(0, 8);
    const pseudo = { id: '__review', titulo: 'Revisão sob medida', resumo: 'Uma segunda chance para as questões que você errou. Sem pressa e sem julgamento.', trilhaTitulo: 'Revisão', trilhaIcone: '🎯', dica: 'Errar faz parte. O importante é entender o porquê.' };
    const steps = pick.map(x => Object.assign({}, x.lesson.passos[x.index], { lessonId: x.lesson.id, stepIndex: x.index, key: x.key, reviewLessonTitle: x.lesson.titulo }));
    session = makeSession(pseudo, 'review', steps); session.learnIndex = 0; focusNext = 'question'; render(); window.scrollTo(0, 0);
  }
  const totalUnits = s => (s.skippedLearn ? 0 : (s.lesson.aprenda ? s.lesson.aprenda.length : 0)) + s.steps.length;
  function progressOf(s) {
    if (s.mode === 'learn') return s.learnIndex / totalUnits(s);
    const learnCounted = s.skippedLearn ? 0 : (s.lesson.aprenda ? s.lesson.aprenda.length : 0);
    return (learnCounted + s.stepIndex + (s.checked ? 1 : 0)) / totalUnits(s);
  }
  function renderSession(opts = {}) {
    if (!session) return;
    const s = session;
    const pct = Math.max(4, Math.round(progressOf(s) * 100));
    const top = `<div class="lesson-top"><button class="icon-btn" data-action="close-lesson" aria-label="Sair da aula">${icon('x')}</button><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progresso da aula"><span style="width:${pct}%"></span></div><span class="progress-label">${pct}%</span></div>`;
    const wrap = inner => `<div class="view">${top}${inner}</div>`;
    if (s.mode === 'learn') {
      const card = s.lesson.aprenda[s.learnIndex]; const L = s.lesson.aprenda.length; const last = s.learnIndex === L - 1;
      const exs = (card.exemplos || []).map(e => { const tom = e.tom || 'certo'; const ico = tom === 'erro' ? '✕' : tom === 'neutro' ? '•' : '✓'; return `<div class="example ${tom === 'erro' ? 'err' : tom === 'neutro' ? 'neutral' : ''}"><span class="ex-ico" aria-hidden="true">${ico}</span><div class="ex-body"><span class="ex-text">${rich(e.texto)}</span>${e.nota ? `<span class="ex-nota">${rich(e.nota)}</span>` : ''}</div></div>`; }).join('');
      const tip = last && s.lesson.dica ? `<div class="tip-card"><div class="tip-avatar">${araraSvg('dica')}</div><div class="tip-bubble"><span class="tip-from"><span aria-hidden="true">💬</span> Dica do Professor Arara</span><p>${rich(s.lesson.dica)}</p></div></div>` : '';
      const fontes = last && s.lesson.fontes ? `<div class="fontes"><span>Base teórica</span>${s.lesson.fontes.map(f => `<span class="source-chip">${esc(f)}</span>`).join('')}</div>` : '';
      main.innerHTML = wrap(`<article class="learn-card" aria-labelledby="learn-title"><div class="kicker">${s.type === 'review' ? 'Revisão' : esc(s.lesson.trilhaIcone + ' ' + s.lesson.trilhaTitulo)} · Explicação ${s.learnIndex + 1} de ${L}</div><h1 id="learn-title" data-autofocus tabindex="-1">${rich(card.titulo)}</h1><p class="learn-text">${rich(card.texto)}</p><div class="examples">${exs}</div>${tip}${fontes}<div class="learn-actions"><button class="btn btn-ghost" data-action="close-lesson">Sair</button>${L > 1 && s.learnIndex === 0 ? `<button class="link-btn skip" data-action="skip-learn">Já sei, ir para a prática</button>` : ''}<button class="btn btn-primary" data-action="learn-next">${last ? 'Agora quero praticar' : 'Continuar'} ${icon('arrow')}</button></div></article>`);
      afterRender(opts.focus ? opts : { focus: 'heading' });
      return;
    }
    const step = s.steps[s.stepIndex]; const typeLabel = { choice: 'Escolha uma', cloze: 'Complete', judge: 'Certo ou errado?', order: 'Monte a frase', escrita: 'Escreva' }[step.tipo] || 'Pratique';
    let body = '';
    if (step.tipo === 'choice' || step.tipo === 'cloze') {
      const sentence = step.tipo === 'cloze' && (step.antes || step.depois) ? `<div class="cloze-sentence">${rich(step.antes || '')}${blankHtml(step, s)}${rich(step.depois || '')}</div>` : '';
      const opts = step.opcoes.map((o, i) => {
        let cls = '', mark = '';
        if (s.checked) { if (i === step.correta) { cls = 'correct'; mark = '✓'; } else if (i === s.selected) { cls = 'wrong'; mark = '✕'; } else cls = 'dim'; }
        return `<button class="option ${cls}" data-choice="${i}" ${s.checked ? 'disabled' : ''}><span class="key" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span class="opt-text">${rich(o)}</span>${mark ? `<span class="mark" aria-hidden="true">${mark}</span>` : ''}</button>`;
      }).join('');
      body = `${sentence}<div class="options" role="group" aria-label="Opções de resposta">${opts}</div>`;
    } else if (step.tipo === 'judge') {
      const ans = s.selected;
      const mk = val => {
        let cls = ''; if (s.checked) { if (val === step.correta) cls = 'correct'; else if (val === ans) cls = 'wrong'; else cls = 'dim'; }
        return `<button class="option option-judge ${cls}" data-judge="${val}" ${s.checked ? 'disabled' : ''}><span aria-hidden="true">${val ? '✓' : '✕'}</span> ${val ? 'Certo' : 'Errado'}${s.checked && val === step.correta ? ' <span class="mark" aria-hidden="true">✓</span>' : ''}</button>`;
      };
      body = `<div class="options judge" role="group" aria-label="Sua resposta">${mk(true)}${mk(false)}</div>`;
    } else if (step.tipo === 'order') {
      const picked = s.orderPicked; const answer = picked.map(id => s.orderPool.find(t => t.id === id)).filter(Boolean);
      const pool = s.orderPool.map(t => `<button class="token ${t.isSentence ? 'sentence' : ''} ${picked.includes(t.id) ? 'used' : ''}" data-token="${t.id}" ${s.checked ? 'disabled' : ''}>${esc(t.text)}</button>`).join('');
      const ansHtml = answer.map(t => `<button class="token in-answer ${t.isSentence ? 'sentence' : ''}" data-token-remove="${t.id}" ${s.checked ? 'disabled' : ''}>${esc(t.text)}</button>`).join('');
      body = `<p class="order-hint">Use ${step.resposta.length} peças. ${step.extras && step.extras.length ? (step.extras.length === 1 ? 'Sobra 1 peça — ela não entra na resposta.' : `Sobram ${step.extras.length} peças — elas não entram na resposta.`) : ''} Toque para montar e desmontar.</p><div class="order-answer ${answer.length ? 'has-items' : 'empty'}" aria-label="Sua resposta">${ansHtml}</div><div class="order-pool" role="group" aria-label="Peças disponíveis">${pool}</div>${!s.checked ? `<button class="btn btn-primary" data-action="check-order" ${picked.length !== step.resposta.length ? 'disabled' : ''}>Verificar resposta</button>` : ''}`;
    } else if (step.tipo === 'escrita') {
      const min = step.minPalavras || 30; const max = step.maxPalavras || 120; const textNow = s.checked ? (s.selected || '') : ''; const n = countWords(textNow);
      const guide = step.orientacoes && step.orientacoes.length ? `<div class="writing-guide"><strong>Roteiro</strong><ul>${step.orientacoes.map(o => `<li>${rich(o)}</li>`).join('')}</ul></div>` : '';
      body = `<div class="writing-box">${step.contexto ? `<div class="writing-context"><strong>Proposta</strong><p>${rich(step.contexto)}</p></div>` : ''}${guide}<label class="writing-label" for="writing-area">Seu texto</label><textarea id="writing-area" class="writing-area" rows="8" placeholder="Escreva aqui. Não há resposta única: o importante é sustentar suas ideias com clareza." ${s.checked ? 'disabled' : ''}>${esc(textNow)}</textarea><div class="writing-meta"><span id="wc-count" class="${n >= min ? 'ok' : ''}" aria-live="polite">${n} ${n === 1 ? 'palavra' : 'palavras'}</span><span>mínimo de ${min} · sugerido até ${max}</span></div>${!s.checked ? `<div class="writing-actions"><button class="btn btn-primary" data-action="check-writing" ${n < min ? 'disabled' : ''}>${icon('check')} Comparar com o modelo</button></div>` : ''}<p class="privacy-note">Seu texto fica só nesta tela e neste navegador. Ele não é enviado para ninguém.</p></div>`;
    }
    const titleText = s.type === 'review' ? step.enunciado : step.enunciado;
    const prompt = step.texto ? `<div class="prompt-text">${rich(step.texto)}</div>` : '';
    const feedback = s.checked ? feedbackHtml(step, s) : '';
    main.innerHTML = wrap(`<section class="quiz-card" aria-labelledby="question-title"><div class="kicker">${s.type === 'review' ? 'Revisão sob medida' : 'Pratique'} · ${typeLabel} · ${s.stepIndex + 1} de ${s.steps.length}</div><h1 class="question-title" id="question-title" tabindex="-1" data-autofocus>${rich(titleText)}</h1>${prompt}${body}${feedback}</section>`);
    if (opts.focus === 'feedback') afterRender({ focus: 'feedback', feedbackScroll: true });
    else if (opts.focus === 'question' || opts.keepQuestion) afterRender({ focus: 'question' });
    else if (s.checked) afterRender({ focus: 'feedback', feedbackScroll: true });
    else main.querySelector('.question-title')?.focus({ preventScroll: true });
  }
  function blankHtml(step, s) {
    if (!s.checked) return '<span class="blank">?</span>';
    const chosen = step.opcoes[s.selected]; const ok = s.lastCorrect; const shown = ok ? chosen : step.opcoes[step.correta];
    return `<span class="blank ${ok ? 'filled-ok' : 'filled-err'}" title="${ok ? 'Sua resposta' : 'Resposta correta'}">${esc(shown)}</span>`;
  }
  function countWords(text) { const m = String(text || '').trim().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu); return m ? m.length : 0; }
  function feedbackHtml(step, s) {
    const ok = s.lastCorrect; const xp = s.type === 'review' ? 5 : 10;
    if (step.tipo === 'escrita') {
      const lastW = s.stepIndex === s.steps.length - 1;
      return `<div class="feedback ok writing-feedback" role="status"><div class="fb-head"><span class="fb-ico" aria-hidden="true">✓</span><p class="fb-title">Texto produzido! Agora compare com o modelo.</p><span class="fb-xp">+${xp} XP</span></div><div class="arara-coach ok">${araraSvg('comemora', 'arara-coach-art')}${araraBubble(s.araraLine || araraLineFor(step, true))}</div><div class="fb-text"><p>${rich(step.explicacao || '')}</p><div class="model-box"><strong>Modelo comentado</strong><p>${rich(step.exemplo || '')}</p></div><div class="checklist-box"><strong>Confira no seu texto</strong><ul class="writing-checklist">${(step.checklist || []).map(c => `<li>${rich(c)}</li>`).join('')}</ul></div><p class="privacy-note">Compare com calma. Se quiser melhorar, refaça a aula depois — reler e reescrever faz parte de escrever bem.</p></div><div class="fb-actions"><button class="btn btn-primary" data-action="next-step">${lastW ? 'Ver resultado' : 'Continuar'} ${icon('arrow')}</button></div></div>`;
    }
    let extra = '';
    if (!ok && step.tipo === 'order') extra = `<div class="fb-correct">Ordem correta: ${esc(step.resposta.join(' '))}</div>`;
    if (!ok && step.tipo === 'judge') extra = `<div class="fb-correct">Resposta correta: ${step.correta ? 'Certo' : 'Errado'}.</div>`;
    if (!ok && (step.tipo === 'choice' || step.tipo === 'cloze')) extra = `<div class="fb-correct">Resposta correta: ${esc(step.opcoes[step.correta])}</div>`;
    const last = s.stepIndex === s.steps.length - 1;
    const line = s.araraLine || araraLineFor(step, ok);
    return `<div class="feedback ${ok ? 'ok' : 'err'}" role="status"><div class="fb-head"><span class="fb-ico" aria-hidden="true">${ok ? '✓' : '↺'}</span><p class="fb-title">${ok ? 'Isso! Mandou bem.' : 'Quase! O Professor Arara traz a pista.'}</p>${ok ? `<span class="fb-xp">+${xp} XP</span>` : ''}</div><div class="arara-coach ${ok ? 'ok' : 'err'}">${araraSvg(ok ? 'comemora' : 'erro', 'arara-coach-art')}${araraBubble(line)}</div><div class="fb-text"><p>${rich(step.explicacao)}</p>${extra}</div><div class="fb-actions"><button class="btn btn-primary" data-action="next-step">${last ? 'Ver resultado' : 'Continuar'} ${icon('arrow')}</button></div></div>`;
  }
  function prepareOrder(step, s) {
    s.orderPool = shuffle(step.resposta.map((text, i) => ({ id: 'r' + i, text, isSentence: text.length > 24 })).concat((step.extras || []).map((text, i) => ({ id: 'e' + i, text, isSentence: text.length > 24 }))));
    s.orderPicked = [];
  }
  function nextStep() {
    const s = session; if (!s || !s.checked) return;
    if (s.stepIndex + 1 >= s.steps.length) { finishSession(); return; }
    s.stepIndex++; s.checked = false; s.selected = null; s.lastCorrect = false; s.orderPicked = []; s.araraLine = null;
    const step = s.steps[s.stepIndex]; if (step.tipo === 'order') prepareOrder(step, s);
    render({ focus: 'question' }); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function answer(value, fromOrder = false) {
    const s = session; if (!s || s.mode !== 'quiz' || s.checked) return;
    const step = s.steps[s.stepIndex]; let ok = false;
    if (step.tipo === 'order') {
      const pickedTexts = s.orderPicked.map(id => s.orderPool.find(t => t.id === id).text);
      ok = pickedTexts.length === step.resposta.length && pickedTexts.every((t, i) => t === step.resposta[i]);
      s.selected = pickedTexts.join(' ');
    } else { s.selected = value; ok = value === step.correta; }
    s.checked = true; s.lastCorrect = ok; s.araraLine = araraLineFor(step, ok);
    if (ok) s.correct++;
    s.results.push({ key: step.key, ok: ok, lessonId: step.lessonId, stepIndex: step.stepIndex });
    render({ focus: 'feedback' });
  }
  function checkWriting() {
    const s = session; if (!s || s.mode !== 'quiz' || s.checked) return;
    const step = s.steps[s.stepIndex]; if (step.tipo !== 'escrita') return;
    const area = $('#writing-area'); const text = (area ? area.value : '').trim(); const min = step.minPalavras || 30;
    if (countWords(text) < min) { toast(`Escreva pelo menos ${min} palavras para comparar com o modelo.`); return; }
    s.selected = text; s.checked = true; s.lastCorrect = true; s.araraLine = araraLineFor(step, true); s.correct++;
    s.results.push({ key: step.key, ok: true, lessonId: step.lessonId, stepIndex: step.stepIndex });
    render({ focus: 'feedback' });
  }
  function finishSession() {
    const s = session; const total = s.steps.length; const correct = s.correct; const pct = Math.round(correct / total * 100);
    rollover();
    let gained;
    if (s.type === 'lesson') gained = correct * 10 + 20;
    else gained = correct * 5;
    if (correct === total) state.stats.perfect++;
    if (s.type === 'lesson') {
      const id = s.lesson.id; const prev = state.progress[id] || { melhor: 0, tentativas: 0 };
      const first = !prev.concluida;
      state.progress[id] = { concluida: true, melhor: Math.max(prev.melhor || 0, pct), tentativas: (prev.tentativas || 0) + 1 };
      if (first) state.stats.lessons++;
    } else state.stats.reviews++;
    state.stats.sessions++;
    if (s.type === 'review') state.stats.reviewCorrect += correct;
    state.xp += gained; state.today.xp += gained; state.days[dayKey()] = (state.days[dayKey()] || 0) + gained;
    const today = dayKey(), yesterday = dayKey(addDays(new Date(), -1));
    if (state.lastStudy !== today) { state.streak = state.lastStudy === yesterday ? state.streak + 1 : 1; state.lastStudy = today; }
    s.results.forEach(r => { if (r.ok) delete state.missed[r.key]; else state.missed[r.key] = { lessonId: r.lessonId, stepIndex: r.stepIndex }; });
    save();
    const next = nextLesson();
    result = { type: s.type, lesson: s.lesson, total, correct, pct, gained, bonus: s.type === 'lesson' ? 20 : 0, nextId: next ? next.id : null, missedCount: missedList().length, hours: new Date().getHours() };
    session = null; view = 'result';
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- Resultado ---------- */
  function resultHtml() {
    const r = result; if (!r) return '';
    const isReview = r.type === 'review';
    const hasWriting = !isReview && Array.isArray(r.lesson.passos) && r.lesson.passos.some(p => p.tipo === 'escrita');
    const title = hasWriting && r.pct === 100 ? 'Prática de escrita concluída.' : r.pct === 100 ? (isReview ? 'Revisão impecável!' : 'Gabaritou! Que beleza.') : r.pct >= 60 ? (isReview ? 'Revisão concluída.' : 'Você avançou mais um passo.') : (isReview ? 'Revisão feita. Sem pressa.' : 'Aula concluída. Sem pressa.');
    const msg = hasWriting && r.pct === 100 ? 'Você produziu seu texto e comparou com o modelo. Para evoluir, escolha uma coisa para melhorar e reescreva quando quiser.' : r.pct === 100 ? 'Você acertou tudo. Agora tente explicar a regra com suas palavras: ensinar é a melhor forma de fixar.' : r.pct >= 60 ? 'Cada questão respondida deixou uma pista. As que escaparam voltam na revisão sob medida.' : 'Errar faz parte de aprender. O importante é que você terminou. As questões que escaparam vão voltar para uma segunda chance.';
    const nextLabel = r.nextId ? 'Continuar na trilha' : r.missedCount ? 'Revisar pontos fracos' : 'Rever uma aula';
    const nextAction = r.nextId ? `data-action="start-lesson" data-id="${r.nextId}"` : r.missedCount ? 'data-action="start-review"' : `data-action="start-lesson" data-id="${lessonsFlat[0].id}"`;
    const again = isReview ? (r.missedCount ? `<button class="btn btn-ghost" data-action="start-review">${icon('refresh')} Revisar de novo</button>` : '') : `<button class="btn btn-ghost" data-action="start-lesson" data-id="${r.lesson.id}">${icon('refresh')} Refazer aula</button>`;
    const take = !isReview && r.lesson.dica ? `<div class="result-take"><strong>Para levar para a vida</strong><p>${rich(r.lesson.dica)}</p></div>` : isReview ? `<div class="result-take"><strong>Como funcionou</strong><p>As questões certas saíram da revisão. As que ainda escaparam continuam guardadas para a próxima.</p></div>` : '';
    const elapsed = state.stats.sessions;
    return `<div class="view"><div class="result-wrap"><section class="result-card" aria-labelledby="result-title"><div class="confetti" id="confetti" aria-hidden="true"></div><div class="result-hero">${araraSvg(r.pct === 100 ? 'comemora' : r.pct >= 60 ? 'aceno' : 'dica', 'arara-result')}<div class="score">${r.pct}%<small>aproveitamento nesta sessão</small></div></div><span class="eyebrow">${isReview ? 'Revisão concluída' : 'Aula concluída'} · ${isReview ? `${r.total} questões` : `${esc(r.lesson.trilhaIcone)} ${esc(r.lesson.trilhaTitulo)}`}</span><h1 id="result-title" tabindex="-1" data-autofocus>${title}</h1><p>${msg}</p><div class="result-stats"><div class="rs-item"><strong>${r.correct}/${r.total}</strong><small>${hasWriting ? 'etapas concluídas' : 'acertos'}</small></div><div class="rs-item"><strong>+${r.gained}</strong><small>XP nesta sessão</small></div><div class="rs-item"><strong>${state.streak}</strong><small>${state.streak === 1 ? 'dia de sequência' : 'dias de sequência'}</small></div></div>${take}<div class="result-actions"><button class="btn btn-primary" ${nextAction}>${icon('arrow')} ${nextLabel}</button></div><div class="result-secondary"><button class="btn btn-ghost btn-sm" data-nav="home">Voltar ao início</button>${again}${r.missedCount && !isReview ? `<button class="btn btn-ghost btn-sm" data-action="start-review">${icon('refresh')} Revisar erros (${r.missedCount})</button>` : ''}</div><p class="muted" style="font-size:.78rem;margin:18px 0 0">Sessão ${elapsed} concluída. Sem cobrança: volte quando quiser.</p></section></div></div>`;
  }
  function fireConfetti() {
    const box = $('#confetti'); if (!box) return; if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#F4B740', '#D9482B', '#0E7C74', '#2E5AAC', '#7B5CD6', '#FFE3A0'];
    let html = '';
    for (let i = 0; i < 34; i++) { const left = Math.random() * 100; const dx = (Math.random() * 160 - 80).toFixed(0); const rot = (Math.random() * 900 - 450).toFixed(0); const d = (1.8 + Math.random() * 1.8).toFixed(2); const delay = (Math.random() * .5).toFixed(2); html += `<i style="left:${left}%;background:${colors[i % colors.length]};--dx:${dx}px;--rot:${rot}deg;--d:${d}s;--delay:${delay}s"></i>`; }
    box.innerHTML = html;
  }

  /* ---------- Diálogos ---------- */
  function askDialog({ title, text, ok = 'Confirmar', cancel = 'Cancelar', art = '🫧', danger = false }) {
    return new Promise(resolve => {
      $('#modal-title').textContent = title; $('#modal-text').textContent = text; $('.modal-art').textContent = art;
      const okBtn = $('#modal-ok'), cancelBtn = $('#modal-cancel');
      okBtn.textContent = ok; cancelBtn.textContent = cancel; okBtn.classList.toggle('danger', danger); cancelBtn.style.display = cancel === null ? 'none' : '';
      let done = false;
      const finish = val => { if (done) return; done = true; modal.close(); okBtn.onclick = null; cancelBtn.onclick = null; modal.oncancel = null; resolve(val); };
      okBtn.onclick = () => finish(true); cancelBtn.onclick = () => finish(false); modal.oncancel = e => { e.preventDefault(); finish(false); };
      if (typeof modal.showModal === 'function') modal.showModal(); else finish(window.confirm(text));
    });
  }
  let toastTimer = null;
  function toast(msg) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200); }

  async function closeLesson() {
    if (!session) { setView('home'); return; }
    if (session.results.length === 0) { session = null; setView('home'); return; }
    const ok = await askDialog({ title: 'Sair da aula agora?', text: 'As respostas desta sessão não serão salvas. Você pode começar de novo quando quiser.', ok: 'Sair da aula', cancel: 'Ficar e continuar', art: '🚪', danger: true });
    if (ok) { session = null; setView('home'); }
  }

  /* ---------- Eventos ---------- */
  function goHome() { if (session) { closeLesson(); return; } setView('home'); }
  function onActionClick(e) {
    const nav = e.target.closest('[data-nav]');
    if (nav) { setView(nav.dataset.nav); return; }
    const brand = e.target.closest('[data-action="home"]');
    if (brand || e.target.closest('.brand')) { goHome(); return; }
    const actionEl = e.target.closest('[data-action]');
    if (actionEl && !session) {
      const a = actionEl.dataset.action;
      if (a === 'start-lesson') { startLesson(actionEl.dataset.id); return; }
      if (a === 'start-review') { startReview(); return; }
      if (a === 'set-goal') { state.goal = Number(actionEl.dataset.goal); save(); renderChrome(); main.innerHTML = profileHtml(); main.querySelector(`.goal-opt[data-goal="${state.goal}"]`)?.focus(); toast('Meta diária atualizada.'); return; }
      if (a === 'reset') { resetProgress(); return; }
      if (a === 'export-progress') { exportProgress(); return; }
      if (a === 'import-progress') { const inp = $('#import-file'); if (inp) inp.click(); return; }
    }
    const token = e.target.closest('[data-token]');
    if (token && session && !session.checked) {
      const s = session; const id = token.dataset.token; const step = s.steps[s.stepIndex]; if (step.tipo !== 'order') return;
      if (!s.orderPicked.includes(id) && s.orderPicked.length < step.resposta.length) { s.orderPicked.push(id); renderSession({ keepQuestion: true, focus: 'question' }); }
      return;
    }
    const rem = e.target.closest('[data-token-remove]');
    if (rem && session && !session.checked) {
      const s = session; s.orderPicked = s.orderPicked.filter(id => id !== rem.dataset.tokenRemove); renderSession({ keepQuestion: true }); return;
    }
    const choice = e.target.closest('[data-choice]');
    if (choice && session && !session.checked) { answer(Number(choice.dataset.choice)); return; }
    const judge = e.target.closest('[data-judge]');
    if (judge && session && !session.checked) { answer(judge.dataset.judge === 'true'); return; }
    if (!actionEl) return;
    const act = actionEl.dataset.action;
    if (act === 'close-lesson') { closeLesson(); return; }
    if (act === 'learn-next') {
      const s = session; if (!s || s.mode !== 'learn') return;
      if (s.learnIndex + 1 < s.lesson.aprenda.length) { s.learnIndex++; render({ focus: 'heading' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else { s.mode = 'quiz'; const step = s.steps[0]; if (step.tipo === 'order') prepareOrder(step, s); render({ focus: 'question' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      return;
    }
    if (act === 'skip-learn') {
      const s = session; if (!s) return; s.skippedLearn = true; s.mode = 'quiz'; const step = s.steps[0]; if (step.tipo === 'order') prepareOrder(step, s); render({ focus: 'question' }); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    if (act === 'check-order') { answer(null, true); return; }
    if (act === 'check-writing') { checkWriting(); return; }
    if (act === 'next-step') { nextStep(); return; }
  }
  async function resetProgress() {
    const ok = await askDialog({ title: 'Zerar todo o progresso?', text: 'Isso apaga aulas concluídas, XP, sequência, selos e questões da revisão. Não há como desfazer.', ok: 'Sim, zerar tudo', cancel: 'Manter meu progresso', art: '🧹', danger: true });
    if (!ok) return;
    state = fresh(); save(); renderChrome(); setView('home'); toast('Progresso zerado. Um novo começo!');
  }
  document.addEventListener('click', onActionClick);
  document.addEventListener('change', e => {
    if (e.target && e.target.id === 'import-file' && e.target.files && e.target.files[0]) { importProgress(e.target.files[0]); e.target.value = ''; }
  });
  document.addEventListener('input', e => {
    if (e.target && e.target.id === 'lib-search') filterLibrary();
    if (e.target && e.target.id === 'writing-area') {
      const s = session; if (!s || s.mode !== 'quiz') return; const step = s.steps[s.stepIndex]; if (!step || step.tipo !== 'escrita') return;
      const min = step.minPalavras || 30; const n = countWords(e.target.value); const c = $('#wc-count'); if (c) { c.textContent = `${n} ${n === 1 ? 'palavra' : 'palavras'}`; c.classList.toggle('ok', n >= min); }
      const btn = main.querySelector('[data-action="check-writing"]'); if (btn) btn.disabled = n < min;
    }
  });
  document.addEventListener('keydown', e => {
    if (modal.open) return;
    if (e.key === 'Escape' && session && !e.target.closest('input,textarea')) { closeLesson(); return; }
    const brand = e.target.closest && e.target.closest('.brand'); if (brand && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goHome(); return; }
    if (!session) return;
    const tag = (e.target.tagName || '').toLowerCase(); if (['input', 'textarea', 'select'].includes(tag)) return;
    const s = session;
    if (s.mode === 'quiz' && s.checked && e.key === 'Enter') {
      if (tag === 'button') return; e.preventDefault(); nextStep(); return;
    }
    if (s.mode !== 'quiz' || s.checked) return;
    const step = s.steps[s.stepIndex];
    if (step.tipo === 'choice' || step.tipo === 'cloze') {
      const n = Number(e.key); if (n >= 1 && n <= step.opcoes.length) { e.preventDefault(); answer(n - 1); }
    } else if (step.tipo === 'judge') {
      if (e.key === '1') { e.preventDefault(); answer(true); } else if (e.key === '2') { e.preventDefault(); answer(false); }
    } else if (step.tipo === 'order' && e.key === 'Enter') {
      if (s.orderPicked.length === step.resposta.length && tag !== 'button') { e.preventDefault(); answer(null, true); }
    }
  });

  /* ---------- Início ---------- */
  $$('[data-icon]').forEach(el => { const svg = ICONS[el.dataset.icon]; if (svg) el.innerHTML = svg; });
  const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4C16.5 10 8 19.5 8 26a12 12 0 0 0 24 0c0-6.5-8.5-16-12-22Z" fill="#F4B740" stroke="#17233B" stroke-width="3" stroke-linejoin="round"/><path d="M12 25c1-5 4-9 6.5-12.5" fill="none" stroke="#FFE3A0" stroke-width="2.4" stroke-linecap="round"/><circle cx="15.5" cy="25.5" r="1.8" fill="#17233B"/><circle cx="24.5" cy="25.5" r="1.8" fill="#17233B"/><path d="M15.8 29.5q4.2 4 8.4 0" stroke="#17233B" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
  $$('.brand-mark').forEach(el => { el.innerHTML = LOGO; });
  rollover();
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().then(g => { persistGranted = !!g; if (view === 'profile') render(); }).catch(() => {});
  }
  setView('home', { keepScroll: true });
  /* ---------- Funcionamento offline e atualizações ---------- */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; window.location.reload(); } });
    navigator.serviceWorker.register('sw.js').then(reg => {
      const offer = worker => {
        askDialog({ title: 'Nova versão disponível', text: 'Atualizamos as aulas e o visual. Atualizar agora? Seu progresso continua salvo.', ok: 'Atualizar agora', cancel: 'Depois', art: '✨' })
          .then(yes => { if (yes) worker.postMessage({ type: 'SKIP_WAITING' }); });
      };
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) offer(nw); });
      });
      // Verifica atualizações ao voltar para o app
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => { /* app segue funcionando online sem cache */ });
  }
  // Gancho de diagnóstico para conferências automatizadas (não altera a experiência).
  window.__LV_APP__ = { state: () => state, session: () => session, result: () => result, startLesson, startReview, nextLesson, lessonsFlat, setView };
})();
