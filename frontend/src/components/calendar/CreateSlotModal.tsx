"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORY_FOCUS_OPTIONS } from "@/lib/calendar/focus-options";

type Role = "teacher" | "learner";

type SlotFormPayload = {
  id?: string;
  dayIndex: number | null;
  role: Role;
  category: string;
  focus: string;
  title: string;
  startTime: string;
  endTime: string;
};

type Props = {
  open: boolean;
  initialDay?: number | null;
  initialStartTime?: string | null;
  initialValues?: SlotFormPayload | null;
  mode?: "create" | "edit";
  onClose: () => void;
  onSave?: (payload: SlotFormPayload) => void;
  isTodaySelection?: boolean;
};

function getMinStartTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 20);

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");

  return `${hh}:${mm}`;
}

function addOneHour(time: string) {
  const [h, m] = time.split(":").map(Number);
  let endHour = h + 1;
  let endMinute = m;

  if (endHour > 23) {
    endHour = 23;
    endMinute = 59;
  }

  return `${String(endHour).padStart(2, "0")}:${String(endMinute).padStart(
    2,
    "0"
  )}`;
}

export default function CreateSlotModal({
  open,
  initialDay = null,
  initialStartTime = null,
  initialValues = null,
  mode = "create",
  onClose,
  onSave,
  isTodaySelection = false,
}: Props) {
  const [role, setRole] = useState<Role>("teacher");
  const [category, setCategory] = useState("IT & Software");
  const [focus, setFocus] = useState("React.js");
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("14:00");
  const [endTime, setEndTime] = useState("16:00");

  const minStartTime = useMemo(() => getMinStartTime(), []);
  const availableFocusOptions = CATEGORY_FOCUS_OPTIONS[category] ?? [];

  // Focus optionlarni category bilan sync qilish
  useEffect(() => {
    const options = CATEGORY_FOCUS_OPTIONS[category] ?? [];

    if (options.length === 0) {
      setFocus("");
      return;
    }

    if (!options.includes(focus)) {
      setFocus(options[0]);
    }
  }, [category, focus]);

  // Modal ochilganda create/edit qiymatlarini to‘g‘ri yuklash
  useEffect(() => {
    if (!open) return;

    // Edit mode
    if (initialValues) {
      setRole(initialValues.role);
      setCategory(initialValues.category);
      setFocus(initialValues.focus);
      setTitle(initialValues.title);
      setStartTime(initialValues.startTime);
      setEndTime(initialValues.endTime);
      return;
    }

    // Create mode reset
    setRole("teacher");
    setCategory("IT & Software");
    setFocus("React.js");
    setTitle("");

    if (initialStartTime) {
      setStartTime(initialStartTime);
      setEndTime(addOneHour(initialStartTime));
    } else {
      setStartTime("14:00");
      setEndTime("16:00");
    }
  }, [open, initialStartTime, initialValues]);

  const invalidStart =
    mode === "create" && isTodaySelection ? startTime < minStartTime : false;
  const invalidRange = endTime <= startTime;
  const isInvalid = invalidStart || invalidRange || !title.trim();

  if (!open) return null;

  function handleSave() {
    if (isInvalid) return;

    onSave?.({
      id: initialValues?.id,
      dayIndex: initialValues?.dayIndex ?? initialDay,
      role,
      category,
      focus,
      title,
      startTime,
      endTime,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-background-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-card-dark w-full max-w-lg rounded-3xl border border-slate-700 shadow-2xl overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black tracking-tight">
                {mode === "edit" ? "Edit Slot" : "Create Slot"}
              </h3>
              <p className="text-sm text-muted-text">
                Define your availability and session details.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center text-muted-text transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-text uppercase tracking-widest">
                I am a...
              </label>

              <div className="grid grid-cols-2 gap-3 p-1 bg-surface-dark rounded-2xl border border-slate-700">
                <button
                  onClick={() => setRole("teacher")}
                  className={[
                    "py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all",
                    role === "teacher"
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "text-muted-text hover:text-white",
                  ].join(" ")}
                >
                  <span className="material-symbols-outlined text-xl">
                    school
                  </span>
                  Teacher
                </button>

                <button
                  onClick={() => setRole("learner")}
                  className={[
                    "py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all",
                    role === "learner"
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "text-muted-text hover:text-white",
                  ].join(" ")}
                >
                  <span className="material-symbols-outlined text-xl">
                    person_search
                  </span>
                  Learner
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-text uppercase tracking-widest">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-surface-dark border-slate-700 rounded-xl py-3 px-4 text-sm"
                >
                  <option>IT &amp; Software</option>
                  <option>Languages</option>
                  <option>Design</option>
                  <option>Business</option>
                  <option>Math</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-text uppercase tracking-widest">
                  Focus Direction
                </label>

                <select
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="w-full bg-surface-dark border-slate-700 rounded-xl py-3 px-4 text-sm"
                >
                  {availableFocusOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-text uppercase tracking-widest">
                Session Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-surface-dark border-slate-700 rounded-xl py-3 px-4 text-sm"
                placeholder="Advanced Hooks & Context API"
                type="text"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-text uppercase tracking-widest">
                Time Slot
              </label>

              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-text text-lg">
                    schedule
                  </span>
                  <input
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-surface-dark border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm"
                    type="time"
                  />
                </div>

                <span className="text-muted-text">—</span>

                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-text text-lg">
                    schedule
                  </span>
                  <input
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full bg-surface-dark border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm"
                    type="time"
                  />
                </div>
              </div>

              {invalidStart && (
                <p className="text-[10px] text-red-400 font-bold mt-1">
                  Start time must be at least 20 minutes from now.
                </p>
              )}

              {!invalidStart && invalidRange && (
                <p className="text-[10px] text-red-400 font-bold mt-1">
                  End time must be later than start time.
                </p>
              )}

              {!invalidStart && !invalidRange && mode === "create" && (
                <p className="text-[10px] text-primary/80 font-bold flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-xs">
                    verified
                  </span>
                  Valid slot: Minimum 20 mins from now.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-8 bg-surface-dark/30 border-t border-slate-700 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-4 text-muted-text font-bold hover:text-white transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={isInvalid}
            className="flex-[2] bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
          >
            {mode === "edit" ? "Save Changes" : "Save Slot"}
          </button>
        </div>
      </div>
    </div>
  );
}