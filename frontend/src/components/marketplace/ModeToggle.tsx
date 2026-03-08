"use client";

import { useState } from "react";

export default function ModeToggle() {
  const [mode, setMode] = useState<"learner" | "teacher">("learner");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <div
        onClick={() => setMode("learner")}
        className={`p-6 rounded-2xl border-2 cursor-pointer flex items-center gap-6 transition-all
        ${mode === "learner"
          ? "bg-primary/10 border-primary ring-4 ring-primary/5"
          : "border-transparent bg-card-dark hover:border-surface-dark"}
        `}
      >
        <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center text-white">
          <span className="material-symbols-outlined text-3xl">school</span>
        </div>

        <div>
          <h3 className="text-xl font-bold">I'm a Learner</h3>
          <p className="text-sm text-muted-text">
            Browse experts and book sessions
          </p>
        </div>
      </div>

      <div
        onClick={() => setMode("teacher")}
        className={`p-6 rounded-2xl border-2 cursor-pointer flex items-center gap-6 transition-all
        ${mode === "teacher"
          ? "bg-primary/10 border-primary ring-4 ring-primary/5"
          : "border-transparent bg-card-dark hover:border-surface-dark"}
        `}
      >
        <div className="w-16 h-16 rounded-xl bg-surface-dark flex items-center justify-center">
          <span className="material-symbols-outlined text-3xl text-muted-text">
            person_raised_hand
          </span>
        </div>

        <div>
          <h3 className="text-xl font-bold">I'm a Teacher</h3>
          <p className="text-sm text-muted-text">
            Set availability and earn coins
          </p>
        </div>
      </div>

    </div>
  );
}