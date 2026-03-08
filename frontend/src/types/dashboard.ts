export type DashboardSummary = {
  user: {
    name: string;
    tierLabel: string; // "Pro Member" etc
    avatarUrl?: string;
  };
  coins: {
    balance: number;
    symbol: string; // "XC"
    deltaText: string; // "+12% from last week"
  };
  nextUp: {
    modeLabel: "Teaching" | "Learning";
    timeLabel: string; // "2:00 PM Today"
    title: string;
    ctaLabel: string; // "Join Session"
  };
  weekly: {
    teachingHours: string; // "12.5h"
    learningHours: string; // "8.2h"
    bars: number[]; // 0..100
  };
  activity: Array<{
    id: string;
    kind: "success" | "primary" | "neutral";
    title: string;
    description: string;
    timeLabel: string;
  }>;
};