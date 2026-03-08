"use client";

import { useState } from "react";
import WeekGrid from "@/components/calendar/WeekGrid";
import CreateSlotModal from "@/components/calendar/CreateSlotModal";

export default function CalendarPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8 relative">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-1">Calendar</h2>
          <p className="text-muted-text">Create availability slots for teaching or learning.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-card-dark p-1 rounded-xl">
            <button className="px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors">
              Today
            </button>

            <div className="flex items-center px-2 text-muted-text">
              <button className="p-1 hover:text-slate-900 dark:hover:text-white">
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>

              <span className="px-3 text-sm font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                Mar 11 — 17, 2024
              </span>

              <button className="p-1 hover:text-slate-900 dark:hover:text-white">
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-xl flex items-center gap-2 font-bold text-sm transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined text-xl">add_circle</span>
            Create Slot
          </button>
        </div>
      </div>

      <WeekGrid />

      <div className="mt-6 flex items-center gap-2 text-muted-text">
        <span className="material-symbols-outlined text-lg">info</span>
        <p className="text-xs font-medium">
          You can open slots starting 20 minutes from now. All times shown in UTC+2.
        </p>
      </div>

      <CreateSlotModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(payload) => {
          console.log("NEW SLOT", payload);
        }}
      />
    </div>
  );
}