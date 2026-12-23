importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBgMz04BzFX4DERHsAGqKW0gcu9X3EvgfI",
  authDomain: "kidchat-fc8ea.firebaseapp.com",
  databaseURL: "https://kidchat-fc8ea-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "kidchat-fc8ea",
  storageBucket: "kidchat-fc8ea.firebasestorage.app",
  messagingSenderId: "46220994377",
  appId: "1:46220994377:web:5ac331bb8e108cbf5edc98"
});

const messaging = firebase.messaging();

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "KidChat";
  const options = {
    body: payload.notification?.body || "New message!",
    icon: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    badge: "https://cdn-icons-png.flaticon.com/512/134/134914.png",
    data: { url: payload.data?.url || "./index.html" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      return clients.openWindow(event.notification.data?.url || "./index.html");
    })
  );
});
