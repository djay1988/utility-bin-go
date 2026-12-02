export type NotificationKind = "success" | "info" | "error";

export interface AppNotification {
  id: number;
  message: string;
  kind: NotificationKind;
}

export const notifications = $state<AppNotification[]>([]);

let nextNotificationId = 0;

export function notify(message: string, kind: NotificationKind = "success", duration = 3500) {
  const id = ++nextNotificationId;
  notifications.push({ id, message, kind });
  window.setTimeout(() => dismissNotification(id), duration);
}

export function dismissNotification(id: number) {
  const index = notifications.findIndex((notification) => notification.id === id);
  if (index !== -1) notifications.splice(index, 1);
}
