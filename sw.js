const CACHE_NAME = "free-movies-cache-v1";

const CORE_ASSETS = [
    "/index.html",
    "/style.css",
    "/script.js",
    "/lang.js",
    "/movies.js",
    "/favicon.svg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((names) =>
            Promise.all(
                names.map((name) => {
                    if (name !== CACHE_NAME) return caches.delete(name);
                })
            )
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);

    // TMDb API so'rovlarini keshlamaymiz - har doim internetdan olamiz
    if (url.hostname.includes("themoviedb.org")) {
        return;
    }

    // Faqat GET so'rovlarini keshlaymiz, va faqat o'z saytimizdan
    if (event.request.method !== "GET" || url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        caches.match(event.request).then((cached) => {
            if (cached) return cached;

            return fetch(event.request)
                .then((response) => {
                    if (response.ok) {
                        const responseClone = response.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, responseClone);
                        });
                    }
                    return response;
                })
                .catch(() => caches.match("/index.html"));
        })
    );
});
