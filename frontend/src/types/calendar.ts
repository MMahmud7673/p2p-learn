export type CalendarSlotType = "teaching" | "learning";

export type CalendarSlot = {
  id: string;
  title: string;
  categoryLabel: string;
  categoryIcon: string;
  focus: string;
  type: CalendarSlotType;
  start: string;
  end: string;
  dayIndex: number;
};