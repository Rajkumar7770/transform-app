// Basic Service Worker for PWA Installation
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Do nothing, just need the fetch event to satisfy PWA criteria
});
