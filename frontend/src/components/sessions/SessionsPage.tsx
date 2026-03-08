"use client";

import { MOCK_SESSIONS } from "@/lib/mock/sessions";
import SessionCard from "./SessionCard";

export default function SessionsPage() {
  const upcoming = MOCK_SESSIONS.filter((s) => s.status === "upcoming");
  const completed = MOCK_SESSIONS.filter((s) => s.status === "completed");

  return (
    <div className="space-y-10 max-w-5xl mx-auto">

      <div>
        <h1 className="text-4xl font-black tracking-tight">
          Sessions
        </h1>
        <p className="text-muted-text mt-2">
          Manage your upcoming and past learning sessions.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Upcoming</h2>

        {upcoming.length === 0 ? (
          <p className="text-muted-text text-sm">
            No upcoming sessions.
          </p>
        ) : (
          upcoming.map((s) => (
            <SessionCard key={s.id} session={s} />
          ))
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Completed</h2>

        {completed.length === 0 ? (
          <p className="text-muted-text text-sm">
            No past sessions.
          </p>
        ) : (
          completed.map((s) => (
            <SessionCard key={s.id} session={s} />
          ))
        )}
      </div>

    </div>
  );
}