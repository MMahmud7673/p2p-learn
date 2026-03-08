type Day = { key: string; label: string; date: number; isToday?: boolean };

export default function WeekHeaderRow({ days }: { days: Day[] }) {
  return (
    <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark/30">
      <div className="p-4" />
      {days.map((d) => (
        <div
          key={d.key}
          className={[
            "p-4 text-center border-l border-slate-200 dark:border-slate-800 relative",
            d.isToday ? "bg-primary/10" : "opacity-50",
          ].join(" ")}
        >
          <p
            className={[
              "text-[10px] font-bold uppercase tracking-widest",
              d.isToday ? "text-primary" : "text-muted-text",
            ].join(" ")}
          >
            {d.label}
          </p>
          <p
            className={[
              "text-lg font-extrabold",
              d.isToday ? "text-primary" : "",
            ].join(" ")}
          >
            {d.date}
          </p>

          {d.isToday && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full" />
          )}
        </div>
      ))}
    </div>
  );
}