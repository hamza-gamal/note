const CACHE_NAME = "codev-axis-offline-v92";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./style.css?v=63",
  "./script.js?v=68",
  "./firebase-config.js?v=9",
  "./logo.png?v=1",
  "./favicon.png?v=1",
  "./avatar.png",
  "./images/codev-brand.png"
];
const EXTERNAL_ASSETS = [
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css",
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth-compat.js",
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore-compat.js"
];

async function cacheExternalAsset(cache, url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    await cache.put(url, response.clone());

    if (url.includes("font-awesome") && response.headers.get("content-type")?.includes("text/css")) {
      const css = await response.text();
      const fonts = [...css.matchAll(/url\((['"]?)([^'")]+\.woff2)\1\)/g)]
        .map(match => new URL(match[2], url).href);
      await Promise.all(fonts.map(async fontUrl => {
        try {
          const fontResponse = await fetch(fontUrl);
          if (fontResponse.ok) await cache.put(fontUrl, fontResponse);
        } catch (error) {
          console.warn("Could not cache an icon font for offline use:", error);
        }
      }));
    }
  } catch (error) {
    try {
      const response = await fetch(url, { mode: "no-cors" });
      if (response.type === "opaque") await cache.put(url, response);
      else console.warn("Could not cache an online dependency:", url, error);
    } catch (fallbackError) {
      console.warn("Could not cache an online dependency:", url, fallbackError);
    }
  }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_ASSETS.map(async asset => {
      const request = new Request(asset, { cache: "no-store" });
      const response = await fetch(request);
      if (!response.ok) throw new Error(`Could not cache app asset: ${asset}`);
      await cache.put(request, response);
    }));
    await Promise.all(EXTERNAL_ASSETS.map(url => cacheExternalAsset(cache, url)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("codev-note-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const isStaticResource = request.destination === "script"
    || request.destination === "style"
    || request.destination === "font"
    || request.destination === "image";

  if (url.origin !== self.location.origin && !isStaticResource) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {
      ignoreVary: url.origin !== self.location.origin
    });

    if (url.origin !== self.location.origin && cached) return cached;

    try {
      const response = url.origin === self.location.origin
        ? await fetch(request.url, { cache: "no-store", credentials: request.credentials })
        : await fetch(request);
      if (response.ok || response.type === "opaque") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (cached) return cached;
      if (request.mode === "navigate") {
        return (await cache.match("./index.html")) || Response.error();
      }
      throw error;
    }
  })());
});
