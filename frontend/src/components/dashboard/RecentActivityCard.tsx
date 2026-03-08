import Card from "@/components/ui/Card";

type Item = {
  id: string;
  kind: "success" | "primary" | "neutral";
  title: string;
  description: string;
  timeLabel: string;
};

function dotClass(kind: Item["kind"]) {
  if (kind === "success") return "bg-emerald-500";
  if (kind === "primary") return "bg-primary";
  return "bg-slate-500";
}

function TimelineItem({ item }: { item: Item }) {
  return (
    <div className="relative flex items-center gap-6 group">
      <div
        className={`absolute left-0 w-4 h-4 rounded-full ${dotClass(
          item.kind
        )} ring-4 ring-background-dark`}
      />
      <div className="ml-10">
        <div>
          <p className="text-sm font-bold text-slate-100">{item.title}</p>
          <p className="text-xs text-muted-text">{item.description}</p>
        </div>
        <span className="text-[10px] text-muted-text/50 font-bold uppercase mt-1 block">
          {item.timeLabel}
        </span>
      </div>
    </div>
  );
}

export default function RecentActivityCard({ items }: { items: Item[] }) {
  return (
    <Card className="col-span-12 overflow-hidden shadow-sm">
      <div className="px-8 py-6 border-b border-surface-dark flex items-center justify-between">
        <h3 className="font-bold text-slate-100 text-lg">
          Recent Platform Activity
        </h3>
        <button className="text-sm font-bold text-primary hover:underline">
          See History
        </button>
      </div>

      <div className="p-8">
        <div className="relative space-y-10 before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-surface-dark before:via-surface-dark before:to-transparent">
          {items.map((item) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </Card>
  );
}