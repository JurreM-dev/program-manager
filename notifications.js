function notification(msg, displayTime = 5000) {
    const notificationChannel = new BroadcastChannel("notifications");
    notificationChannel.postMessage({ type: "normal", message: msg, time: displayTime});
    notificationChannel.close()
} 

function warning(msg) {
    const notificationChannel = new BroadcastChannel("notifications");
    notificationChannel.postMessage({ type: "warning", message: msg});
    notificationChannel.close()
}