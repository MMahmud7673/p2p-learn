export type Session = {
  id: string;
  mentor: string;
  title: string;
  time: string;
  duration: number;
  status: "upcoming" | "completed";
};

export const MOCK_SESSIONS: Session[] = [
  {
    id: "1",
    mentor: "Sarah Jenkins",
    title: "Advanced React Masterclass",
    time: "2026-03-10T14:00:00",
    duration: 60,
    status: "upcoming",
  },
  {
    id: "2",
    mentor: "Marcus Kaelin",
    title: "Figma Workflow & Design Systems",
    time: "2026-03-02T15:00:00",
    duration: 60,
    status: "completed",
  },
];