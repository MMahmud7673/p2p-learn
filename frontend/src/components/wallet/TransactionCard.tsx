import { Transaction } from "@/lib/mock/wallet";

export default function TransactionCard({
  tx,
}: {
  tx: Transaction;
}) {
  const date = new Date(tx.date);

  return (
    <div className="bg-card-dark border border-surface-dark rounded-xl p-4 flex items-center justify-between">

      <div>
        <p className="font-bold">{tx.title}</p>
        <p className="text-xs text-muted-text">
          {date.toLocaleDateString()}
        </p>
      </div>

      <span
        className={`font-bold ${
          tx.type === "earn" ? "text-green-500" : "text-red-400"
        }`}
      >
        {tx.type === "earn" ? "+" : "-"}
        {tx.amount} coins
      </span>
    </div>
  );
}