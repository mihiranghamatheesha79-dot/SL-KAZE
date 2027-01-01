import type { GameInput } from "@/lib/games";
import type { CategoryKey } from "@/lib/site";

const CATEGORIES: CategoryKey[] = ["pc", "mobile", "browser", "3d", "2d"];
const ACCENTS = ["cyan", "blue", "purple"];

function str(value: unknown, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function platforms(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  if (typeof value === "string") {
    return value
      .split(/[,|]/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  return [];
}

export function parseGamePayload(payload: unknown): GameInput {
  if (!payload || typeof payload !== "object") throw new Error("Invalid payload");
  const body = payload as Record<string, unknown>;

  const title = str(body.title);
  if (!title) throw new Error("Game title is required");

  let category: CategoryKey = "pc";
  if (typeof body.category === "string" && CATEGORIES.includes(body.category as CategoryKey)) {
    category = body.category as CategoryKey;
  }

  const rating = Number(body.rating);
  const accent = str(body.accent) || "cyan";

  return {
    title,
    tagline: str(body.tagline).slice(0, 140),
    description: str(body.description).slice(0, 4000),
    category,
    platforms: platforms(body.platforms),
    coverImage: str(body.coverImage).slice(0, 900),
    downloadUrl: str(body.downloadUrl).slice(0, 900),
    playUrl: str(body.playUrl).slice(0, 900),
    fileSize: str(body.fileSize).slice(0, 40),
    version: str(body.version, "1.0").slice(0, 24),
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, Math.round(rating))) : 5,
    featured: body.featured === true || body.featured === "true" || body.featured === "on",
    accent: ACCENTS.includes(accent) ? accent : "cyan",
    slug: str(body.slug),
  };
}
