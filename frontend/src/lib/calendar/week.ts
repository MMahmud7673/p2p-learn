export type WeekDay = {
  key: string;
  label: string;
  date: number;
  fullDate: Date;
  isToday: boolean;
};

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function startOfWeek(date: Date) {
  const d = new Date(date);
  const day = d.getDay(); // 0=Sun ... 6=Sat

  // Monday-based week
  const diff = day === 0 ? -6 : 1 - day;

  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function buildWeekDays(baseDate = new Date()): WeekDay[] {
  const start = startOfWeek(baseDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);

    const compare = new Date(d);
    compare.setHours(0, 0, 0, 0);

    return {
      key: d.toISOString(),
      label: DAY_LABELS[d.getDay()],
      date: d.getDate(),
      fullDate: d,
      isToday: compare.getTime() === today.getTime(),
    };
  });
}