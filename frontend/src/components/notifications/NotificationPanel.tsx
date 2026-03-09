"use client";

import type { NotificationItem } from "@/types/notification";

function getBadgeColor(type?: NotificationItem["type"]) {
  if (type === "success") return "bg-emerald-500";
  if (type === "warning") return "bg-amber-500";
  return "bg-primary";
}

export default function NotificationPanel({
  open,
  notifications,
  onClose,
}: {
  open: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
}) {
  return (
    <>
      <div
        className={[
          "fixed inset-0 bg-black/30 backdrop-blur-[1px] z-40 transition-opacity",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={onClose}
      />

      <aside
        className={[
          "fixed top-0 right-0 h-screen z-50 w-full sm:w-[420px] lg:w-[25vw] min-w-[320px] max-w-[520px]",
          "bg-background-light dark:bg-card-dark border-l border-slate-200 dark:border-slate-800 shadow-2xl",
          "transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="h-full flex flex-col">
          <div className="h-20 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold">Notifications</h3>
              <p className="text-xs text-muted-text">
                Recent platform updates and reminders
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-text hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-sm font-bold">
              {notifications.filter((n) => n.unread).length} unread
            </span>

            <button className="text-sm font-bold text-primary hover:underline">
              Mark all as read
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
            {notifications.map((item) => (
              <div
                key={item.id}
                className={[
                  "rounded-2xl border p-4 transition-all",
                  item.unread
                    ? "bg-primary/5 border-primary/20"
                    : "bg-white dark:bg-surface-dark/40 border-slate-200 dark:border-slate-800",
                ].join(" ")}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={[
                      "mt-1 w-2.5 h-2.5 rounded-full shrink-0",
                      getBadgeColor(item.type),
                    ].join(" ")}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>

                      {item.unread && (
                        <span className="text-[10px] font-black uppercase text-primary">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>

                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-muted-text">
                      {item.timeLabel}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}