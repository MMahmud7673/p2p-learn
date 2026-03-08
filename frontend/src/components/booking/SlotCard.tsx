type Props = {
  time: string;
  price: number;
  available: boolean;
};

export default function SlotCard({ time, price, available }: Props) {
  return (
    <div
      className={`p-4 rounded-xl border flex flex-col items-center gap-2 ${
        available
          ? "border-surface-dark hover:border-primary cursor-pointer"
          : "opacity-40 cursor-not-allowed"
      }`}
    >
      <span className="text-sm font-bold">{time}</span>

      <span
        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
          available
            ? "bg-green-500/10 text-green-500"
            : "bg-red-500/10 text-red-500"
        }`}
      >
        {available ? "Available" : "Booked"}
      </span>

      <div className="flex items-center gap-1 text-xs font-bold">
        <span className="material-symbols-outlined text-amber-500 text-sm">
          monetization_on
        </span>
        {price} coin
      </div>

      {available && (
        <button className="mt-2 w-full bg-primary text-white text-xs font-bold py-1.5 rounded-lg">
          Book
        </button>
      )}
    </div>
  );
}