"use client";

import { useBookingModal } from "@/hooks/useBookingModal";
import BookingModal from "../booking/BookingModal";
import MentorCard from "./MentorCard";

type Props = {
  view: "grid" | "list";
};

const MOCK = [
  {
    id: "1",
    name: "Sarah Jenkins",
    role: "Senior Software Engineer",
    title: "Advanced React Masterclass",
    rating: 4.9,
    next: "Today 14:00",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "2",
    name: "Marcus Kaelin",
    role: "Product Designer",
    title: "Figma Workflow & Design Systems",
    rating: 5,
    next: "Tomorrow 09:00",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
];

export default function MentorGrid({ view }: Props) {
  const { state, openModal, closeModal } = useBookingModal();
  

  return (
    <>
      <div
        className={
          view === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 gap-6"
            : "space-y-4"
        }
      >
        {MOCK.map((m, i) => (
          <MentorCard
            key={i}
            {...m}
            onBook={() =>
              openModal({
                name: m.name,
                avatar: m.avatar,
                title: m.title,
              })
            }
          />
        ))}
      </div>

      <BookingModal
        open={state.open}
        mentor={state.mentor}
        onClose={closeModal}
      />
    </>
  );
}