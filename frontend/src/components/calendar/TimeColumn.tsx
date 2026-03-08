import { buildHours, ROW_HEIGHT_PX } from "@/lib/calendar/calendar-constants";

export default function TimeColumn() {
  const hours = buildHours();

  return (
    <div className="bg-slate-50 dark:bg-surface-dark/10">
      {hours.map((h) => (
        <div
          key={h}
          className="flex items-start justify-center pt-2 border-b border-transparent"
          style={{ height: ROW_HEIGHT_PX }}
        >
          <span className="text-[10px] font-bold text-muted-text">{h}</span>
        </div>
      ))}
    </div>
  );
}