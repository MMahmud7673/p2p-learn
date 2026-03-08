import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    mentorId: "1",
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
  });
}