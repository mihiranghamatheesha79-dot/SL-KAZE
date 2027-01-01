import type { ChannelVideoRow, GameRow, MediaRow, MessageRow } from "@/db/schema";

function iso(value: Date | string | null | undefined) {
  return value ? new Date(value).toISOString() : null;
}

export type GameDTO = {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  platforms: string[];
  coverImage: string;
  downloadUrl: string;
  playUrl: string;
  fileSize: string;
  version: string;
  rating: number;
  featured: boolean;
  accent: string;
  createdAt: string | null;
};

export type ChannelVideoDTO = {
  id: number;
  videoId: string;
  title: string;
  description: string;
  position: number;
};

export type MediaDTO = {
  id: number;
  name: string;
  key: string;
  url: string;
  mime: string;
  size: number;
  kind: string;
  createdAt: string | null;
};

export type MessageDTO = {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string | null;
};

export function toGameDTO(row: GameRow): GameDTO {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    category: row.category,
    platforms: Array.isArray(row.platforms) ? row.platforms : [],
    coverImage: row.coverImage,
    downloadUrl: row.downloadUrl,
    playUrl: row.playUrl,
    fileSize: row.fileSize,
    version: row.version,
    rating: row.rating,
    featured: row.featured,
    accent: row.accent,
    createdAt: iso(row.createdAt),
  };
}

export function toVideoDTO(row: ChannelVideoRow): ChannelVideoDTO {
  return {
    id: row.id,
    videoId: row.videoId,
    title: row.title,
    description: row.description,
    position: row.position,
  };
}

export function toMediaDTO(row: MediaRow): MediaDTO {
  return {
    id: row.id,
    name: row.name,
    key: row.key,
    url: row.url,
    mime: row.mime,
    size: row.size,
    kind: row.kind,
    createdAt: iso(row.createdAt),
  };
}

export function toMessageDTO(row: MessageRow): MessageDTO {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    read: row.read,
    createdAt: iso(row.createdAt),
  };
}
