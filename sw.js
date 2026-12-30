const CACHE_VERSION = 'pickle-timer-v3-2026-12-29-compact';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});




