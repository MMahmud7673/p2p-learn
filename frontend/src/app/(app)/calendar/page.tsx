"use client";

import { useState } from "react";
import WeekGrid from "@/components/calendar/WeekGrid";
import CreateSlotModal from "@/components/calendar/CreateSlotModal";
import type { CalendarSlot } from "@/types/calendar";

export default function CalendarPage() {
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedStartTime, setSelectedStartTime] = useState<string | null>(null);

  const [slots, setSlots] = useState<CalendarSlot[]>([]);

  function createSlot(payload: any) {
    const newSlot: CalendarSlot = {
      id: crypto.randomUUID(),
      title: payload.title,
      categoryLabel: payload.category,
      categoryIcon: "category",
      type: payload.role === "teacher" ? "teaching" : "learning",
      start: payload.startTime,
      end: payload.endTime,
      dayIndex: payload.dayIndex ?? 0,
    };

    setSlots((prev) => [...prev, newSlot]);
  }

  return (
    <div className="p-8 relative">
      <WeekGrid
        slots={slots}
        onSelectTime={({ dayIndex, startTime }) => {
          setSelectedDay(dayIndex);
          setSelectedStartTime(startTime);
          setOpen(true);
        }}
      />

      <CreateSlotModal
        open={open}
        initialDay={selectedDay}
        initialStartTime={selectedStartTime}
        onClose={() => setOpen(false)}
        onSave={(payload) => {
          createSlot(payload);
        }}
      />
    </div>
  );
}