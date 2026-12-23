/* Língua Viva — carregador de conteúdo.
   Usa o conteúdo remoto (se configurado e mais novo) ou a cópia guardada no
   aparelho; se não houver nada, usa o conteúdo embutido. Só dados são lidos
   (JSON); nenhum código remoto é executado. Depois, carrega app.js. */
(function () {
  var KEY = 'lingua-viva-conteudo';
  var TIMEOUT = 3000;
  var cfg = window.LV_VERSAO || {};
  var bundled = cfg.versao || '0.0.0';

  function partes(v) { return String(v).split('.').map(function (n) { return parseInt(n, 10) || 0; }); }
  function maior(a, b) {
    var x = partes(a), y = partes(b);
    for (var i = 0; i < 3; i++) { var p = x[i] || 0, q = y[i] || 0; if (p !== q) return p > q; }
    return false;
  }
  function valido(d) {
    return d && typeof d.versao === 'string' && Array.isArray(d.trilhas) && d.trilhas.length >= 12 &&
      d.trilhas.every(function (t) { return t && t.id && typeof t.ordem === 'number' && Array.isArray(t.aulas) && t.aulas.length >= 4; });
  }
  function ativa() { return window.LV_VERSAO_ATIVA || bundled; }
  function aplicar(d) {
    window.LV.trilhas = d.trilhas;
    window.LV_VERSAO_ATIVA = d.versao;
  }
  function iniciarApp() {
    var s = document.createElement('script');
    s.src = 'app.js';
    document.body.appendChild(s);
  }

  // 1) cópia guardada no aparelho, se for mais nova que a embutida
  try {
    var guardado = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (guardado && valido(guardado.dados) && maior(guardado.dados.versao, bundled)) aplicar(guardado.dados);
  } catch (e) { /* ignora cópia inválida */ }

  // 2) versão remota, se configurada e online
  var url = cfg.conteudoUrl || '';
  if (!url || !navigator.onLine || typeof fetch !== 'function') return iniciarApp();

  var controle = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var limite = setTimeout(function () { if (controle) controle.abort(); }, TIMEOUT);

  fetch(url, { cache: 'no-cache', signal: controle ? controle.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (valido(d) && maior(d.versao, ativa())) {
        aplicar(d);
        try { localStorage.setItem(KEY, JSON.stringify({ dados: d, baixadoEm: new Date().toISOString() })); } catch (e) { /* sem espaço: usa só a memória */ }
      }
    })
    .catch(function () { /* sem rede ou arquivo inválido: segue com o que já existe */ })
    .then(function () { clearTimeout(limite); iniciarApp(); });
})();
