import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { channelVideos, games, media, messages, type GameRow } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { slugify } from "@/lib/utils";
import type { CategoryKey } from "@/lib/site";

export type GameInput = {
  title: string;
  tagline?: string;
  description?: string;
  category: CategoryKey;
  platforms?: string[];
  coverImage?: string;
  downloadUrl?: string;
  playUrl?: string;
  fileSize?: string;
  version?: string;
  rating?: number;
  featured?: boolean;
  accent?: string;
  slug?: string;
};

export type GameFilter = { q?: string; category?: string; limit?: number };

async function safeSeed() {
  try {
    await ensureSeeded();
  } catch {
    /* database not ready yet — page will render empty states */
  }
}

export async function listGames(filter: GameFilter = {}): Promise<GameRow[]> {
  await safeSeed();
  const conditions: SQL[] = [];
  if (filter.q && filter.q.trim()) {
    const term = `%${filter.q.trim()}%`;
    const search = or(ilike(games.title, term), ilike(games.tagline, term), ilike(games.description, term));
    if (search) conditions.push(search);
  }
  if (filter.category && filter.category !== "all") {
    conditions.push(eq(games.category, filter.category));
  }
  const result = await db
    .select()
    .from(games)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(games.featured), desc(games.createdAt), desc(games.id))
    .limit(filter.limit ?? 60);
  return result;
}

export async function getGameBySlug(slug: string) {
  await safeSeed();
  const rows = await db.select().from(games).where(eq(games.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getGameById(id: number) {
  const rows = await db.select().from(games).where(eq(games.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function listFeatured(limit = 3) {
  await safeSeed();
  const rows = await db
    .select()
    .from(games)
    .where(eq(games.featured, true))
    .orderBy(desc(games.createdAt))
    .limit(limit);
  return rows;
}

export async function relatedGames(game: GameRow, limit = 3) {
  const rows = await db
    .select()
    .from(games)
    .where(and(eq(games.category, game.category)))
    .orderBy(desc(games.featured), desc(games.id))
    .limit(limit + 1);
  const filtered = rows.filter((row) => row.id !== game.id);
  if (filtered.length >= limit) return filtered.slice(0, limit);
  const extras = await listGames({ limit: limit + 4 });
  const combined = [...filtered, ...extras.filter((g) => g.id !== game.id && !filtered.some((f) => f.id === g.id))];
  return combined.slice(0, limit);
}

export async function createGame(input: GameInput) {
  const slug = slugify(input.slug || input.title);
  if (!slug) throw new Error("A title is required");
  const rows = await db
    .insert(games)
    .values({
      slug,
      title: input.title.trim(),
      tagline: input.tagline?.trim() ?? "",
      description: input.description?.trim() ?? "",
      category: input.category,
      platforms: input.platforms ?? [],
      coverImage: input.coverImage ?? "",
      downloadUrl: input.downloadUrl ?? "",
      playUrl: input.playUrl ?? "",
      fileSize: input.fileSize ?? "",
      version: input.version ?? "1.0",
      rating: input.rating ?? 5,
      featured: input.featured ?? false,
      accent: input.accent ?? "cyan",
      updatedAt: new Date(),
    })
    .returning();
  return rows[0];
}

export async function updateGame(id: number, input: Partial<GameInput>) {
  const slug = input.title || input.slug ? slugify(input.slug || input.title || "") : undefined;
  const rows = await db
    .update(games)
    .set({
      ...(input.title !== undefined ? { title: input.title.trim() } : {}),
      ...(slug ? { slug } : {}),
      ...(input.tagline !== undefined ? { tagline: input.tagline.trim() } : {}),
      ...(input.description !== undefined ? { description: input.description.trim() } : {}),
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.platforms !== undefined ? { platforms: input.platforms } : {}),
      ...(input.coverImage !== undefined ? { coverImage: input.coverImage } : {}),
      ...(input.downloadUrl !== undefined ? { downloadUrl: input.downloadUrl } : {}),
      ...(input.playUrl !== undefined ? { playUrl: input.playUrl } : {}),
      ...(input.fileSize !== undefined ? { fileSize: input.fileSize } : {}),
      ...(input.version !== undefined ? { version: input.version } : {}),
      ...(input.rating !== undefined ? { rating: Math.min(5, Math.max(1, Math.round(input.rating))) } : {}),
      ...(input.featured !== undefined ? { featured: input.featured } : {}),
      ...(input.accent !== undefined ? { accent: input.accent } : {}),
      updatedAt: new Date(),
    })
    .where(eq(games.id, id))
    .returning();
  return rows[0] ?? null;
}

export async function deleteGame(id: number) {
  await db.delete(games).where(eq(games.id, id));
  return true;
}

export async function listMedia() {
  return db.select().from(media).orderBy(desc(media.createdAt));
}

export async function listChannelVideos() {
  await safeSeed();
  return db.select().from(channelVideos).orderBy(channelVideos.position, desc(channelVideos.createdAt));
}

export async function listMessages() {
  return db.select().from(messages).orderBy(desc(messages.createdAt));
}
