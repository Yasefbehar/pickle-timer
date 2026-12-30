const CACHE_VERSION = 'pickle-timer-v4-2026-12-29-stable';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});




