"use client";

import SlotsGrid from "./SlotsGrid";

type Props = {
  open: boolean;
  mentor?: {
    name: string;
    avatar: string;
    title: string;
  };
  onClose: () => void;
};

export default function BookingModal({ open, mentor, onClose }: Props) {
  if (!open || !mentor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background-dark/80 backdrop-blur-sm p-4">
      <div className="bg-card-dark w-full max-w-2xl rounded-3xl border border-surface-dark overflow-hidden relative">

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-muted-text hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="p-8 border-b border-surface-dark flex items-center gap-4">
          <img
            src={mentor.avatar}
            className="w-16 h-16 rounded-2xl object-cover"
          />

          <div>
            <h3 className="text-xl font-black">{mentor.name}</h3>
            <p className="text-muted-text text-sm">{mentor.title}</p>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <h4 className="text-lg font-bold">Select a slot</h4>
          <SlotsGrid mentorId="1" />
        </div>

        <div className="p-6 border-t border-surface-dark flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-surface-dark rounded-xl font-bold"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}