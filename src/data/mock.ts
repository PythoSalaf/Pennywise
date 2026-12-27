// All amounts are in kobo. Negative means money out.
export type Activity = {
  id: string;
  name: string;
  note: string;
  amount: number;
  initials: string;
};

export const BALANCE = 124_850_000; // 1,248,500.00 naira
export const WEEK_CHANGE = 8_400_000; // 84,000.00 naira

export const ACTIVITY: Activity[] = [
  {
    id: "1",
    name: "Chidi Okafor",
    note: "Transfer \u00b7 Today, 4:12 PM",
    amount: -2_500_000,
    initials: "CO",
  },
  {
    id: "2",
    name: "Salary",
    note: "Received \u00b7 Yesterday",
    amount: 45_000_000,
    initials: "SA",
  },
  {
    id: "3",
    name: "MTN Data",
    note: "Top up \u00b7 Mon",
    amount: -350_000,
    initials: "MD",
  },
  {
    id: "4",
    name: "Amaka Eze",
    note: "Received \u00b7 Sun",
    amount: 1_200_000,
    initials: "AE",
  },
  {
    id: "5",
    name: "DSTV",
    note: "Bill payment \u00b7 Sat",
    amount: -2_450_000,
    initials: "DS",
  },
];
