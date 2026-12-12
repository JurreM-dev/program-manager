let notificationChannel = null;
const pendingNotifications = [];

function openChannel() {
  if (notificationChannel) return;

  notificationChannel = new BroadcastChannel('notifications');
  notificationChannel.onmessage = handleNotification;
}

function closeChannel() {
  if (!notificationChannel) return;

  notificationChannel.close();
  notificationChannel = null;
}

openChannel();

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    openChannel();
    pendingNotifications.splice(0).forEach(showNotification);
  }
});

window.addEventListener('pagehide', closeChannel);
window.addEventListener('pageshow', openChannel);

function notificationUI(notification, timer = 5000) {
  const box = document.createElement("div");
  box.classList.add("notification");
  box.innerText = notification;
  document.getElementById("notificationPlace").appendChild(box);
  setTimeout(() => {
    box.remove();
  }, timer)
}

function showNotification(data) {
  if (data.type === "normal" || data.type === "warning") {
    notificationUI(data.message, data.time);
  }
}

function handleNotification(event) {
  if (document.visibilityState === 'hidden') {
    pendingNotifications.push(event.data);
    return;
  }

  showNotification(event.data);
}
