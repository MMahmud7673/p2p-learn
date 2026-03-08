export type DataSource = "mock" | "backend";

// default: mock (backend tayyor bo‘lmaguncha)
export const DATA_SOURCE: DataSource =
  (process.env.NEXT_PUBLIC_DATA_SOURCE as DataSource) ?? "mock";

export const APP_NAV = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { key: "p2p", label: "P2P Marketplace", href: "/p2p", icon: "storefront" },
  { key: "calendar", label: "Calendar", href: "/calendar", icon: "calendar_month" },
  { key: "sessions", label: "Sessions", href: "/sessions", icon: "video_camera_front" },
  { key: "wallet", label: "Wallet", href: "/wallet", icon: "account_balance_wallet" },
  { key: "profile", label: "Profile", href: "/profile", icon: "person" },
  { key: "settings", label: "Settings", href: "/settings", icon: "settings" },
] as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";