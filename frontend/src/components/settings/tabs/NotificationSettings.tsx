export default function NotificationSettings() {
  return (
    <div className="bg-card-dark border border-surface-dark rounded-2xl p-6 space-y-4">

      <h2 className="text-xl font-bold">
        Notifications
      </h2>

      <label className="flex items-center justify-between">

        <span>Email notifications</span>

        <input type="checkbox" defaultChecked />

      </label>

      <label className="flex items-center justify-between">

        <span>Session reminders</span>

        <input type="checkbox" defaultChecked />

      </label>

    </div>
  );
}