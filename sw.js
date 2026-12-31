/* Maktab Plan Offline-First Service Worker (Markazul Quran Was Sunnah) */
const SHELL_CACHE = 'maktab-plan-shell-v1.0.0';
const ASSET_CACHE = 'maktab-plan-assets-v1.0.0';
const ACTIVE_CACHES = new Set([SHELL_CACHE, ASSET_CACHE]);
const FETCH_TIMEOUT_MS = 4500;
const INSTALL_TIMEOUT_MS = 15000;

const CRITICAL_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/data_portals.js',
  './js/data_fields_db.js',
  './js/data_workflows.js',
  './js/ui_prototype.js',
  './js/app.js',
  './fonts/AlQuranNeov5x1.woff2',
  './assets/logo.jpg',
  './assets/logo.png'
];

const OPTIONAL_VISUAL_ASSETS = [
  './assets/designs/01_public_design.jpg',
  './assets/designs/02_admin_design.jpg',
  './assets/designs/03_ustad_design.jpg',
  './assets/designs/04_parent_design.jpg',
  './assets/art/01_ecosystem_4_portals.jpg',
  './assets/art/02_hifz_fsrs_journey.jpg',
  './assets/art/03_shariah_zakat_firewall.jpg',
  './assets/art/04_hostel_matbakh_sync.jpg',
  './assets/art/05_voice_whatsapp_ux.jpg',
  './assets/art/06_purdah_safety_library.jpg'
];

function isCacheable(resp) {
  if (!resp || resp.status !== 200 || resp.type !== 'basic' || resp.redirected) return false;
  const cc = (resp.headers.get('cache-control') || '').toLowerCase();
  if (cc.includes('no-store')) return false;
  return true;
}

function isValidMime(urlStr, resp) {
  if (!resp) return false;
  const ct = (resp.headers.get('content-type') || '').toLowerCase();
  const path = new URL(urlStr).pathname.toLowerCase();
  if (path.endsWith('.html') || path.endsWith('/')) return !ct || ct.includes('text/html');
  if (path.endsWith('.js')) return !ct || ct.includes('javascript') || ct.includes('ecmascript');
  if (path.endsWith('.css')) return !ct || ct.includes('text/css');
  if (path.endsWith('.json')) return !ct || ct.includes('json');
  return !ct.includes('text/html');
}

async function fetchWithTimeout(url, init, ms) {
  if (typeof AbortController === 'undefined' || !ms) return fetch(url, init);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, Object.assign({}, init || {}, { signal: ctrl.signal }));
  } finally {
    clearTimeout(timer);
  }
}

async function cleanResponse(resp) {
  if (!resp || !resp.redirected) return resp;
  const headers = new Headers(resp.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  const buf = await resp.arrayBuffer();
  return new Response(buf, { status: resp.status, statusText: resp.statusText, headers });
}

let warmRunning = false;
async function warmOptionalAssets() {
  if (warmRunning) return;
  warmRunning = true;
  try {
    const cache = await caches.open(ASSET_CACHE);
    const queue = OPTIONAL_VISUAL_ASSETS.slice();
    const workers = Array.from({ length: 2 }, async () => {
      while (queue.length) {
        const assetUrl = queue.shift();
        try {
          const hit = await cache.match(assetUrl, { ignoreVary: true });
          if (hit) continue;
          const resp = await fetchWithTimeout(assetUrl, { credentials: 'same-origin' }, INSTALL_TIMEOUT_MS);
          const fullUrl = new URL(assetUrl, self.registration.scope).href;
          if (isCacheable(resp) && isValidMime(fullUrl, resp)) {
            await cache.put(assetUrl, await cleanResponse(resp));
          }
        } catch (_) { }
      }
    });
    await Promise.all(workers);
  } catch (_) {
  } finally {
    warmRunning = false;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(CRITICAL_SHELL_ASSETS.map(async (assetUrl) => {
      const fullUrl = new URL(assetUrl, self.registration.scope).href;
      const resp = await fetchWithTimeout(assetUrl, { cache: 'reload', credentials: 'same-origin' }, INSTALL_TIMEOUT_MS);
      if (!resp || !resp.ok || resp.type !== 'basic' || !isValidMime(fullUrl, resp)) {
        throw new Error('Failed to precache critical asset: ' + assetUrl);
      }
      await cache.put(assetUrl, await cleanResponse(resp));
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith('maktab-plan-') && !ACTIVE_CACHES.has(k))
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
  // Non-blocking background visual warmup so activate never stalls fetch events
  warmOptionalAssets();
});

self.addEventListener('message', (event) => {
  if (event && event.origin && event.origin !== self.location.origin) return;
  const data = event && event.data;
  const type = typeof data === 'string' ? data : (data && data.type);
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (type === 'WARM_ASSETS') {
    warmOptionalAssets();
  }
});

async function networkFirst(event, request, cacheName, timeoutMs) {
  let netResp = null;
  try {
    netResp = await fetchWithTimeout(request.url, { cache: 'no-cache', credentials: 'same-origin' }, timeoutMs);
    if (isCacheable(netResp) && isValidMime(request.url, netResp)) {
      const clone = netResp.clone();
      const putTask = caches.open(cacheName).then((c) => c.put(request, clone)).catch(() => { });
      if (event && typeof event.waitUntil === 'function') event.waitUntil(putTask);
      return netResp;
    }
  } catch (_) { }

  const cached = await caches.match(request, { ignoreVary: true });
  if (cached) return cached;
  return netResp || Response.error();
}

async function cacheFirst(event, request, cacheName) {
  const cached = await caches.match(request, { ignoreVary: true });
  if (cached) return cached;
  try {
    const netResp = await fetch(request.url, { credentials: 'same-origin' });
    if (isCacheable(netResp) && isValidMime(request.url, netResp)) {
      const clone = netResp.clone();
      const putTask = caches.open(cacheName).then((c) => c.put(request, clone)).catch(() => { });
      if (event && typeof event.waitUntil === 'function') event.waitUntil(putTask);
    }
    return netResp;
  } catch (_) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const scopePath = new URL(self.registration.scope).pathname;
  const relPath = url.pathname.startsWith(scopePath)
    ? url.pathname.slice(scopePath.length)
    : url.pathname.replace(/^\/+/, '');

  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const netResp = await fetchWithTimeout('./index.html', { cache: 'no-cache', credentials: 'same-origin' }, FETCH_TIMEOUT_MS);
        if (isCacheable(netResp) && isValidMime(new URL('./index.html', self.registration.scope).href, netResp)) {
          const clean = await cleanResponse(netResp);
          const clone = clean.clone();
          event.waitUntil(
            caches.open(SHELL_CACHE).then((c) => Promise.all([c.put('./', clone.clone()), c.put('./index.html', clone)])).catch(() => { })
          );
          return clean;
        }
        if (netResp && netResp.ok) return await cleanResponse(netResp);
      } catch (_) { }
      const shell = await caches.open(SHELL_CACHE);
      const hit = (await shell.match('./index.html', { ignoreVary: true })) || (await shell.match('./', { ignoreVary: true }));
      if (hit) return hit;
      return new Response('<!DOCTYPE html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Offline - Maktab Plan</title><body style="font-family:system-ui,sans-serif;padding:24px;background:#FAF8F3;color:#0F172A;"><h1>Currently Offline</h1><p>Please reconnect once to load the Maktab Plan blueprint.</p></body></html>', {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    })());
    return;
  }

  if (/^fonts\//i.test(relPath) || event.request.destination === 'font') {
    event.respondWith(cacheFirst(event, event.request, ASSET_CACHE));
    return;
  }

  if (/^assets\//i.test(relPath)) {
    event.respondWith(cacheFirst(event, event.request, ASSET_CACHE));
    return;
  }

  event.respondWith(networkFirst(event, event.request, SHELL_CACHE, FETCH_TIMEOUT_MS));
});
