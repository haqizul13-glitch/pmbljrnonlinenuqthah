self.addEventListener('install', event => {
    console.log('Service Worker: Install');
});

self.addEventListener('activate', event => {
    console.log('Service Worker: Activate');
});

self.addEventListener('fetch', event => {
    console.log('Service Worker: Fetching', event.request.url);
});


const CACHE_NAME = "nuqthah-cache-v1";
const urlsToCache = [
    "/index.html",
    "/materi.html",
    "/style.css",
    "/materi.js",
    "/manifest.json"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});
