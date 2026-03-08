"use client";

import { useState } from "react";
import ProfileSettings from "./tabs/ProfileSettings";
import PasswordSettings from "./tabs/PasswordSettings";
import NotificationSettings from "./tabs/NotificationSettings";

type Tab = "profile" | "password" | "notifications";

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("profile");

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      <div>
        <h1 className="text-4xl font-black">Settings</h1>
        <p className="text-muted-text">
          Manage your account settings.
        </p>
      </div>

      <div className="flex gap-4 border-b border-surface-dark pb-2">

        <button
          onClick={() => setTab("profile")}
          className={`font-bold ${
            tab === "profile" ? "text-primary" : "text-muted-text"
          }`}
        >
          Profile
        </button>

        <button
          onClick={() => setTab("password")}
          className={`font-bold ${
            tab === "password" ? "text-primary" : "text-muted-text"
          }`}
        >
          Password
        </button>

        <button
          onClick={() => setTab("notifications")}
          className={`font-bold ${
            tab === "notifications"
              ? "text-primary"
              : "text-muted-text"
          }`}
        >
          Notifications
        </button>

      </div>

      {tab === "profile" && <ProfileSettings />}
      {tab === "password" && <PasswordSettings />}
      {tab === "notifications" && <NotificationSettings />}

    </div>
  );
}