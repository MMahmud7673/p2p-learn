import Card from "@/components/ui/Card";

export default function WeeklyActivityCard({
  teachingHours,
  learningHours,
  bars,
}: {
  teachingHours: string;
  learningHours: string;
  bars: number[];
}) {
  return (
    <Card className="col-span-12 lg:col-span-4 p-8 flex flex-col shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <span className="text-muted-text font-bold text-xs tracking-widest uppercase">
          Weekly Activity
        </span>
        <span className="material-symbols-outlined text-muted-text">
          analytics
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 mb-4">
        <div className="border-r border-surface-dark pr-4">
          <p className="text-3xl font-bold text-slate-100">{teachingHours}</p>
          <p className="text-[10px] text-muted-text font-bold uppercase tracking-widest">
            Teaching
          </p>
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-100">{learningHours}</p>
          <p className="text-[10px] text-muted-text font-bold uppercase tracking-widest">
            Learning
          </p>
        </div>
      </div>

      <div className="h-12 flex items-end gap-1.5">
        {bars.map((h, idx) => (
          <div
            key={idx}
            className={[
              "flex-1 rounded-t",
              idx === 5 ? "bg-primary" : idx === 6 ? "bg-primary/30" : "bg-primary/10",
            ].join(" ")}
            style={{ height: `${Math.max(10, Math.min(100, h))}%` }}
          />
        ))}
      </div>
    </Card>
  );
}