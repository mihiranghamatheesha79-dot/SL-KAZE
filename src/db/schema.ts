import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/**
 * Game catalog. `category` is one of: pc | mobile | browser | 3d | 2d
 * `platforms` is a Postgres text[] array (Windows, Android, iOS, Web, ...)
 */
export const games = pgTable("games", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  category: text("category").notNull().default("pc"),
  platforms: text("platforms")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  coverImage: text("cover_image").notNull().default(""),
  downloadUrl: text("download_url").notNull().default(""),
  playUrl: text("play_url").notNull().default(""),
  fileSize: text("file_size").notNull().default(""),
  version: text("version").notNull().default("1.0"),
  rating: integer("rating").notNull().default(5),
  featured: boolean("featured").notNull().default(false),
  accent: text("accent").notNull().default("cyan"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Media library for owner uploads (Supabase Storage or local disk storage). */
export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  key: text("key").notNull().unique(),
  url: text("url").notNull(),
  mime: text("mime").notNull().default("application/octet-stream"),
  size: integer("size").notNull().default(0),
  kind: text("kind").notNull().default("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** YouTube channel videos embedded in the SL KAZE channel section. */
export const channelVideos = pgTable("channel_videos", {
  id: serial("id").primaryKey(),
  videoId: text("video_id").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Contact form submissions from visitors. */
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  read: boolean("read").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type GameRow = typeof games.$inferSelect;
export type MediaRow = typeof media.$inferSelect;
export type ChannelVideoRow = typeof channelVideos.$inferSelect;
export type MessageRow = typeof messages.$inferSelect;
