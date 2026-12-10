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

notificationChannel.onmessage = (event) => {
    if(event.data.type === "normal") {
        alert("notification: " + event.data.message);
    } else if(event.type === "warning") {
        alert("warning: " + event.data.message);
    }
}
