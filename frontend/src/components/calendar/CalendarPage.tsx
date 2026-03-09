"use client";

import { useState } from "react";
import WeekGrid from "@/components/calendar/WeekGrid";
import CreateSlotModal from "@/components/calendar/CreateSlotModal";
import type { CalendarSlot } from "@/types/calendar";

type EditableSlotForm = {
  id?: string;
  dayIndex: number | null;
  role: "teacher" | "learner";
  category: string;
  focus: string;
  title: string;
  startTime: string;
  endTime: string;
};

export default function CalendarPage() {
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedStartTime, setSelectedStartTime] = useState<string | null>(null);
  const [selectedIsToday, setSelectedIsToday] = useState(false);
  const [editingSlot, setEditingSlot] = useState<EditableSlotForm | null>(null);

  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [baseDate, setBaseDate] = useState(new Date());

  function deleteSlot(id: string) {
    setSlots((prev) => prev.filter((slot) => slot.id !== id));
  }

  function createSlot(payload: EditableSlotForm) {
    const newSlot: CalendarSlot = {
      id: crypto.randomUUID(),
      title: payload.title,
      categoryLabel: payload.category,
      categoryIcon:
        payload.category === "Languages" ? "translate" : "category",
      focus: payload.focus,
      type: payload.role === "teacher" ? "teaching" : "learning",
      start: payload.startTime,
      end: payload.endTime,
      dayIndex: payload.dayIndex ?? 0,
    };

    setSlots((prev) => [...prev, newSlot]);
  }

  function updateSlot(payload: EditableSlotForm) {
    if (!payload.id) return;

    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === payload.id
          ? {
              ...slot,
              title: payload.title,
              categoryLabel: payload.category,
              categoryIcon:
                payload.category === "Languages" ? "translate" : "category",
              focus: payload.focus,
              type: payload.role === "teacher" ? "teaching" : "learning",
              start: payload.startTime,
              end: payload.endTime,
              dayIndex: payload.dayIndex ?? slot.dayIndex,
            }
          : slot
      )
    );
  }

  function nextWeek() {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + 7);
    setBaseDate(d);
  }

  function prevWeek() {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - 7);
    setBaseDate(d);
  }

  function goToday() {
    setBaseDate(new Date());
  }

  function openCreateModal(
    dayIndex: number | null,
    startTime: string | null,
    isToday = false
  ) {
    setEditingSlot(null);
    setSelectedDay(dayIndex);
    setSelectedStartTime(startTime);
    setSelectedIsToday(isToday);
    setOpen(true);
  }

  function openEditModal(slot: CalendarSlot) {
    setEditingSlot({
      id: slot.id,
      dayIndex: slot.dayIndex,
      role: slot.type === "teaching" ? "teacher" : "learner",
      category: slot.categoryLabel,
      focus: slot.focus,
      title: slot.title,
      startTime: slot.start,
      endTime: slot.end,
    });

    setSelectedDay(slot.dayIndex);
    setSelectedStartTime(slot.start);
    setSelectedIsToday(false);
    setOpen(true);
  }

  return (
    <div className="p-8 relative">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-1">
            Calendar
          </h2>
          <p className="text-muted-text">
            Create availability slots for teaching or learning.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-card-dark p-1 rounded-xl">
            <button
              onClick={goToday}
              className="px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors"
            >
              Today
            </button>

            <div className="flex items-center px-2 text-muted-text">
              <button
                onClick={prevWeek}
                className="p-1 hover:text-slate-900 dark:hover:text-white"
              >
                <span className="material-symbols-outlined text-lg">
                  chevron_left
                </span>
              </button>

              <span className="px-3 text-sm font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                Current Week
              </span>

              <button
                onClick={nextWeek}
                className="p-1 hover:text-slate-900 dark:hover:text-white"
              >
                <span className="material-symbols-outlined text-lg">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <button
            onClick={() => openCreateModal(null, null, false)}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-xl flex items-center gap-2 font-bold text-sm transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined text-xl">
              add_circle
            </span>
            Create Slot
          </button>
        </div>
      </div>

      <WeekGrid
        baseDate={baseDate}
        slots={slots}
        onDeleteSlot={deleteSlot}
        onEditSlot={openEditModal}
        onSelectTime={({ dayIndex, startTime, isToday }) => {
          openCreateModal(dayIndex, startTime, isToday);
        }}
      />

      <div className="mt-6 flex items-center gap-2 text-muted-text">
        <span className="material-symbols-outlined text-lg">info</span>
        <p className="text-xs font-medium">
          You can open slots starting 20 minutes from now. All times shown in
          your local browser time.
        </p>
      </div>

      <CreateSlotModal
        open={open}
        mode={editingSlot ? "edit" : "create"}
        initialDay={selectedDay}
        initialStartTime={selectedStartTime}
        initialValues={editingSlot}
        isTodaySelection={selectedIsToday}
        onClose={() => {
          setOpen(false);
          setEditingSlot(null);
        }}
        onSave={(payload) => {
          if (editingSlot) {
            updateSlot(payload);
          } else {
            createSlot(payload);
          }
        }}
      />
    </div>
  );
}