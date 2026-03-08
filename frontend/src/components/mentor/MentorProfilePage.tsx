"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BookingModal from "@/components/booking/BookingModal";
import { getMentorById } from "@/lib/mock/mentors";

export default function MentorProfilePage({ mentorId }: { mentorId: string }) {
  const mentor = useMemo(() => getMentorById(mentorId), [mentorId]);
  const [open, setOpen] = useState(false);

  if (!mentor) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card-dark border border-surface-dark rounded-2xl p-8">
          <h1 className="text-2xl font-black">Mentor not found</h1>
          <p className="text-muted-text mt-2">
            This mentor ID does not exist in mock data.
          </p>
          <Link className="text-primary font-bold mt-4 inline-block" href="/p2p">
            ← Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-3 text-sm">
        <Link href="/p2p" className="text-muted-text hover:text-slate-100">
          P2P Marketplace
        </Link>
        <span className="text-muted-text">/</span>
        <span className="text-slate-100 font-bold">{mentor.name}</span>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: main */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-card-dark border border-surface-dark rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-20 h-20 rounded-2xl object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-black tracking-tight">
                    {mentor.name}
                  </h1>
                  <span className="px-2 py-1 text-[10px] font-bold rounded bg-primary/20 text-primary uppercase tracking-wider">
                    Teacher
                  </span>
                </div>

                <p className="text-muted-text font-medium mt-1">{mentor.role}</p>

                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center gap-1 text-amber-400 font-bold">
                    <span className="material-symbols-outlined text-sm">
                      star
                    </span>
                    {mentor.rating}
                    <span className="text-muted-text font-medium">
                      ({mentor.reviewsCount})
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-text">
                    <span className="material-symbols-outlined text-sm">
                      translate
                    </span>
                    <span className="text-sm">
                      {mentor.languages.join(", ")}
                    </span>
                  </div>
                </div>

                <h2 className="text-xl font-extrabold mt-6">{mentor.headline}</h2>
                <p className="text-muted-text mt-2 leading-relaxed">{mentor.bio}</p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {mentor.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-bold bg-surface-dark text-muted-text"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reviews (mock UI) */}
          <div className="bg-card-dark border border-surface-dark rounded-2xl overflow-hidden">
            <div className="px-8 py-6 border-b border-surface-dark flex items-center justify-between">
              <h3 className="font-bold text-lg">Reviews</h3>
              <button className="text-primary font-bold text-sm hover:underline">
                See all
              </button>
            </div>

            <div className="p-8 space-y-6">
              {[
                {
                  name: "Alex Rivera",
                  text: "Very clear explanations and practical examples. Loved the session.",
                  rating: 5,
                },
                {
                  name: "Nina K.",
                  text: "Great structure and useful tips for large React apps.",
                  rating: 5,
                },
              ].map((r, idx) => (
                <div
                  key={idx}
                  className="border border-surface-dark rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-bold">{r.name}</div>
                    <div className="flex items-center gap-1 text-amber-400 font-bold">
                      <span className="material-symbols-outlined text-sm">
                        star
                      </span>
                      {r.rating}
                    </div>
                  </div>
                  <p className="text-muted-text mt-2">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: booking card */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-card-dark border border-surface-dark rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="text-muted-text text-xs font-bold uppercase tracking-widest">
                Booking
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-bold">
                <span className="material-symbols-outlined text-sm">paid</span> 1
                coin / hour
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-muted-text text-sm">
                <span className="material-symbols-outlined text-sm">
                  schedule
                </span>
                1 hour session
              </div>
              <div className="flex items-center gap-2 text-muted-text text-sm">
                <span className="material-symbols-outlined text-sm">
                  bolt
                </span>
                Book from available slots
              </div>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="mt-6 w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20"
            >
              View slots / Book
            </button>

            <p className="text-xs text-muted-text mt-4">
              Coins are charged when booking is confirmed.
            </p>
          </div>

          <div className="bg-card-dark border border-surface-dark rounded-2xl p-6">
            <h4 className="font-bold">About sessions</h4>
            <p className="text-muted-text text-sm mt-2 leading-relaxed">
              After booking, the session appears in Sessions and can be joined at
              its start time.
            </p>
          </div>
        </div>
      </div>

      <BookingModal
        open={open}
        mentor={{
          name: mentor.name,
          avatar: mentor.avatar,
          title: mentor.headline,
        }}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}