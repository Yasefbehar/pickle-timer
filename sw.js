const CACHE_VERSION = 'pickle-timer-v2-2026-12-29-start-fix';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});




