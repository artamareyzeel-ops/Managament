// ============================================================================
// OUR FUTURE v26a-v2 — SERVICE WORKER (WEB PUSH, APP ICON BADGE & STATIC CHIBI CACHE)
// ============================================================================

const STATIC_CACHE = 'our-future-static-v26a2';
const STATIC_ASSETS = [
  './manifest.json',
  './assets/chibi/chibi-0.png',
  './assets/chibi/chibi-1.png',
  './assets/chibi/chibi-2.png',
  './assets/chibi/chibi-3.png',
  './assets/chibi/chibi-4.png',
  './assets/chibi/chibi-5.png',
  './assets/chibi/chibi-6.png',
  './assets/chibi/chibi-7.png',
  './assets/chibi/chibi-8.png',
  './assets/chibi/chibi-9.png',
  './assets/chibi/chibi-male.png',
  './assets/chibi/chibi-female.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== STATIC_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first khusus aset gambar chibi & manifest agar muat instan 0ms (kode HTML/JS/CSS tetap selalu fresh dari jaringan)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  try {
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.includes('/assets/chibi/') || url.pathname.includes('/assets/chibi-pro/') || url.pathname.includes('/assets/skins/') || url.pathname.includes('/assets/frames/') || url.pathname.endsWith('/manifest.json')) {
      event.respondWith(
        caches.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok) {
              const clone = res.clone();
              caches.open(STATIC_CACHE).then((c) => c.put(req, clone)).catch(() => {});
            }
            return res;
          });
        })
      );
    }
  } catch (_) {}
});

// Terima Web Push saat aplikasi sedang ditutup (background)
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (_) {
    data = { body: event.data ? event.data.text() : 'Ada interaksi baru di Our Future!' };
  }

  const title = String(data.title || 'Our Future ♥');
  const body = String(data.body || 'Pasanganmu baru saja berinteraksi di ruang kita!');
  const badgeCount = Math.max(0, Number(data.badge ?? 1) || 0);
  const targetUrl = String(data.url || './');
  const iconUrl = String(data.icon || './assets/chibi/chibi-0.png');
  const tag = String(data.tag || 'our-future-activity');

  const tasks = [];

  if (self.navigator && typeof self.navigator.setAppBadge === 'function') {
    if (badgeCount > 0) {
      tasks.push(self.navigator.setAppBadge(badgeCount).catch(() => {}));
    } else if (typeof self.navigator.clearAppBadge === 'function') {
      tasks.push(self.navigator.clearAppBadge().catch(() => {}));
    }
  }

  tasks.push(
    self.registration.showNotification(title, {
      body,
      icon: iconUrl,
      badge: iconUrl,
      tag,
      renotify: true,
      data: { url: targetUrl, openBell: true }
    })
  );

  event.waitUntil(Promise.all(tasks));
});

// Buka atau fokuskan aplikasi Our Future saat notifikasi diketuk
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || './';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({ type: 'PUSH_OPENED' });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

// Sinkronisasi lencana dari halaman utama aplikasi
self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'SET_BADGE' && self.navigator && typeof self.navigator.setAppBadge === 'function') {
    const n = Math.max(0, Number(msg.count || 0));
    if (n > 0) {
      self.navigator.setAppBadge(n).catch(() => {});
    } else if (typeof self.navigator.clearAppBadge === 'function') {
      self.navigator.clearAppBadge().catch(() => {});
    }
  } else if (msg.type === 'CLEAR_BADGE' && self.navigator && typeof self.navigator.clearAppBadge === 'function') {
    self.navigator.clearAppBadge().catch(() => {});
  }
});
