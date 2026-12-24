/* Língua Viva — service worker: funcionamento offline e atualizações.
   Ao alterar qualquer arquivo do app, aumente APP_VERSION para publicar a atualização. */
const APP_VERSION = 'v7';
const CACHE = `lingua-viva-${APP_VERSION}`;
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './assets/fonts/fraunces.woff2',
  './assets/fonts/nunito.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './content/00-core.js',
  './content/01-pontuacao.js',
  './content/02-verbos.js',
  './content/03-adverbios.js',
  './content/04-ortografia.js',
  './content/05-concordancia.js',
  './content/06-crase.js',
  './content/07-sintaxe.js',
  './content/08-coesao.js',
  './content/09-variacao.js',
  './content/10-estilo.js',
  './content/11-biblioteca.js',
  './content/12-leitura.js',
  './content/13-redacao.js',
  './content/14-agnaldo.js',
  './content/15-concursos.js',
  './content/16-expansao.js',
  './content/versao.js',
  './content/loader.js',
  './icons/agnaldo/aceno.webp',
  './icons/agnaldo/dica.webp',
  './icons/agnaldo/comemora.webp',
  './icons/agnaldo/erro.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('lingua-viva-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Conteúdo em JSON: busca na rede primeiro, para receber atualizações; sem rede, usa a cópia salva
  if (url.pathname.endsWith('.json')) {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }

  // Navegação: entrega o app mesmo sem internet
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then(cached => cached || fetch(req))
    );
    return;
  }

  // Demais arquivos: cache primeiro, rede como reserva (e guarda o que for novo)
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => new Response('', { status: 504, statusText: 'Offline' }));
    })
  );
});
