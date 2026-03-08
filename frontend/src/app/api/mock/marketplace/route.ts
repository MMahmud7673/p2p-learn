import { NextResponse } from "next/server";

export async function GET() {
  // minimal mock payload (keyin types bilan tozalaymiz)
  return NextResponse.json({
    items: [
      {
        id: "t1",
        role: "teacher",
        name: "Sarah Jenkins",
        title: "Advanced React Masterclass",
        category: "IT",
        direction: "React",
        rating: 4.9,
        nextAvailable: "Today 14:00",
      },
      {
        id: "t2",
        role: "teacher",
        name: "Marcus Kaelin",
        title: "Figma Workflow & Design Systems",
        category: "Design",
        direction: "UI",
        rating: 5.0,
        nextAvailable: "Tomorrow 09:00",
      },
    ],
  });
}