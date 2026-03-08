export type Mentor = {
  id: string;
  name: string;
  role: string;
  headline: string;
  bio: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  tags: string[];
  languages: string[];
};

export const MOCK_MENTORS: Mentor[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    role: "Senior Software Engineer",
    headline: "Advanced React Masterclass: Patterns & Optimization",
    bio: "Learn memoization, custom hooks, state management patterns, and how to optimize large React apps with real-world examples.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAlpXcOxvCQjHBALir4UlvPoFVNqaueEX69zYMYqhE8jPiKW8UPneWTHTlSmRdtChS7XLLTbq4TWksgKCejtvTgZQAjYywP-kNa9chD53hwDPOkR9H-jeqYa-GshZTofHTN3ppCrcqr5vPZ-nkrsyaVhX7UYJZDWUvi3lRoBacvD59ORqAQn9ti4ysgzU3Nwzqdjb_KqFfOPc37kGbxEyXyCynFmkW247_o_QBetEA5oynTx1Qn7BoBd2rSgDEX1G4aaWpO3f3IzYg",
    rating: 4.9,
    reviewsCount: 128,
    tags: ["React", "TypeScript", "Hooks", "Performance"],
    languages: ["English", "Russian"],
  },
  {
    id: "2",
    name: "Marcus Kaelin",
    role: "Product Designer",
    headline: "Figma Workflow & Design Systems Architecture",
    bio: "Design systems that scale: variables, auto-layout, component libraries, and dev-friendly handoff practices.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhXkFzdsOIP__ArZhUZuxvriGrXgs2ZEPB-oC1vntHA7BuAYQ2UKNFrrzJBnnjrmiKSX4gkXmBjEo24Faku3IeE7LCXtqOkyoLBVRAQPsne-2qUeEUlRs8WqgWOeYTvpNBfygLsiZgavXZq0scT_iFWt0hcMI2Dj9v34GWmKi0A9D3TZUC6lNb6RF8Ka6qMJYmj5HaVsdn7Mhr87ZdHsusZfevVlv1v97P-Sgme1p0mkgdysYEiJeRt73jC6x8EaTbvZxlOnJjx_M",
    rating: 5.0,
    reviewsCount: 54,
    tags: ["Figma", "Design Systems", "UX"],
    languages: ["English"],
  },
];

export function getMentorById(id: string) {
  return MOCK_MENTORS.find((m) => m.id === id) ?? null;
}