import { API_BASE_URL, DATA_SOURCE } from "./constants";
import type { DashboardSummary } from "@/types/dashboard";
import type { SlotsResponse } from "@/types/slots";


type FetchJsonInit = Omit<RequestInit, "body"> & { body?: unknown };

async function fetchJson<T>(url: string, init?: FetchJsonInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Request failed ${res.status}: ${text || res.statusText}`);
  }

  return (await res.json()) as T;
}

function endpoint(path: string) {
  // Server Component fetch uchun absolute URL kerak
  const base =
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      : "";

  if (DATA_SOURCE === "mock") {
    return `${base}/api/mock${path}`;
  }

  if (!API_BASE_URL) throw new Error("NEXT_PUBLIC_API_URL is missing");
  return `${base}${API_BASE_URL}${path}`;
}

/** Example: marketplace list */
export async function getMarketplace() {
  return fetchJson<{ items: any[] }>(endpoint("/marketplace"));
}

export async function getDashboard() {
  return fetchJson<DashboardSummary>(endpoint("/dashboard"));
}

export async function getSlots(mentorId: string) {
  return fetchJson<SlotsResponse>(endpoint(`/slots/${mentorId}`));
}