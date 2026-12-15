const CACHE_NAME = "webui-lab-static-v3";
const STATIC_ASSETS = [
    "offline.html",
    "css/style.css",
    "js/aside.js",
    "js/auth.js",
    "js/cart.js",
    "js/catalog.js",
    "js/filter.js",
    "js/group-card.js",
    "js/home.js",
    "js/order-detail.js",
    "js/order.js",
    "js/orders.js",
    "js/product.js",
    "js/progress.js",
    "js/pwa.js",
    "js/recipient.js",
    "js/seller.js",
    "js/setting.js",
    "manifest.webmanifest",
    "images/logo.svg"
].map(asset => new URL(asset, self.registration.scope).href);
const STATIC_ASSET_URLS = new Set(STATIC_ASSETS);
const API_PATH = new URL("api/", self.registration.scope).pathname;

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(STATIC_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(cacheNames => Promise.all(
                cacheNames
                    .filter(cacheName => cacheName.startsWith("webui-lab-static-") && cacheName !== CACHE_NAME)
                    .map(cacheName => caches.delete(cacheName))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const requestUrl = new URL(request.url);

    if (
        request.method !== "GET"
        || requestUrl.origin !== self.location.origin
        || requestUrl.pathname.startsWith(API_PATH)
    ) {
        return;
    }

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(async () => {
                const offlinePage = await caches.match(new URL("offline.html", self.registration.scope).href);
                if (!offlinePage) {
                    throw new Error("Offline page is not available in the service worker cache.");
                }
                return offlinePage;
            })
        );
        return;
    }

    if (STATIC_ASSET_URLS.has(requestUrl.href)) {
        event.respondWith(
            fetch(request).then(async networkResponse => {
                if (networkResponse.ok) {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(request, networkResponse.clone());
                }
                return networkResponse;
            }).catch(async () => {
                const cachedResponse = await caches.match(request);
                if (!cachedResponse) {
                    throw new Error(`Offline asset is not available in the service worker cache: ${requestUrl.pathname}`);
                }
                return cachedResponse;
            })
        );
    }
});
