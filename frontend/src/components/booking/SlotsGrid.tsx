"use client";

import { useEffect, useState } from "react";
import { getSlots } from "@/lib/api-client";
import type { Slot } from "@/types/slots";
import SlotCard from "./SlotCard";

type Props = {
  mentorId: string;
};

export default function SlotsGrid({ mentorId }: Props) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await getSlots(mentorId);
      setSlots(res.slots);
      setLoading(false);
    }
    load();
  }, [mentorId]);

  if (loading) return <div>Loading slots...</div>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {slots.map((s) => (
        <SlotCard
          key={s.id}
          time={`${new Date(s.start).getHours()}:00 - ${new Date(
            s.end
          ).getHours()}:00`}
          price={s.price}
          available={s.status === "available"}
        />
      ))}
    </div>
  );
}