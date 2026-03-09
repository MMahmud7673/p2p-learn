"use client";

import type { CalendarSlot } from "@/types/calendar";

type Props = {
  slot: CalendarSlot;
  onClose: () => void;
  onDelete: (id: string) => void;
  onEdit: (slot: CalendarSlot) => void;
};

export default function SlotPopover({
  slot,
  onClose,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="absolute z-40 w-64 bg-surface-dark border border-slate-700 p-4 rounded-2xl shadow-2xl">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] font-black bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase">
          {slot.type}
        </span>

        <button
          onClick={onClose}
          className="text-muted-text hover:text-white"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>
      </div>

      <h3 className="text-sm font-bold mb-1">{slot.title}</h3>

      <p className="text-xs text-muted-text mb-4">
        {slot.start} - {slot.end}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(slot)}
          className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(slot.id)}
          className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold py-2 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  );
}