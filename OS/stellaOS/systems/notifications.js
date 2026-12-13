let notificationChannel = null;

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
  if (document.visibilityState === 'hidden') {
    closeChannel();
  } else {
    openChannel();
  }
});

window.addEventListener('pagehide', closeChannel);

function notificationUI(notification, timer) {
  const box = document.createElement("div");
  box.classList.add("notification");
  box.innerText = notification;
  document.getElementById("notificationPlace").appendChild(box);
  setTimeout(() => {
    box.remove();
  }, timer)
}

function handleNotification(event) {
  if(event.data.type === "normal") {
        notificationUI(event.data.message, event.data.time);
    } else if(event.data.type === "warning") {

    } else if(event.data.type === "open file") {
      openFile(event.data.path);
    }
}

notificationChannel.onmessage = handleNotification
