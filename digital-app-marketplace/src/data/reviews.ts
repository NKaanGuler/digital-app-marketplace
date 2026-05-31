export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
};

const reviewBank: Review[] = [
  {
    id: "r1",
    author: "Alex M.",
    rating: 5,
    date: "2 days ago",
    text: "Exactly what I needed. Smooth experience and great design!",
  },
  {
    id: "r2",
    author: "Jordan K.",
    rating: 4,
    date: "1 week ago",
    text: "Really good overall. Would love a few more customization options.",
  },
  {
    id: "r3",
    author: "Sam T.",
    rating: 5,
    date: "2 weeks ago",
    text: "Best app in its category. The AI recommendations are spot on.",
  },
  {
    id: "r4",
    author: "Riley P.",
    rating: 3,
    date: "3 weeks ago",
    text: "Decent app but uses a bit too much battery on older phones.",
  },
];

export function getReviewsForApp(appId: string): Review[] {
  return reviewBank.map((r) => ({
    ...r,
    id: `${appId}-${r.id}`,
  }));
}
