"use client";

import { useState } from "react";
import { durationToHeightPx, timeToTopPx } from "@/lib/calendar/calendar-constants";
import type { CalendarSlot as Slot } from "@/types/calendar";
import SlotPopover from "./SlotPopover";

type Props = Slot & {
  onDelete?: (id: string) => void;
  onEdit?: (slot: Slot) => void;
};

export default function CalendarSlot(props: Props) {
  const [open, setOpen] = useState(false);

  const top = timeToTopPx(props.start);
  const height = durationToHeightPx(props.start, props.end);
  const isTeaching = props.type === "teaching";

  const wrapperCls = isTeaching
    ? "bg-primary shadow-xl shadow-primary/20 border border-white/10 hover:ring-2 ring-white/30"
    : "bg-purple-600/30 border border-purple-500/40 hover:bg-purple-600/40";

  const tagCls = isTeaching
    ? "text-white/70 bg-white/10"
    : "text-purple-200 bg-purple-500/30";

  return (
    <>
      <div
        className={[
          "absolute left-1 right-1 rounded-xl p-3 z-10 cursor-pointer transition-all group overflow-hidden",
          wrapperCls,
        ].join(" ")}
        style={{
          top,
          height,
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
      >
        <div className="flex justify-between items-start mb-1">
          <span
            className={[
              "text-[9px] font-black uppercase px-1.5 py-0.5 rounded",
              tagCls,
            ].join(" ")}
          >
            {isTeaching ? "Teaching" : "Learning"}
          </span>

          {isTeaching && (
            <span className="material-symbols-outlined text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              open_in_new
            </span>
          )}
        </div>

        <h4
          className={
            isTeaching
              ? "text-xs font-black text-white leading-tight mb-1"
              : "text-xs font-bold text-slate-100 leading-tight"
          }
        >
          {props.title}
        </h4>

        <div
          className={
            isTeaching
              ? "flex items-center gap-1 text-[10px] font-bold text-white/80"
              : "flex items-center gap-1 text-[10px] font-bold text-muted-text mt-1"
          }
        >
          <span className="material-symbols-outlined text-[12px]">
            {props.categoryIcon}
          </span>
          {props.categoryLabel}
        </div>

        {isTeaching ? (
          <p className="absolute bottom-3 left-3 text-[10px] font-bold text-white/60">
            {props.start} - {props.end}
          </p>
        ) : (
          <p className="text-[9px] font-bold text-muted-text/80 mt-1">
            {props.start} - {props.end}
          </p>
        )}
      </div>

      {open && (
        <div
          className="absolute z-30"
          style={{
            top: top + height + 8,
            left: 8,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <SlotPopover
            slot={props}
            onClose={() => setOpen(false)}
            onEdit={(slot) => {
              props.onEdit?.(slot);
              setOpen(false);
            }}
            onDelete={(id) => {
              props.onDelete?.(id);
              setOpen(false);
            }}
          />
        </div>
      )}
    </>
  );
}