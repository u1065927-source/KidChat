importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

self.addEventListener("fetch", () => {});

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

  const title = data.title || "KidChat";
  const isCall = data.type === "incoming_call";
  const options = {
    body: data.body || "Tap to open KidChat",
    icon: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    badge: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    tag: data.tag || "kidchat-push",
    renotify: true,
    requireInteraction: isCall,
    data: { url: data.url || "./" }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.navigate(targetUrl).catch(() => {});
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
