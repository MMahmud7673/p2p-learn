"use client";

import { useMemo } from "react";
import WeekHeaderRow from "./WeekHeaderRow";
import TimeColumn from "./TimeColumn";
import CalendarSlot from "./CalendarSlot";
import { buildHours, ROW_HEIGHT_PX, pxToTime, roundToNext30Minutes } from "@/lib/calendar/calendar-constants";
import type { CalendarSlot as Slot } from "@/types/calendar";

type Day = { key: string; label: string; date: number; isToday?: boolean };

const DAYS: Day[] = [
  { key: "mon", label: "Mon", date: 11 },
  { key: "tue", label: "Tue", date: 12 },
  { key: "wed", label: "Wed", date: 13, isToday: true },
  { key: "thu", label: "Thu", date: 14 },
  { key: "fri", label: "Fri", date: 15 },
  { key: "sat", label: "Sat", date: 16 },
  { key: "sun", label: "Sun", date: 17 },
];

export default function WeekGrid({
  slots,
  onSelectTime,
}: {
  slots: Slot[];
  onSelectTime?: (payload: { dayIndex: number; startTime: string }) => void;
}) {
  const hours = useMemo(() => buildHours(), []);

  function handleColumnClick(
    e: React.MouseEvent<HTMLDivElement>,
    dayIndex: number
  ) {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;

    const raw = pxToTime(y);
    const rounded = roundToNext30Minutes(raw);

    onSelectTime?.({
      dayIndex,
      startTime: rounded,
    });
  }

  return (
    <div className="bg-background-light dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
      <WeekHeaderRow days={DAYS} />

      <div className="relative grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] h-[1920px] overflow-y-auto overflow-x-hidden scrollbar-hide">
        <TimeColumn />

        {DAYS.map((day, dayIndex) => (
          <div
            key={day.key}
            onClick={(e) => handleColumnClick(e, dayIndex)}
            className={[
              "relative border-l border-slate-200 dark:border-slate-800/50 cursor-pointer",
              day.isToday
                ? "bg-primary/5 border-l border-primary/20"
                : "bg-slate-200/10 dark:bg-transparent",
            ].join(" ")}
          >
            {hours.map((h) => (
              <div
                key={h}
                className="border-b border-slate-200 dark:border-slate-800/50 pointer-events-none"
                style={{ height: ROW_HEIGHT_PX }}
              />
            ))}

            {slots
              .filter((s) => s.dayIndex === dayIndex)
              .map((slot) => (
                <CalendarSlot key={slot.id} {...slot} />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}