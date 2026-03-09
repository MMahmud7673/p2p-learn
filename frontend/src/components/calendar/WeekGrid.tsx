"use client";

import { useMemo } from "react";
import WeekHeaderRow from "./WeekHeaderRow";
import TimeColumn from "./TimeColumn";
import CalendarSlot from "./CalendarSlot";
import {
  buildHours,
  ROW_HEIGHT_PX,
  pxToTime,
  roundToNext30Minutes,
} from "@/lib/calendar/calendar-constants";
import { buildWeekDays } from "@/lib/calendar/week";
import { getCurrentTimeTopPx } from "@/lib/calendar/current-time";
import type { CalendarSlot as Slot } from "@/types/calendar";

function getNowPlus20Rounded() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 20);

  let hh = now.getHours();
  let mm = now.getMinutes();

  if (mm === 0 || mm === 30) {
    // keep
  } else if (mm < 30) {
    mm = 30;
  } else {
    mm = 0;
    hh += 1;
  }

  if (hh > 23) {
    hh = 23;
    mm = 59;
  }

  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function getDateOnly(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export default function WeekGrid({
  baseDate,
  slots,
  onSelectTime,
  onDeleteSlot,
  onEditSlot,
}: {
  baseDate: Date;
  slots: Slot[];
  onSelectTime?: (payload: {
    dayIndex: number;
    startTime: string;
    isToday: boolean;
  }) => void;
  onDeleteSlot?: (id: string) => void;
  onEditSlot?: (slot: Slot) => void;
}) {
  const hours = useMemo(() => buildHours(), []);
  const days = useMemo(() => buildWeekDays(baseDate), [baseDate]);
  const currentLineTop = getCurrentTimeTopPx();

  function handleColumnClick(
    e: React.MouseEvent<HTMLDivElement>,
    dayIndex: number,
    dayDate: Date,
    isToday: boolean
  ) {
    const today = getDateOnly(new Date());
    const clickedDay = getDateOnly(dayDate);

    // 1) O'tgan kunlarni butunlay bloklaymiz
    if (clickedDay.getTime() < today.getTime()) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;

    const rawTime = pxToTime(y);
    let roundedTime = roundToNext30Minutes(rawTime);

    // 2) Bugungi kun bo'lsa, o'tgan vaqtni now+20 ga suramiz
    if (isToday) {
      const minAllowed = getNowPlus20Rounded();

      if (roundedTime < minAllowed) {
        roundedTime = minAllowed;
      }
    }

    onSelectTime?.({
      dayIndex,
      startTime: roundedTime,
      isToday,
    });
  }

  return (
    <div className="bg-background-light dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
      <WeekHeaderRow days={days} />

      <div className="relative grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] h-[1920px] overflow-y-auto overflow-x-hidden scrollbar-hide">
        <TimeColumn />

        {days.map((day, dayIndex) => (
          <div
            key={day.key}
            onClick={(e) =>
              handleColumnClick(e, dayIndex, day.fullDate, day.isToday)
            }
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

            {day.isToday && currentLineTop !== null && (
              <div
                className="absolute w-full h-px bg-red-500 z-20 pointer-events-none"
                style={{ top: currentLineTop }}
              >
                <div className="absolute -left-1 -top-1 w-2 h-2 bg-red-500 rounded-full" />
              </div>
            )}

            {slots
              .filter((s) => s.dayIndex === dayIndex)
              .map((slot) => (
                <CalendarSlot
                  key={slot.id}
                  {...slot}
                  onDelete={onDeleteSlot}
                  onEdit={onEditSlot}
                />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}