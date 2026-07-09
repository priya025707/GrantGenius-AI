export function addNotification(title, message) {
  const notifications = JSON.parse(
    localStorage.getItem("notifications") || "[]"
  );

  notifications.unshift({
    id: Date.now(),
    title,
    message,
    time: new Date().toLocaleString(),
    read: false,
  });

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
}