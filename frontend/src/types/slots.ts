export type Slot = {
  id: string;
  start: string; // ISO datetime
  end: string;
  price: number;
  status: "available" | "booked";
};

export type SlotsResponse = {
  mentorId: string;
  slots: Slot[];
};