import { Session } from "@/lib/mock/sessions";

export default function SessionCard({ session }: { session: Session }) {
  const date = new Date(session.time);

  return (
    <div className="bg-card-dark border border-surface-dark rounded-2xl p-6 flex items-center justify-between">
      
      <div className="space-y-1">
        <h3 className="font-bold text-lg">{session.title}</h3>
        <p className="text-sm text-muted-text">
          with {session.mentor}
        </p>

        <p className="text-xs text-muted-text">
          {date.toLocaleDateString()} · {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>

      {session.status === "upcoming" ? (
        <button className="bg-primary text-white px-4 py-2 rounded-xl font-bold">
          Join
        </button>
      ) : (
        <span className="text-xs font-bold text-muted-text">
          Completed
        </span>
      )}
    </div>
  );
}