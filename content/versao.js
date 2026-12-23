/* Língua Viva — versão e origem do conteúdo.
   - versao: versão do conteúdo embutido no app. Aumente a cada publicação.
   - conteudoUrl: endereço HTTPS de um arquivo conteudo.json (gerado por
     scripts/build-conteudo.mjs). Se vazio, o app usa só o conteúdo embutido.
     Quando o arquivo remoto tiver versão mais nova, o app o usa e o guarda
     no aparelho, para funcionar offline. */
window.LV_VERSAO = {
  versao: '2.1.0',
  atualizado: '2026-12-22',
  idealizador: 'PV produções',
  conteudoUrl: '',
  revisaoPedagogica: 'pendente'
};
