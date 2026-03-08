import { getDashboard } from "@/lib/api-client";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BalanceCard from "@/components/dashboard/BalanceCard";
import NextUpCard from "@/components/dashboard/NextUpCard";
import WeeklyActivityCard from "@/components/dashboard/WeeklyActivityCard";
import RecentActivityCard from "@/components/dashboard/RecentActivityCard";

export default async function DashboardPage() {
  const data = await getDashboard();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <DashboardHeader
        name={data.user.name}
        subtitle="You have 2 sessions scheduled for today."
      />

      <div className="grid grid-cols-12 gap-6">
        <BalanceCard
          balance={data.coins.balance}
          symbol={data.coins.symbol}
          deltaText={data.coins.deltaText}
        />

        <NextUpCard
          modeLabel={data.nextUp.modeLabel}
          timeLabel={data.nextUp.timeLabel}
          title={data.nextUp.title}
          ctaLabel={data.nextUp.ctaLabel}
        />

        <WeeklyActivityCard
          teachingHours={data.weekly.teachingHours}
          learningHours={data.weekly.learningHours}
          bars={data.weekly.bars}
        />

        <RecentActivityCard items={data.activity} />
      </div>
    </div>
  );
}