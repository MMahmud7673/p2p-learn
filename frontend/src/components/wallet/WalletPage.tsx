"use client";

import { useState } from "react";

type WalletTab = "transactions" | "withdrawals" | "settings";

function StatMiniCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="rounded-xl border border-surface-dark bg-slate-900/20 p-5 flex flex-col gap-2 opacity-70">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 uppercase">
          {label}
        </span>
        <span className="material-symbols-outlined text-slate-600 text-sm">
          {icon}
        </span>
      </div>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function EmptyTransactionsState() {
  return (
    <div className="relative flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-surface-dark bg-slate-900/10 p-12 text-center overflow-hidden">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-900/40 ring-1 ring-surface-dark">
        <div className="relative">
          <span className="material-symbols-outlined text-6xl text-slate-700">
            receipt_long
          </span>
          <span className="material-symbols-outlined absolute -bottom-1 -right-1 text-2xl text-primary animate-pulse">
            query_stats
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-8">
        <h3 className="text-xl font-bold text-white">No transactions yet</h3>
        <p className="mx-auto max-w-sm text-slate-400">
          You haven&apos;t made any transactions. Once you start learning or
          teaching, your financial activity will appear here.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="flex items-center justify-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-8 py-3 text-sm font-bold text-primary hover:bg-primary/20 transition-all">
          <span className="material-symbols-outlined">shopping_bag</span>
          Browse Marketplace
        </button>

        <button className="flex items-center justify-center gap-2 rounded-lg px-8 py-3 text-sm font-bold text-slate-400 hover:text-white transition-all underline underline-offset-4">
          Learn about SkillExchange Coins
        </button>
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-primary/5 opacity-30 pointer-events-none" />
    </div>
  );
}

function EmptyWithdrawalsState() {
  return (
    <div className="relative flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-surface-dark bg-slate-900/10 p-12 text-center overflow-hidden">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-900/40 ring-1 ring-surface-dark">
        <span className="material-symbols-outlined text-6xl text-slate-700">
          account_balance
        </span>
      </div>

      <div className="flex flex-col gap-2 mb-8">
        <h3 className="text-xl font-bold text-white">No withdrawals yet</h3>
        <p className="mx-auto max-w-sm text-slate-400">
          Your withdrawal history will appear here once payouts are enabled and
          you request your first withdrawal.
        </p>
      </div>

      <button className="flex items-center justify-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-8 py-3 text-sm font-bold text-primary hover:bg-primary/20 transition-all">
        <span className="material-symbols-outlined">info</span>
        View payout policy
      </button>
    </div>
  );
}

function EmptySettingsState() {
  return (
    <div className="relative flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-surface-dark bg-slate-900/10 p-12 text-center overflow-hidden">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-900/40 ring-1 ring-surface-dark">
        <span className="material-symbols-outlined text-6xl text-slate-700">
          settings
        </span>
      </div>

      <div className="flex flex-col gap-2 mb-8">
        <h3 className="text-xl font-bold text-white">Wallet settings are empty</h3>
        <p className="mx-auto max-w-sm text-slate-400">
          Configure payout methods, notifications, and transaction preferences
          once wallet settings become available.
        </p>
      </div>

      <button className="flex items-center justify-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-8 py-3 text-sm font-bold text-primary hover:bg-primary/20 transition-all">
        <span className="material-symbols-outlined">tune</span>
        Setup preferences
      </button>
    </div>
  );
}

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState<WalletTab>("transactions");

  function tabClass(tab: WalletTab) {
    return activeTab === tab
      ? "flex flex-col items-center justify-center border-b-2 border-primary pb-3 px-2 text-primary font-bold transition-all"
      : "flex flex-col items-center justify-center border-b-2 border-transparent pb-3 px-2 text-slate-400 hover:text-slate-200 font-bold transition-all";
  }

  return (
    <div className="p-6 lg:p-10 flex flex-col gap-8 max-w-6xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
          Wallet Overview
        </h1>
        <p className="text-slate-400">
          Manage your skill coins, earnings, and financial activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="relative overflow-hidden rounded-xl border border-surface-dark bg-card-dark p-8 shadow-2xl">
          <div className="absolute -top-24 -right-24 h-64 w-64 bg-primary/10 blur-[100px] rounded-full" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-500 border border-amber-500/20 w-fit">
                <span className="material-symbols-outlined text-sm">warning</span>
                Low Balance Warning
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-400">
                  Total Available Balance
                </span>
                <h2 className="text-5xl font-black text-white">
                  0 <span className="text-2xl font-bold text-slate-500">Coins</span>
                </h2>
              </div>

              <p className="max-w-md text-slate-400">
                Your wallet balance is currently empty. Start offering your
                expertise to earn coins or purchase more from the exchange.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98]">
                <span className="material-symbols-outlined">add_circle</span>
                Create Teaching Slot
              </button>

              <button className="flex items-center justify-center gap-2 rounded-lg bg-surface-dark px-6 py-4 text-sm font-bold text-slate-200 hover:bg-slate-700 transition-all">
                <span className="material-symbols-outlined">payments</span>
                Buy Coins
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex border-b border-surface-dark gap-8">
          <button
            className={tabClass("transactions")}
            onClick={() => setActiveTab("transactions")}
          >
            <span className="text-sm">Transaction History</span>
          </button>

          <button
            className={tabClass("withdrawals")}
            onClick={() => setActiveTab("withdrawals")}
          >
            <span className="text-sm">Withdrawals</span>
          </button>

          <button
            className={tabClass("settings")}
            onClick={() => setActiveTab("settings")}
          >
            <span className="text-sm">Settings</span>
          </button>
        </div>

        {activeTab === "transactions" && <EmptyTransactionsState />}
        {activeTab === "withdrawals" && <EmptyWithdrawalsState />}
        {activeTab === "settings" && <EmptySettingsState />}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
        <StatMiniCard
          label="Lifetime Earnings"
          value="0.00 Coins"
          icon="trending_up"
        />
        <StatMiniCard
          label="Active Slots"
          value="0 Slots"
          icon="schedule"
        />
        <StatMiniCard
          label="Coins Spent"
          value="0.00 Coins"
          icon="shopping_cart"
        />
      </div>
    </div>
  );
}