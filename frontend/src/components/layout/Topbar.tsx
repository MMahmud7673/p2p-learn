"use client";

import Image from "next/image";

export default function Topbar() {
  return (
    <header className="h-20 flex items-center justify-between px-6 md:px-10 border-b border-surface-dark bg-background-dark/50 backdrop-blur-md z-10">
      <div className="flex-1 max-w-xl hidden md:block">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-muted-text">
            search
          </span>
          <input
            className="w-full bg-surface-dark border-none rounded-xl py-2 pl-10 pr-4 text-sm text-slate-100 focus:ring-1 focus:ring-primary placeholder:text-muted-text/50"
            placeholder="Search sessions, skills, or mentors..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 ml-auto">
        <div className="flex items-center gap-2 bg-surface-dark px-4 py-2 rounded-full border border-surface-dark">
          <span className="material-symbols-outlined text-amber-400 text-xl">
            monetization_on
          </span>
          <span className="text-sm font-bold text-slate-100">10 Coins</span>
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 text-muted-text hover:text-slate-100 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background-dark"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-surface-dark cursor-pointer group">
            <div className="w-9 h-9 rounded-full bg-surface-dark overflow-hidden ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk6gE2QU-dcRjcwKsf5wBF8kpQZ3YC08xoUkJ8JZ4OMsWnHQcKJLeusHo7dAsVTEV8LU-uWckOs-KPHh4EF6eRsitxgV2caolOfmHAHMnbQ-toRxWVx-nPls4gIfeM9oMxuL1f3GTD-oFzCcInht_Q_Z3uvbpDX23_8wwT4EP-LJEsPKnSt6DPehcPFKPlLaCj1_-MnMtw5-g8CCgyccLk-u1tMazIloXtp3FZEDL98iFg0-6WRvrncS7C-HfDBr_Y4s1oux5XIjY"
                alt="User"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <span className="material-symbols-outlined text-muted-text">
              expand_more
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}