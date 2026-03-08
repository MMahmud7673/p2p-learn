import Card from "@/components/ui/Card";

export default function BalanceCard({
  balance,
  symbol,
  deltaText,
}: {
  balance: number;
  symbol: string;
  deltaText: string;
}) {
  return (
    <Card className="col-span-12 lg:col-span-4 p-8 relative overflow-hidden shadow-xl shadow-primary/5">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
      <div className="flex items-center justify-between mb-6">
        <span className="text-muted-text font-bold text-xs tracking-widest uppercase">
          Available Balance
        </span>
        <span className="material-symbols-outlined text-primary">
          account_balance_wallet
        </span>
      </div>

      <div className="flex items-baseline gap-3">
        <h2 className="text-6xl font-extrabold text-slate-100">{balance}</h2>
        <span className="text-primary font-bold text-lg">{symbol}</span>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm font-bold text-emerald-400">
        <span className="material-symbols-outlined text-sm">trending_up</span>
        {deltaText}
      </div>
    </Card>
  );
}