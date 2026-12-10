let notificationChannel = null;

function openChannel() {
  if (notificationChannel) return;

  notificationChannel = new BroadcastChannel('notifications');

  notificationChannel.onmessage = (event) => {
    console.log('New notification:', event.data);
  };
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

function notificationUI(notification) {
  const box = document.createElement("div");
  box.classList.add("notification");
  box.innerText = notification;
  document.getElementById("notificationPlace").appendChild(box);
  setTimeout(() => {
    box.remove();
  }, 4000)
}

notificationChannel.onmessage = (event) => {
    if(event.data.type === "normal") {
        notificationUI(event.data.message);
    } else if(event.type === "warning") {

    }
}
