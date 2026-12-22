/* Língua Viva — conteúdo autoral e didático.
   Formato compacto: window.LV.add({...}) adiciona uma trilha. */
(function () {
  window.LV = window.LV || { trilhas: [] };
  window.LV.add = function (trilha) { this.trilhas.push(trilha); };
})();
