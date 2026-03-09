export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
  unread?: boolean;
  type?: "info" | "success" | "warning";
};