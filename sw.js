self.addEventListener("install", function(event) {
  self.skipWaiting();
});

self.addEventListener("fetch", function(event) {});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>event.waitUntil(self.registration.showNotification('CJT Field Office',{
 body:'Open Field Office to review new alerts, reminders or your daily sheet.'
})))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(self.clients.openWindow('https://script.google.com/macros/s/AKfycbwUBUPc1ScXeSotqZYHuQoIiBQcvcevWvrqEglkseLO-dfSUmoOGhMdTCzncxWX8v8DyQ/exec'))
})
