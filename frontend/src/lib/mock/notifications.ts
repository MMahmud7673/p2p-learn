import type { NotificationItem } from "@/types/notification";

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "New booking confirmed",
    description: "Your React session was booked for tomorrow at 14:00.",
    timeLabel: "5 min ago",
    unread: true,
    type: "success",
  },
  {
    id: "n2",
    title: "Session reminder",
    description: "You have a teaching session starting in 30 minutes.",
    timeLabel: "30 min ago",
    unread: true,
    type: "info",
  },
  {
    id: "n3",
    title: "Coins added",
    description: "You earned 1 coin after completing your last session.",
    timeLabel: "2 hours ago",
    unread: false,
    type: "success",
  },
  {
    id: "n4",
    title: "Profile update suggested",
    description: "Add more skills to improve your visibility in marketplace.",
    timeLabel: "Yesterday",
    unread: false,
    type: "warning",
  },
];