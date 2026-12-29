/* Lets the browser show a Reward Card notification even when reward-approve.html is closed. */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAKcuQ7nfFIXl_N0-7JJLXUwfaLh4XzIDA",
  authDomain: "bhagavanimit.firebaseapp.com",
  projectId: "bhagavanimit",
  storageBucket: "bhagavanimit.firebasestorage.app",
  messagingSenderId: "267390798729",
  appId: "1:267390798729:web:768d483367cc853ff42f58"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const n = payload.notification || {};
  self.registration.showNotification(n.title || "Reward Card", {
    body: n.body || "",
    icon: "/abhi/img/reward-icon-192.png",
    badge: "/abhi/img/reward-icon-192.png",
    data: {url: (payload.fcmOptions && payload.fcmOptions.link) || "/abhi/reward-approve.html"}
  });
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/abhi/reward-approve.html";
  e.waitUntil(clients.openWindow(url));
});
