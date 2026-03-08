export type Transaction = {
  id: string;
  type: "earn" | "spend";
  amount: number;
  title: string;
  date: string;
};

export const WALLET_BALANCE = 540;

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    type: "spend",
    amount: 1,
    title: "React session with Sarah Jenkins",
    date: "2026-03-10T14:00:00",
  },
  {
    id: "2",
    type: "earn",
    amount: 2,
    title: "Teaching Python basics",
    date: "2026-03-08T10:00:00",
  },
];