// ============================================================================
// OUR FUTURE v18 — SERVICE WORKER (WEB PUSH & APP ICON BADGE iOS / ANDROID)
// ============================================================================

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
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

  // 1. Update angka lencana di ikon Layar Utama (iOS 16.4+ PWA & Desktop PWA)
  if (self.navigator && typeof self.navigator.setAppBadge === 'function') {
    if (badgeCount > 0) {
      tasks.push(self.navigator.setAppBadge(badgeCount).catch(() => {}));
    } else if (typeof self.navigator.clearAppBadge === 'function') {
      tasks.push(self.navigator.clearAppBadge().catch(() => {}));
    }
  }

  // 2. Wajib tampilkan notifikasi visual (aturan Apple Safari iOS & Web Push spec)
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
