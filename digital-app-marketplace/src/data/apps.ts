import { appMeta } from "./appMeta";

type AppBase = {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  developer: string;
  description: string;
  longDescription?: string;
  rating: number;
  ratingCount: string;
  downloads: string;
  aiScore: number;
  iconColor: string;
  iconLabel: string;
};

export type AppItem = AppBase & {
  domain: string;
  iconSlug: string;
  aiInsight: string;
};

const baseApps: AppBase[] = [
  {
    id: "spotify",
    name: "Spotify",
    category: "Music & Audio",
    categoryId: "music",
    developer: "Spotify AB",
    description:
      "Listen to millions of songs and podcasts. Discover new music, create playlists, and enjoy ad-free listening with Premium.",
    longDescription:
      "Spotify is the world's most popular audio streaming subscription service with a community of millions of listeners. Stream music and podcasts, build playlists, and get personalized recommendations powered by machine learning.",
    rating: 4.8,
    ratingCount: "12.5M",
    downloads: "100M+",
    aiScore: 92,
    iconColor: "#1DB954",
    iconLabel: "S",
  },
  {
    id: "duolingo",
    name: "Duolingo",
    category: "Education",
    categoryId: "education",
    developer: "Duolingo Inc.",
    description:
      "Learn languages with fun, bite-sized lessons. Practice speaking, reading, and writing every day.",
    longDescription:
      "Duolingo is the fun, free app for learning 40+ languages through quick, bite-sized lessons. Practice speaking, reading, listening, and writing to build your vocabulary and grammar skills.",
    rating: 4.7,
    ratingCount: "8.2M",
    downloads: "500M+",
    aiScore: 88,
    iconColor: "#58CC02",
    iconLabel: "D",
  },
  {
    id: "notion",
    name: "Notion",
    category: "Productivity",
    categoryId: "business",
    developer: "Notion Labs",
    description:
      "All-in-one workspace for notes, docs, wikis, and project management. Organize your life and work in one place.",
    longDescription:
      "Notion is a connected workspace where you write, plan, and get organized. Take notes, manage projects, and collaborate with your team — all in one tool that adapts to the way you work.",
    rating: 4.6,
    ratingCount: "1.5M",
    downloads: "50M+",
    aiScore: 85,
    iconColor: "#000000",
    iconLabel: "N",
  },
  {
    id: "figma",
    name: "Figma",
    category: "Design",
    categoryId: "design",
    developer: "Figma Inc.",
    description:
      "Collaborative interface design tool. Design, prototype, and gather feedback in one place.",
    rating: 4.9,
    ratingCount: "2.1M",
    downloads: "30M+",
    aiScore: 94,
    iconColor: "#A259FF",
    iconLabel: "F",
  },
  {
    id: "minecraft",
    name: "Minecraft",
    category: "Games",
    categoryId: "games",
    developer: "Mojang Studios",
    description:
      "Build, explore, and survive in infinite worlds. Play solo or with friends online.",
    rating: 4.5,
    ratingCount: "5.8M",
    downloads: "200M+",
    aiScore: 81,
    iconColor: "#62B47A",
    iconLabel: "M",
  },
  {
    id: "slack",
    name: "Slack",
    category: "Business",
    categoryId: "business",
    developer: "Salesforce",
    description:
      "Team communication hub. Channels, messaging, and integrations for modern work.",
    rating: 4.4,
    ratingCount: "900K",
    downloads: "25M+",
    aiScore: 79,
    iconColor: "#4A154B",
    iconLabel: "S",
  },
  {
    id: "netflix",
    name: "Netflix",
    category: "Entertainment",
    categoryId: "music",
    developer: "Netflix Inc.",
    description: "Watch TV shows, movies, and originals on any device. Download and watch offline.",
    rating: 4.6,
    ratingCount: "15.2M",
    downloads: "1B+",
    aiScore: 90,
    iconColor: "#E50914",
    iconLabel: "N",
  },
  {
    id: "youtube",
    name: "YouTube",
    category: "Video",
    categoryId: "education",
    developer: "Google LLC",
    description: "Watch, listen, and discover millions of videos from creators around the world.",
    rating: 4.5,
    ratingCount: "22M",
    downloads: "10B+",
    aiScore: 87,
    iconColor: "#FF0000",
    iconLabel: "Y",
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "Social",
    categoryId: "design",
    developer: "Meta",
    description: "Share photos and stories, connect with friends, and explore trending content.",
    rating: 4.4,
    ratingCount: "18M",
    downloads: "5B+",
    aiScore: 82,
    iconColor: "#E1306C",
    iconLabel: "I",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "Communication",
    categoryId: "business",
    developer: "Meta",
    description: "Simple, reliable messaging and calling — free worldwide.",
    rating: 4.3,
    ratingCount: "11M",
    downloads: "5B+",
    aiScore: 84,
    iconColor: "#25D366",
    iconLabel: "W",
  },
  {
    id: "zoom",
    name: "Zoom",
    category: "Business",
    categoryId: "business",
    developer: "Zoom Video",
    description: "Video meetings, webinars, and team chat for work and school.",
    rating: 4.2,
    ratingCount: "3.4M",
    downloads: "500M+",
    aiScore: 78,
    iconColor: "#2D8CFF",
    iconLabel: "Z",
  },
  {
    id: "canva",
    name: "Canva",
    category: "Design",
    categoryId: "design",
    developer: "Canva Pty Ltd",
    description: "Create stunning graphics, presentations, and social posts with drag-and-drop tools.",
    rating: 4.8,
    ratingCount: "4.2M",
    downloads: "100M+",
    aiScore: 91,
    iconColor: "#00C4CC",
    iconLabel: "C",
  },
  {
    id: "roblox",
    name: "Roblox",
    category: "Games",
    categoryId: "games",
    developer: "Roblox Corp",
    description: "Explore millions of experiences built by a global community of creators.",
    rating: 4.4,
    ratingCount: "6.1M",
    downloads: "1B+",
    aiScore: 80,
    iconColor: "#E2231A",
    iconLabel: "R",
  },
  {
    id: "candy-crush",
    name: "Candy Crush",
    category: "Games",
    categoryId: "games",
    developer: "King",
    description: "Match candies and solve puzzles in the sweetest puzzle adventure.",
    rating: 4.6,
    ratingCount: "9.8M",
    downloads: "1B+",
    aiScore: 76,
    iconColor: "#FF6FA5",
    iconLabel: "C",
  },
  {
    id: "khan-academy",
    name: "Khan Academy",
    category: "Education",
    categoryId: "education",
    developer: "Khan Academy",
    description: "Free lessons in math, science, economics, and more for learners of all ages.",
    rating: 4.7,
    ratingCount: "420K",
    downloads: "50M+",
    aiScore: 93,
    iconColor: "#14BF96",
    iconLabel: "K",
  },
  {
    id: "coursera",
    name: "Coursera",
    category: "Education",
    categoryId: "education",
    developer: "Coursera Inc.",
    description: "Online courses and degrees from top universities and companies.",
    rating: 4.5,
    ratingCount: "680K",
    downloads: "10M+",
    aiScore: 86,
    iconColor: "#0056D2",
    iconLabel: "C",
  },
  {
    id: "apple-music",
    name: "Apple Music",
    category: "Music & Audio",
    categoryId: "music",
    developer: "Apple Inc.",
    description: "Stream over 100 million songs, curated playlists, and exclusive releases.",
    rating: 4.7,
    ratingCount: "2.8M",
    downloads: "500M+",
    aiScore: 89,
    iconColor: "#FA243C",
    iconLabel: "A",
  },
  {
    id: "discord",
    name: "Discord",
    category: "Games",
    categoryId: "games",
    developer: "Discord Inc.",
    description: "Talk, play, and hang out with friends in voice, video, and text communities.",
    rating: 4.5,
    ratingCount: "3.9M",
    downloads: "500M+",
    aiScore: 83,
    iconColor: "#5865F2",
    iconLabel: "D",
  },
  {
    id: "tiktok",
    name: "TikTok",
    category: "Entertainment",
    categoryId: "music",
    developer: "ByteDance",
    description: "Short-form videos, trends, and creative tools for everyone.",
    rating: 4.3,
    ratingCount: "14M",
    downloads: "3B+",
    aiScore: 77,
    iconColor: "#010101",
    iconLabel: "T",
  },
  {
    id: "uber",
    name: "Uber",
    category: "Business",
    categoryId: "business",
    developer: "Uber Technologies",
    description: "Request rides, order food delivery, and track trips in real time.",
    rating: 4.1,
    ratingCount: "7.2M",
    downloads: "500M+",
    aiScore: 74,
    iconColor: "#000000",
    iconLabel: "U",
  },
  {
    id: "photoshop",
    name: "Photoshop",
    category: "Design",
    categoryId: "design",
    developer: "Adobe Inc.",
    description: "Professional photo editing and digital art on desktop and mobile.",
    rating: 4.6,
    ratingCount: "1.1M",
    downloads: "100M+",
    aiScore: 92,
    iconColor: "#31A8FF",
    iconLabel: "Ps",
  },
];

export const recommendedApps: AppItem[] = baseApps.map((app) => ({
  ...app,
  ...appMeta[app.id],
}));

export const categories = [
  {
    id: "games",
    name: "Games",
    count: "dynamic",
    gradient: "linear-gradient(160deg, #FFD89B 0%, #F8B4C4 100%)",
  },
  {
    id: "education",
    name: "Education",
    count: "dynamic",
    gradient: "linear-gradient(160deg, #F8B4C4 0%, #A8E6CF 100%)",
  },
  {
    id: "business",
    name: "Business",
    count: "dynamic",
    gradient: "linear-gradient(160deg, #A8E6CF 0%, #C4B5FD 100%)",
  },
  {
    id: "design",
    name: "Design",
    count: "dynamic",
    gradient: "linear-gradient(160deg, #BFDBFE 0%, #60A5FA 100%)",
  },
  {
    id: "music",
    name: "Music",
    count: "dynamic",
    gradient: "linear-gradient(160deg, #C4B5FD 0%, #93C5FD 100%)",
  },
];

export function getAppById(id: string): AppItem | undefined {
  return recommendedApps.find((a) => a.id === id);
}

export function getAppsByCategory(categoryId: string): AppItem[] {
  return recommendedApps.filter((a) => a.categoryId === categoryId);
}

export function getCategoryAppCount(categoryId: string): string {
  const n = getAppsByCategory(categoryId).length;
  return `${n.toLocaleString()} apps`;
}

export function searchApps(query: string): AppItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return recommendedApps;
  return recommendedApps.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.developer.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q),
  );
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}
