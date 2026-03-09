"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type SessionStatus = "upcoming" | "completed" | "cancelled";
type SessionRoleTone = "learning" | "teaching";

type SessionItem = {
  id: string;
  person: string;
  roleLabel: string;
  roleSubLabel: string;
  roleTone: SessionRoleTone;
  title: string;
  tags: string[];
  dateLabel: string;
  timeLabel: string;
  badgeLabel: string;
  badgeValue: string;
  joinEnabled: boolean;
  avatar: string;
  online: boolean;
  status: SessionStatus;
};

const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: "1",
    person: "Sarah Jenkins",
    roleLabel: "Learning",
    roleSubLabel: "Mentee",
    roleTone: "learning",
    title: "Advanced React Patterns: HOCs and Render Props",
    tags: ["Frontend Dev", "Engineering"],
    dateLabel: "Tomorrow, 14 Oct",
    timeLabel: "10:00 AM - 11:30 AM",
    badgeLabel: "Starts In",
    badgeValue: "45m",
    joinEnabled: true,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbfOiCa7YzqIvg8ZVf9yhs7giNSrwtvj5W_L7RSpN3kNeoe_1Wu13g8Z9YRPKq-xkxL9KDN_Y26Qa8hnrBDtNyhleg_fqOS3GsD1b2a1of4lC29kQwJ4IXiAZzwp39Zt-w_3gbN553b5SVNTz2_RZkCQvWQJ2BI2wp0VLbTV4PerwbTMCrWHY_gBZ2GAgdlCczwo7d6p-rdpLpTfpBUhVxyrw-q4b6lAISdDqaAn2HDKNwC-n7h2hn5gbhZdW2fcKkFypcftjY5VA",
    online: true,
    status: "upcoming",
  },
  {
    id: "2",
    person: "Marcus Thorne",
    roleLabel: "Teaching",
    roleSubLabel: "Mentor",
    roleTone: "teaching",
    title: "Mastering Figma Auto-Layout and Variants",
    tags: ["UI Design", "Product"],
    dateLabel: "Friday, 18 Oct",
    timeLabel: "02:00 PM - 03:00 PM",
    badgeLabel: "Date",
    badgeValue: "18 Oct",
    joinEnabled: false,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv8RRnkt9NHsGqRnbWGNpU7D2MgTjXqZfvCY135UXxh0BFtDSpo7sVOSHAgUv5PvgzxcWyP12eJaKokkMkR-aeBiaTXGEYOYsI0TVhD__kkW_nc3hozlbysGKoZcPB1ff2tGjyi0VZyX95j2XKAAgZgUFpbYryraFap3JnM9AfMguHg_Bgl9A5FFyqVOukbcHXtDn8AyKg9QXhqNZh6P86ZzYlnXVl_cAOLA4aDrkcvmATjlMsvldjqOj9E-lscZibRLjtrWWb6s0",
    online: false,
    status: "upcoming",
  },
  {
    id: "3",
    person: "David Kim",
    roleLabel: "Learning",
    roleSubLabel: "Mentee",
    roleTone: "learning",
    title: "Public Speaking for Introverts: Step-by-Step",
    tags: ["Soft Skills", "Career"],
    dateLabel: "Tuesday, 22 Oct",
    timeLabel: "09:00 AM - 10:00 AM",
    badgeLabel: "Date",
    badgeValue: "22 Oct",
    joinEnabled: false,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBP0IyKApqbFKSm_UhlDgnT8-1S4b1_5VV5AwCs4_pd3PvpS6x-14AjTiU6X4bjzdOsXwirPSWY-lFmB0sHoSO7k2QocBNILv8ObOkghMzAwD8a5YpjxBX70lkZLd0IymybztrJFr93z4f98ctvASwv0CDEui4PzIxcXuH3uRh5gVvE4Z413xcMHamLjsr4ShuKEg883uwTMh3-Q6QQpsMFvbGohuJFqnXp_NSJFr4biCMRQxBV--bco9lUWBJiICJqtryf-FUVVKg",
    online: false,
    status: "upcoming",
  },
  {
    id: "4",
    person: "Emma Brooks",
    roleLabel: "Teaching",
    roleSubLabel: "Mentor",
    roleTone: "teaching",
    title: "Java Basics for Beginners",
    tags: ["Programming", "Java"],
    dateLabel: "Completed on 10 Oct",
    timeLabel: "11:00 AM - 12:00 PM",
    badgeLabel: "Done",
    badgeValue: "✓",
    joinEnabled: false,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    online: false,
    status: "completed",
  },
  {
    id: "5",
    person: "Ali Karimov",
    roleLabel: "Learning",
    roleSubLabel: "Mentee",
    roleTone: "learning",
    title: "English Conversation Practice",
    tags: ["Languages", "Speaking"],
    dateLabel: "Completed on 09 Oct",
    timeLabel: "04:00 PM - 05:00 PM",
    badgeLabel: "Done",
    badgeValue: "✓",
    joinEnabled: false,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    online: false,
    status: "completed",
  },
  {
    id: "6",
    person: "Nodira Usmonova",
    roleLabel: "Learning",
    roleSubLabel: "Mentee",
    roleTone: "learning",
    title: "Algebra Revision Session",
    tags: ["Math", "Algebra"],
    dateLabel: "Cancelled on 08 Oct",
    timeLabel: "01:00 PM - 02:00 PM",
    badgeLabel: "Cancelled",
    badgeValue: "×",
    joinEnabled: false,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop",
    online: false,
    status: "cancelled",
  },
];

function StatCard({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: number;
  tone: "primary" | "success" | "muted";
  icon: string;
}) {
  const valueClass =
    tone === "success"
      ? "text-emerald-500"
      : tone === "muted"
        ? "text-slate-400"
        : "text-slate-100";

  const iconWrapClass =
    tone === "success"
      ? "bg-emerald-500/10 text-emerald-500"
      : tone === "muted"
        ? "bg-slate-400/10 text-slate-400"
        : "bg-primary/10 text-primary";

  return (
    <div className="bg-card-dark p-6 rounded-2xl border border-surface-dark flex items-center justify-between">
      <div>
        <p className="text-muted-text text-sm font-medium mb-1">{label}</p>
        <h3 className={`text-3xl font-bold ${valueClass}`}>{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconWrapClass}`}>
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
    </div>
  );
}

function SessionCard({
  session,
  onJoin,
  onEdit,
  onCancel,
}: {
  session: SessionItem;
  onJoin: (session: SessionItem) => void;
  onEdit: (session: SessionItem) => void;
  onCancel: (session: SessionItem) => void;
}) {
  const roleClass =
    session.roleTone === "teaching"
      ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
      : "bg-primary/10 text-primary border border-primary/20";

  return (
    <div className="bg-card-dark rounded-2xl border border-surface-dark overflow-hidden group hover:border-primary/50 transition-all shadow-sm hover:shadow-xl hover:shadow-primary/5">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                alt={session.person}
                src={session.avatar}
                className="w-14 h-14 rounded-2xl object-cover bg-slate-800 border border-slate-700"
              />
              {session.online && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 w-4 h-4 rounded-full border-4 border-card-dark" />
              )}
            </div>

            <div>
              <h4 className="font-bold text-lg">{session.person}</h4>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full tracking-wider ${roleClass}`}
                >
                  {session.roleLabel}
                </span>
                <span className="text-xs text-slate-500">{session.roleSubLabel}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 p-2 rounded-xl text-center min-w-[70px] border border-surface-dark">
            <p className="text-[10px] text-slate-500 font-bold uppercase">
              {session.badgeLabel}
            </p>
            <p
              className={`text-sm font-extrabold ${session.badgeLabel === "Starts In"
                  ? "text-primary"
                  : session.status === "completed"
                    ? "text-emerald-500"
                    : session.status === "cancelled"
                      ? "text-red-400"
                      : "text-slate-200"
                }`}
            >
              {session.badgeValue}
            </p>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-xl font-bold leading-tight">{session.title}</h3>

          <div className="flex flex-wrap gap-2">
            {session.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-slate-800 text-slate-400 text-xs font-semibold rounded-lg border border-surface-dark"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 py-3 px-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="material-symbols-outlined text-lg text-primary">
                calendar_month
              </span>
              <span className="text-sm font-medium">{session.dateLabel}</span>
            </div>

            <div className="w-px h-4 bg-slate-700" />

            <div className="flex items-center gap-2 text-slate-300">
              <span className="material-symbols-outlined text-lg text-primary">
                schedule
              </span>
              <span className="text-sm font-medium">{session.timeLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            className={[
              "flex-1 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all",
              session.joinEnabled
                ? "bg-primary text-white hover:bg-primary/90"
                : "bg-slate-800 text-slate-400 cursor-not-allowed",
            ].join(" ")}
            disabled={!session.joinEnabled}
            onClick={() => onJoin(session)}
          >
            <span className="material-symbols-outlined text-xl">video_call</span>
            Join Session
          </button>

          <button
            className="w-12 h-12 flex items-center justify-center rounded-xl border border-surface-dark hover:bg-slate-800 transition-colors text-slate-400"
            onClick={() => onEdit(session)}
          >
            <span className="material-symbols-outlined">edit_calendar</span>
          </button>

          <button
            className="w-12 h-12 flex items-center justify-center rounded-xl border border-surface-dark hover:bg-red-500/10 hover:text-red-500 transition-colors text-slate-400"
            onClick={() => onCancel(session)}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function BaseModal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background-dark/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border border-surface-dark bg-card-dark shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-surface-dark">
          <h3 className="text-xl font-extrabold">{title}</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-800"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function SessionsPage() {
  const [activeTab, setActiveTab] = useState<SessionStatus>("upcoming");
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [joinSession, setJoinSession] = useState<SessionItem | null>(null);
  const [editSession, setEditSession] = useState<SessionItem | null>(null);
  const [cancelSession, setCancelSession] = useState<SessionItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");

  const counts = useMemo(
    () => ({
      upcoming: sessions.filter((s) => s.status === "upcoming").length,
      completed: sessions.filter((s) => s.status === "completed").length,
      cancelled: sessions.filter((s) => s.status === "cancelled").length,
    }),
    [sessions]
  );

  const visibleSessions = useMemo(
    () => sessions.filter((s) => s.status === activeTab),
    [sessions, activeTab]
  );

  function tabClass(tab: SessionStatus) {
    return activeTab === tab
      ? "pb-4 px-2 text-primary font-bold relative after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[2px] after:bg-primary flex items-center gap-2"
      : "pb-4 px-2 text-slate-500 font-medium hover:text-slate-300 flex items-center gap-2";
  }

  function openEditModal(session: SessionItem) {
    setEditSession(session);
    setEditTitle(session.title);
    setEditDate(session.dateLabel);
    setEditTime(session.timeLabel);
  }

  function saveEdit() {
    if (!editSession) return;

    setSessions((prev) =>
      prev.map((item) =>
        item.id === editSession.id
          ? {
            ...item,
            title: editTitle,
            dateLabel: editDate,
            timeLabel: editTime,
          }
          : item
      )
    );

    setEditSession(null);
  }

  function confirmCancel() {
    if (!cancelSession) return;

    setSessions((prev) =>
      prev.map((item) =>
        item.id === cancelSession.id
          ? {
            ...item,
            status: "cancelled",
            badgeLabel: "Cancelled",
            badgeValue: "×",
            joinEnabled: false,
            dateLabel: `Cancelled • ${item.dateLabel}`,
          }
          : item
      )
    );

    setCancelSession(null);
    setActiveTab("cancelled");
  }

  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Sessions</h1>
        <p className="text-slate-500 dark:text-slate-400">
          Manage your upcoming and past learning exchanges. Stay on track with your growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard
          label="Upcoming Sessions"
          value={counts.upcoming}
          tone="primary"
          icon="event_upcoming"
        />
        <StatCard
          label="Completed"
          value={counts.completed}
          tone="success"
          icon="check_circle"
        />
        <StatCard
          label="Cancelled"
          value={counts.cancelled}
          tone="muted"
          icon="cancel"
        />
      </div>

      <div className="mb-6 border-b border-surface-dark flex items-center justify-between">
        <div className="flex gap-8">
          <button className={tabClass("upcoming")} onClick={() => setActiveTab("upcoming")}>
            Upcoming
            <span className={activeTab === "upcoming" ? "bg-primary/20 text-xs py-0.5 px-2 rounded-full" : "bg-slate-800 text-xs py-0.5 px-2 rounded-full"}>
              {counts.upcoming}
            </span>
          </button>

          <button className={tabClass("completed")} onClick={() => setActiveTab("completed")}>
            Completed
            <span className={activeTab === "completed" ? "bg-primary/20 text-xs py-0.5 px-2 rounded-full" : "bg-slate-800 text-xs py-0.5 px-2 rounded-full"}>
              {counts.completed}
            </span>
          </button>

          <button className={tabClass("cancelled")} onClick={() => setActiveTab("cancelled")}>
            Cancelled
            <span className={activeTab === "cancelled" ? "bg-primary/20 text-xs py-0.5 px-2 rounded-full" : "bg-slate-800 text-xs py-0.5 px-2 rounded-full"}>
              {counts.cancelled}
            </span>
          </button>
        </div>

        <Link
          href="/p2p"
          className="mb-3 px-4 py-2 bg-primary text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Session
        </Link>
      </div>

      {visibleSessions.length === 0 ? (
        <div className="rounded-2xl border border-surface-dark bg-card-dark p-10 text-center text-slate-400">
          No sessions in this section.
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {visibleSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onJoin={setJoinSession}
              onEdit={openEditModal}
              onCancel={setCancelSession}
            />
          ))}
        </div>
      )}

      <BaseModal
        open={!!joinSession}
        title="Join Session"
        onClose={() => setJoinSession(null)}
      >
        {joinSession && (
          <div className="space-y-5">
            <div>
              <p className="text-sm text-slate-400 mb-1">Session</p>
              <h4 className="text-lg font-bold">{joinSession.title}</h4>
            </div>

            <div className="rounded-2xl bg-slate-800/40 border border-surface-dark p-4 space-y-2">
              <p className="text-sm text-slate-300">
                Mentor / Learner: <span className="font-bold text-white">{joinSession.person}</span>
              </p>
              <p className="text-sm text-slate-300">
                Date: <span className="font-bold text-white">{joinSession.dateLabel}</span>
              </p>
              <p className="text-sm text-slate-300">
                Time: <span className="font-bold text-white">{joinSession.timeLabel}</span>
              </p>
            </div>

            <div className="flex gap-3">
              <button
                className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold"
                onClick={() => setJoinSession(null)}
              >
                Close
              </button>
              <button
                className="flex-1 py-3 rounded-xl bg-primary text-white font-bold"
                onClick={() => {
                  console.log("join session", joinSession.id);
                  setJoinSession(null);
                }}
              >
                Open Meeting
              </button>
            </div>
          </div>
        )}
      </BaseModal>

      <BaseModal
        open={!!editSession}
        title="Edit Session"
        onClose={() => setEditSession(null)}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Session Title
            </label>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full rounded-xl bg-slate-800 border border-surface-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Date Label
            </label>
            <input
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
              className="w-full rounded-xl bg-slate-800 border border-surface-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Time Label
            </label>
            <input
              value={editTime}
              onChange={(e) => setEditTime(e.target.value)}
              className="w-full rounded-xl bg-slate-800 border border-surface-dark px-4 py-3 text-white"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold"
              onClick={() => setEditSession(null)}
            >
              Cancel
            </button>
            <button
              className="flex-1 py-3 rounded-xl bg-primary text-white font-bold"
              onClick={saveEdit}
            >
              Save Changes
            </button>
          </div>
        </div>
      </BaseModal>

      <BaseModal
        open={!!cancelSession}
        title="Cancel Session"
        onClose={() => setCancelSession(null)}
      >
        {cancelSession && (
          <div className="space-y-5">
            <p className="text-slate-300">
              Are you sure you want to cancel
              <span className="font-bold text-white"> {cancelSession.title}</span>?
            </p>

            <div className="flex gap-3">
              <button
                className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold"
                onClick={() => setCancelSession(null)}
              >
                Keep Session
              </button>
              <button
                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold"
                onClick={confirmCancel}
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        )}
      </BaseModal>
    </div>
  );
}