import Button from "@/components/ui/Button";

export default function DashboardHeader({
  name,
  subtitle,
  onCreateSlot,
}: {
  name: string;
  subtitle: string;
  onCreateSlot?: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
          Welcome back, {name}
        </h1>
        <p className="text-muted-text mt-1">{subtitle}</p>
      </div>

      <Button size="md" onClick={onCreateSlot}>
        <span className="material-symbols-outlined text-lg">add_circle</span>
        Create New Slot
      </Button>
    </div>
  );
}