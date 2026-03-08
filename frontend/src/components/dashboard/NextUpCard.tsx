import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function NextUpCard({
  modeLabel,
  timeLabel,
  title,
  ctaLabel,
  onJoin,
}: {
  modeLabel: "Teaching" | "Learning";
  timeLabel: string;
  title: string;
  ctaLabel: string;
  onJoin?: () => void;
}) {
  return (
    <Card className="col-span-12 lg:col-span-4 p-8 flex flex-col justify-between shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <span className="text-muted-text font-bold text-xs tracking-widest uppercase">
          Next Up
        </span>
        <Badge variant="primary">{modeLabel}</Badge>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-slate-100">{timeLabel}</h3>
        <p className="text-muted-text font-medium mt-1">{title}</p>
      </div>

      <Button variant="secondary" size="lg" className="mt-6 w-full" onClick={onJoin}>
        {ctaLabel}
      </Button>
    </Card>
  );
}