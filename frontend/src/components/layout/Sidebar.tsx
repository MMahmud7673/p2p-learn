"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { APP_NAV } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-card-dark border-r border-surface-dark p-6">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">
            swap_calls
          </span>
        </div>
        <h2 className="text-xl font-extrabold tracking-tight text-slate-100">
          SkillExchange
        </h2>
      </div>

      <nav className="flex-1 space-y-2">
        {APP_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                active
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-text hover:bg-surface-dark hover:text-slate-100"
              )}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-surface-dark">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-400 overflow-hidden border-2 border-surface-dark">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk6gE2QU-dcRjcwKsf5wBF8kpQZ3YC08xoUkJ8JZ4OMsWnHQcKJLeusHo7dAsVTEV8LU-uWckOs-KPHh4EF6eRsitxgV2caolOfmHAHMnbQ-toRxWVx-nPls4gIfeM9oMxuL1f3GTD-oFzCcInht_Q_Z3uvbpDX23_8wwT4EP-LJEsPKnSt6DPehcPFKPlLaCj1_-MnMtw5-g8CCgyccLk-u1tMazIloXtp3FZEDL98iFg0-6WRvrncS7C-HfDBr_Y4s1oux5XIjY"
              alt="User"
              width={40}
              height={40}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-100">Alex Rivera</p>
            <p className="text-xs text-muted-text">Pro Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}