"use client";

export default function CalendarHeader({
  onCreate,
}: {
  onCreate: () => void;
}) {
  return (
    <div className="flex items-end justify-between">

      <div>
        <h2 className="text-3xl font-extrabold">Calendar</h2>
        <p className="text-muted-text">
          Create availability slots for teaching or learning
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="flex items-center bg-surface-dark p-1 rounded-xl">

          <button className="px-4 py-1.5 rounded-lg text-sm font-bold">
            Today
          </button>

          <div className="flex items-center px-2 text-muted-text">

            <button>
              <span className="material-symbols-outlined text-lg">
                chevron_left
              </span>
            </button>

            <span className="px-3 text-sm font-bold whitespace-nowrap">
              Mar 11 — 17
            </span>

            <button>
              <span className="material-symbols-outlined text-lg">
                chevron_right
              </span>
            </button>

          </div>
        </div>

        <button
          onClick={onCreate}
          className="bg-primary text-white px-5 py-2 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Create Slot
        </button>

      </div>
    </div>
  );
}