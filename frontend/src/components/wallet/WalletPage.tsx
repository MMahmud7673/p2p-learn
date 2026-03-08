"use client";

import {
  WALLET_BALANCE,
  MOCK_TRANSACTIONS,
} from "@/lib/mock/wallet";
import TransactionCard from "./TransactionCard";

export default function WalletPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">

      <div>
        <h1 className="text-4xl font-black">Wallet</h1>
        <p className="text-muted-text">
          Manage your coins and transaction history.
        </p>
      </div>

      <div className="bg-card-dark border border-surface-dark rounded-2xl p-8 flex items-center justify-between">

        <div>
          <p className="text-sm text-muted-text">Balance</p>
          <h2 className="text-3xl font-black">
            {WALLET_BALANCE} Coins
          </h2>
        </div>

        <button className="bg-primary text-white px-5 py-3 rounded-xl font-bold">
          Buy Coins
        </button>

      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">
          Transactions
        </h2>

        {MOCK_TRANSACTIONS.map((tx) => (
          <TransactionCard key={tx.id} tx={tx} />
        ))}
      </div>

    </div>
  );
}