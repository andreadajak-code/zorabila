// Push notification service worker
self.addEventListener("push", (event) => {
  let data = { title: "Zora Bila", body: "New notification" };
  try {
    data = event.data.json();
  } catch {
    // fallback
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/placeholder.svg",
      badge: "/placeholder.svg",
      tag: data.tag || "default",
      data: { url: "/admin" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/admin";
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(url) && "focus" in client) {
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
