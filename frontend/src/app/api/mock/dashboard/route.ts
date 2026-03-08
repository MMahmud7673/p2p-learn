import { NextResponse } from "next/server";
import type { DashboardSummary } from "@/types/dashboard";

export async function GET() {
  const data: DashboardSummary = {
    user: {
      name: "Alex Rivera",
      tierLabel: "Pro Member",
      avatarUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAk6gE2QU-dcRjcwKsf5wBF8kpQZ3YC08xoUkJ8JZ4OMsWnHQcKJLeusHo7dAsVTEV8LU-uWckOs-KPHh4EF6eRsitxgV2caolOfmHAHMnbQ-toRxWVx-nPls4gIfeM9oMxuL1f3GTD-oFzCcInht_Q_Z3uvbpDX23_8wwT4EP-LJEsPKnSt6DPehcPFKPlLaCj1_-MnMtw5-g8CCgyccLk-u1tMazIloXtp3FZEDL98iFg0-6WRvrncS7C-HfDBr_Y4s1oux5XIjY",
    },
    coins: {
      balance: 540,
      symbol: "XC",
      deltaText: "+12% from last week",
    },
    nextUp: {
      modeLabel: "Teaching",
      timeLabel: "2:00 PM Today",
      title: "Advanced React & Hooks Masterclass",
      ctaLabel: "Join Session",
    },
    weekly: {
      teachingHours: "12.5h",
      learningHours: "8.2h",
      bars: [40, 60, 35, 80, 55, 95, 30],
    },
    activity: [
      {
        id: "a1",
        kind: "success",
        title: "Coin rewards processed",
        description: "System credited +40 XC for your Python Mentor Session",
        timeLabel: "2 hours ago",
      },
      {
        id: "a2",
        kind: "primary",
        title: "New booking confirmed",
        description: "System Design session with Marco V has been scheduled",
        timeLabel: "5 hours ago",
      },
      {
        id: "a3",
        kind: "neutral",
        title: "Session completed",
        description: "'Productivity Hacks for Developers' with 4 learners",
        timeLabel: "Yesterday",
      },
    ],
  };

  return NextResponse.json(data);
}