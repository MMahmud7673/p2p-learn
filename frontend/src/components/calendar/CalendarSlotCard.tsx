import { CalendarSlot } from "@/lib/mock/calendar";

export default function CalendarSlotCard({
  slot,
}: {
  slot: CalendarSlot;
}) {
  const date = new Date(slot.time);

  return (
    <div className="bg-card-dark border border-surface-dark rounded-xl p-4 flex items-center justify-between">

      <div>
        <p className="font-bold">
          {date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        {slot.status === "booked" && (
          <p className="text-xs text-muted-text">
            Booked by {slot.mentor}
          </p>
        )}
      </div>

      {slot.status === "available" ? (
        <span className="text-green-500 text-sm font-bold">
          Available
        </span>
      ) : (
        <span className="text-red-400 text-sm font-bold">
          Booked
        </span>
      )}
    </div>
  );
}