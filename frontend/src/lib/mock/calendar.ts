export type CalendarSlot = {
  id: string;
  time: string;
  status: "available" | "booked";
  mentor?: string;
};

export const MOCK_CALENDAR: CalendarSlot[] = [
  {
    id: "1",
    time: "2026-03-10T10:00:00",
    status: "available",
  },
  {
    id: "2",
    time: "2026-03-10T14:00:00",
    status: "booked",
    mentor: "Sarah Jenkins",
  },
  {
    id: "3",
    time: "2026-03-10T16:00:00",
    status: "available",
  },
];