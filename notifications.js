function notification(msg) {
    const notificationChannel = new BroadcastChannel("notifications");
    notificationChannel.postMessage({ type: "normal", message: msg});
    notificationChannel.close()
} 

function warning(msg) {
    const notificationChannel = new BroadcastChannel("notifications");
    notificationChannel.postMessage({ type: "warning", message: msg});
    notificationChannel.close()
}