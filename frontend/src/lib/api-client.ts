import { API_BASE_URL, DATA_SOURCE } from "./constants";
import type { DashboardSummary } from "@/types/dashboard";
import type { SlotsResponse } from "@/types/slots";
import { MOCK_DASHBOARD } from "@/lib/mock/dashboard";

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
  if (!API_BASE_URL) throw new Error("NEXT_PUBLIC_API_URL is missing");
  return `${API_BASE_URL}${path}`;
}

export async function getMarketplace() {
  if (DATA_SOURCE === "mock") {
    return {
      items: [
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
      ],
    };
  }

  return fetchJson<{ items: any[] }>(endpoint("/marketplace"));
}

export async function getDashboard(): Promise<DashboardSummary> {
  if (DATA_SOURCE === "mock") {
    return MOCK_DASHBOARD;
  }

  return fetchJson<DashboardSummary>(endpoint("/dashboard"));
}

export async function getSlots(mentorId: string): Promise<SlotsResponse> {
  if (DATA_SOURCE === "mock") {
    return {
      mentorId,
      slots: [
        {
          id: "s1",
          start: "2026-03-10T14:00:00",
          end: "2026-03-10T15:00:00",
          price: 1,
          status: "available",
        },
        {
          id: "s2",
          start: "2026-03-10T15:00:00",
          end: "2026-03-10T16:00:00",
          price: 1,
          status: "booked",
        },
        {
          id: "s3",
          start: "2026-03-10T16:00:00",
          end: "2026-03-10T17:00:00",
          price: 1,
          status: "available",
        },
      ],
    };
  }

  return fetchJson<SlotsResponse>(endpoint(`/slots/${mentorId}`));
}