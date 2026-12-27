importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

const CACHE_NAME = "kidchat-sw-v75-2";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("kidchat-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => { if (event.request.mode !== "navigate") return; event.respondWith(fetch(event.request, { cache: "no-store" }).then((response) => { const copy = response.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {}); return response; }).catch(() => caches.match(event.request, { ignoreSearch: true }))); });

self.addEventListener("push", (event) => {
  if (!event.data) return;
  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    return;
  }
  const data = payload.data || payload;
  if (!data.title && !data.body) return;

  const isCall = data.type === "incoming_call";
  const options = {
    body: data.body || "Tap to open KidChat",
    icon: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    badge: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    tag: isCall ? "incoming-call" : data.tag || "kidchat-push",
    renotify: true,
    requireInteraction: isCall,    silent: false,
    vibrate: isCall ? [500, 200, 500, 200, 500, 200, 800] : [150],
    actions: isCall
      ? [
          { action: "answer", title: "📞 Answer" },
          { action: "decline", title: "✕ Decline" }
        ]
      : [],
    data: { url: data.url || "./", roomId: data.roomId || "" }
  };

  event.waitUntil(self.registration.showNotification(data.title || "KidChat", options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  // Answer and Decline both open the app (callAction tells it which).

  const rawUrl = (event.notification && event.notification.data && event.notification.data.url) || "./";
  const target = new URL(rawUrl, self.registration.scope); if (event.action) target.searchParams.set("callAction", event.action); const targetUrl = target.href;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith(self.registration.scope) && "focus" in client) {
          return client.navigate(targetUrl).then(() => client.focus()).catch(() => client.focus());
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
