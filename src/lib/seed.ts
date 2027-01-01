import { sql } from "drizzle-orm";
import { db } from "@/db";
import { channelVideos, games, media, messages } from "@/db/schema";
import type { AccentKey, CategoryKey } from "@/lib/site";

export type SeedGame = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: CategoryKey;
  platforms: string[];
  coverImage: string;
  downloadUrl: string;
  playUrl: string;
  fileSize: string;
  version: string;
  rating: number;
  featured: boolean;
  accent: AccentKey;
};

export const SEED_GAMES: SeedGame[] = [
  {
    slug: "kandy-kings",
    title: "Kandy Kings",
    tagline: "Rule the ancient city",
    description:
      "An open-world fantasy RPG set in a neon-lit Kandy at the edge of midnight. Build your alliance, master sword mastery, and take on the dragon lords hunting the city's last sacred flame. Built for high-end PC rigs with ray-traced lighting and a fully voiced Sinhala and English storyline.",
    category: "pc",
    platforms: ["Windows", "Linux"],
    coverImage: "/covers/kandy-kings.jpg",
    downloadUrl: "/api/downloads/kandy-kings",
    playUrl: "",
    fileSize: "18.4 GB",
    version: "1.2",
    rating: 5,
    featured: true,
    accent: "purple",
  },
  {
    slug: "cyber-colombo",
    title: "Cyber Colombo",
    tagline: "Neon streets. No brakes.",
    description:
      "A cyberpunk arcade racer tearing through the futuristic skyline of Colombo. Customise your machine, chase rival crews across rain-soaked highways and climb the leaderboard with nitro boosts, drift physics and a pulsing synth-wave soundtrack.",
    category: "pc",
    platforms: ["Windows"],
    coverImage: "/covers/cyber-colombo.jpg",
    downloadUrl: "/api/downloads/cyber-colombo",
    playUrl: "",
    fileSize: "12.1 GB",
    version: "1.0",
    rating: 5,
    featured: true,
    accent: "cyan",
  },
  {
    slug: "nuwara-eli-rush",
    title: "Nuwara Eli Rush",
    tagline: "Run the mist. Beat the clock.",
    description:
      "A fast, colourful endless runner sprinting through the misty tea country of Nuwara Eliya. Chain boosts, collect tea-leaf tokens and outrun the endless fog. Touch controls, one-hand play and daily challenge modes for Android and iOS.",
    category: "mobile",
    platforms: ["Android", "iOS"],
    coverImage: "/covers/nuwara-eli-rush.jpg",
    downloadUrl: "/api/downloads/nuwara-eli-rush",
    playUrl: "",
    fileSize: "86 MB",
    version: "2.3",
    rating: 5,
    featured: true,
    accent: "blue",
  },
  {
    slug: "temple-clash",
    title: "Temple Clash",
    tagline: "Arena battles in the rock fortress",
    description:
      "A 3D mobile arena brawler where three-player squads clash inside a collapsing ancient temple. Unlock warriors, craft energy blades and dominate ranked seasons with cross-play support.",
    category: "mobile",
    platforms: ["Android", "iOS"],
    coverImage: "/covers/temple-clash.jpg",
    downloadUrl: "/api/downloads/temple-clash",
    playUrl: "",
    fileSize: "412 MB",
    version: "1.4",
    rating: 4,
    featured: false,
    accent: "purple",
  },
  {
    slug: "jaffna-strike",
    title: "Jaffna Strike",
    tagline: "Harbor defence, zero mercy",
    description:
      "A twin-stick browser shooter defending a neon harbour from waves of drone raiders. Runs instantly in any modern browser, saves progress in the cloud and works beautifully on touchscreens and gamepads.",
    category: "browser",
    platforms: ["Web"],
    coverImage: "/covers/jaffna-strike.jpg",
    downloadUrl: "",
    playUrl: "",
    fileSize: "24 MB",
    version: "1.1",
    rating: 5,
    featured: true,
    accent: "cyan",
  },
  {
    slug: "neon-kite",
    title: "Neon Kite",
    tagline: "Arcade flight through the neon sky",
    description:
      "Our flagship SL KAZE arcade title. Steer a glowing dragon-kite through a neon skyline, collect energy orbs and dodge the storm. Play the free in-browser demo right here on this page.",
    category: "browser",
    platforms: ["Web"],
    coverImage: "/covers/neon-kite.jpg",
    downloadUrl: "",
    playUrl: "",
    fileSize: "6 MB",
    version: "3.0",
    rating: 5,
    featured: true,
    accent: "purple",
  },
  {
    slug: "sigiriya-ascent",
    title: "Sigiriya Ascent",
    tagline: "Climb the rock fortress",
    description:
      "A cinematic 3D exploration puzzler set inside a floating recreation of the ancient rock fortress. Solve light-based puzzles, uncover hidden frescoes and climb to the summit with a fully dynamic day-night cycle.",
    category: "3d",
    platforms: ["Windows", "PS5", "Xbox"],
    coverImage: "/covers/sigiriya-ascent.jpg",
    downloadUrl: "/api/downloads/sigiriya-ascent",
    playUrl: "",
    fileSize: "22.7 GB",
    version: "1.0",
    rating: 5,
    featured: true,
    accent: "blue",
  },
  {
    slug: "tsunami-defense",
    title: "Tsunami Defense",
    tagline: "Hold the coast. Save the island.",
    description:
      "A strategic 2D tower defence game. Build coastal defence towers, read the ocean's rhythm and protect the temple town from escalating tidal waves. Available on mobile and in the browser.",
    category: "2d",
    platforms: ["Android", "Web"],
    coverImage: "/covers/tsunami-defense.jpg",
    downloadUrl: "/api/downloads/tsunami-defense",
    playUrl: "",
    fileSize: "64 MB",
    version: "2.0",
    rating: 4,
    featured: false,
    accent: "cyan",
  },
];

export const SEED_VIDEOS = [
  {
    videoId: "lk_A_6L_uCI",
    title: "😱 මේක නම් පිස්සු හැදෙන GAME එකක්! 🔥 | IGI Sinhala Edition Gameplay 🇱🇰",
    description:
      "Sinhala IGI gameplay straight from the SL KAZE YouTube channel. Watch more on youtube.com/@slkaze.",
    position: 0,
  },
];

let seedPromise: Promise<void> | null = null;

/**
 * Idempotent bootstrap so a fresh database always has a rich catalog.
 * Runs at most once per server process.
 */
export function ensureSeeded(): Promise<void> {
  if (!seedPromise) seedPromise = runSeed().catch((error) => {
    seedPromise = null;
    throw error;
  });
  return seedPromise;
}

async function runSeed() {
  const existing = await db.select({ id: games.id }).from(games).limit(1);
  if (existing.length === 0) {
    await db.insert(games).values(
      SEED_GAMES.map((game) => ({
        ...game,
        platforms: game.platforms,
      })),
    );
  }

  const existingVideos = await db.select({ id: channelVideos.id }).from(channelVideos).limit(1);
  if (existingVideos.length === 0) {
    await db.insert(channelVideos).values(SEED_VIDEOS);
  }
}

export async function ensureTables() {
  await db.execute(sql`select 1 from games limit 1`);
}

export async function countRows() {
  const result = await Promise.all([
    db.select({ id: games.id }).from(games),
    db.select({ id: media.id }).from(media),
    db.select({ id: messages.id }).from(messages),
  ]);
  return {
    games: result[0].length,
    media: result[1].length,
    messages: result[2].length,
  };
}
