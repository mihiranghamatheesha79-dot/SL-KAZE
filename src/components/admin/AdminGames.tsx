"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { EmptyState, Modal, Panel } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIES, categoryLabel } from "@/lib/site";
import type { GameDTO } from "@/lib/serializers";
import { cn } from "@/lib/utils";

const PLATFORM_OPTIONS = ["Windows", "Linux", "macOS", "Android", "iOS", "Web", "PS5", "Xbox"];

type FormState = {
  title: string;
  slug: string;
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
};

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  tagline: "",
  description: "",
  category: "pc",
  platforms: [],
  coverImage: "",
  downloadUrl: "",
  playUrl: "",
  fileSize: "",
  version: "1.0",
  rating: 5,
  featured: false,
  accent: "cyan",
};

export function AdminGames({
  games,
  onChange,
}: {
  games: GameDTO[];
  onChange: (games: GameDTO[]) => void;
}) {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<GameDTO | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return games;
    return games.filter(
      (game) =>
        game.title.toLowerCase().includes(term) ||
        game.slug.includes(term) ||
        game.category.includes(term),
    );
  }, [games, query]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function togglePlatform(platform: string) {
    setForm((previous) => ({
      ...previous,
      platforms: previous.platforms.includes(platform)
        ? previous.platforms.filter((item) => item !== platform)
        : [...previous.platforms, platform],
    }));
  }

  function openNew() {
    setForm(EMPTY_FORM);
    setEditing(null);
    setIsNew(true);
    setError("");
  }

  function openEdit(game: GameDTO) {
    setForm({
      title: game.title,
      slug: game.slug,
      tagline: game.tagline,
      description: game.description,
      category: game.category,
      platforms: game.platforms,
      coverImage: game.coverImage,
      downloadUrl: game.downloadUrl,
      playUrl: game.playUrl,
      fileSize: game.fileSize,
      version: game.version,
      rating: game.rating,
      featured: game.featured,
      accent: game.accent,
    });
    setEditing(game);
    setIsNew(false);
    setError("");
  }

  function closeModal() {
    setIsNew(false);
    setEditing(null);
    setError("");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch(
        isNew ? "/api/admin/games" : `/api/admin/games/${editing?.id}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = (await response.json()) as { game?: GameDTO; error?: string };
      if (!response.ok || !data.game) throw new Error(data.error || "Unable to save this game.");
      const saved = data.game;
      onChange(isNew ? [saved, ...games] : games.map((game) => (game.id === saved.id ? saved : game)));
      closeModal();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save this game.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(game: GameDTO) {
    if (!window.confirm(`Delete “${game.title}” permanently? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/games/${game.id}`, { method: "DELETE" });
    if (!response.ok) {
      window.alert("Unable to delete this game. Please try again.");
      return;
    }
    onChange(games.filter((item) => item.id !== game.id));
  }

  async function uploadCover(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", "image");
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = (await response.json()) as { media?: { url: string }; error?: string };
      if (!response.ok || !result.media) throw new Error(result.error || "Upload failed.");
      setField("coverImage", result.media.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <>
      <Panel
        title="Game catalog"
        description="Create, edit and delete the games shown across the hub."
        action={
          <button type="button" onClick={openNew} className="btn btn-primary px-3.5 py-2 text-[0.65rem]">
            <Icon name="plus" size={14} />
            New game
          </button>
        }
      >
        <div className="relative mb-4">
          <Icon name="search" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-300/60" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="field pl-10"
            placeholder="Search the catalog by title, slug or category…"
            aria-label="Search catalog"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="gamepad"
            title="No games match"
            description="Try another search term, or create a brand new title for the hub."
            action={
              <button type="button" onClick={openNew} className="btn btn-primary px-3.5 py-2 text-[0.65rem]">
                <Icon name="plus" size={13} />
                Add a game
              </button>
            }
          />
        ) : (
          <div className="space-y-2">
            {filtered.map((game) => (
              <div
                key={game.id}
                className="flex flex-col gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3 transition hover:border-cyan-400/25 sm:flex-row sm:items-center"
              >
                <img
                  src={game.coverImage || "/hero-bg.jpg"}
                  alt=""
                  className="h-20 w-full rounded-lg object-cover sm:h-14 sm:w-24"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="heading-game truncate text-sm text-white">{game.title}</p>
                    {game.featured && <Icon name="star" size={11} className="shrink-0 text-amber-300" />}
                  </div>
                  <p className="mt-1 truncate text-[0.7rem] text-slate-400">
                    {categoryLabel(game.category)} · v{game.version} ·{" "}
                    {game.platforms.join(", ") || "Web"} · {game.fileSize || "size n/a"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Link href={`/games/${game.slug}`} className="btn-icon h-8 w-8" title="View page">
                    <Icon name="eye" size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEdit(game)}
                    className="btn-icon h-8 w-8"
                    title="Edit game"
                  >
                    <Icon name="edit" size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(game)}
                    className="btn-icon h-8 w-8 hover:border-rose-400/60 hover:text-rose-300"
                    title="Delete game"
                  >
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Modal
        open={isNew || Boolean(editing)}
        onClose={closeModal}
        title={isNew ? "Add a new game" : `Edit ${editing?.title ?? "game"}`}
        subtitle="Fields marked with * are required. The slug is generated from the title."
        wide
      >
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="game-title" className="label">Title *</label>
              <input
                id="game-title"
                className="field"
                value={form.title}
                onChange={(event) => setField("title", event.target.value)}
                placeholder="Kandy Kings"
                required
              />
            </div>
            <div>
              <label htmlFor="game-slug" className="label">Slug</label>
              <input
                id="game-slug"
                className="field"
                value={form.slug}
                onChange={(event) => setField("slug", event.target.value)}
                placeholder="auto-generated"
              />
            </div>
            <div>
              <label htmlFor="game-category" className="label">Category</label>
              <select
                id="game-category"
                className="field cursor-pointer"
                value={form.category}
                onChange={(event) => setField("category", event.target.value)}
              >
                {CATEGORIES.map((category) => (
                  <option key={category.key} value={category.key}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="game-tagline" className="label">Tagline</label>
              <input
                id="game-tagline"
                className="field"
                value={form.tagline}
                onChange={(event) => setField("tagline", event.target.value)}
                placeholder="Rule the ancient city"
              />
            </div>
          </div>

          <div>
            <label htmlFor="game-description" className="label">Description</label>
            <textarea
              id="game-description"
              rows={4}
              className="field resize-none"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              placeholder="What makes this game special?"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="game-cover" className="label">Cover image URL</label>
              <div className="flex gap-2">
                <input
                  id="game-cover"
                  className="field"
                  value={form.coverImage}
                  onChange={(event) => setField("coverImage", event.target.value)}
                  placeholder="/covers/my-game.jpg"
                />
                <label
                  className={cn("btn btn-ghost shrink-0 px-3 py-2 text-[0.62rem]", uploading && "opacity-60")}
                >
                  <Icon name="upload" size={13} />
                  {uploading ? "Uploading" : "Upload"}
                  <input type="file" accept="image/*" className="hidden" onChange={uploadCover} disabled={uploading} />
                </label>
              </div>
              {form.coverImage && (
                <img
                  src={form.coverImage}
                  alt="Cover preview"
                  className="mt-2 aspect-[16/9] w-40 rounded-lg border border-white/10 object-cover"
                />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="game-version" className="label">Version</label>
                <input
                  id="game-version"
                  className="field"
                  value={form.version}
                  onChange={(event) => setField("version", event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="game-size" className="label">File size</label>
                <input
                  id="game-size"
                  className="field"
                  value={form.fileSize}
                  onChange={(event) => setField("fileSize", event.target.value)}
                  placeholder="24 MB"
                />
              </div>
              <div>
                <label htmlFor="game-rating" className="label">Rating</label>
                <select
                  id="game-rating"
                  className="field cursor-pointer"
                  value={form.rating}
                  onChange={(event) => setField("rating", Number(event.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value} / 5
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="game-accent" className="label">Card glow</label>
                <select
                  id="game-accent"
                  className="field cursor-pointer"
                  value={form.accent}
                  onChange={(event) => setField("accent", event.target.value)}
                >
                  <option value="cyan">Cyan</option>
                  <option value="blue">Electric blue</option>
                  <option value="purple">Purple</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="game-download" className="label">Download URL</label>
              <input
                id="game-download"
                className="field"
                value={form.downloadUrl}
                onChange={(event) => setField("downloadUrl", event.target.value)}
                placeholder="https://… or /api/downloads/slug"
              />
            </div>
            <div>
              <label htmlFor="game-play" className="label">Play / embed URL</label>
              <input
                id="game-play"
                className="field"
                value={form.playUrl}
                onChange={(event) => setField("playUrl", event.target.value)}
                placeholder="https://embed.example.com/game"
              />
            </div>
          </div>

          <div>
            <span className="label">Platforms</span>
            <div className="flex flex-wrap gap-2">
              {PLATFORM_OPTIONS.map((platform) => {
                const active = form.platforms.includes(platform);
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => togglePlatform(platform)}
                    className={cn("chip", active && "chip-active")}
                  >
                    {active && <Icon name="check" size={12} />}
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setField("featured", event.target.checked)}
              className="h-4 w-4 accent-cyan-400"
            />
            <span className="ui-font text-[0.65rem] tracking-[0.16em] text-slate-300">
              FEATURED ON THE HOMEPAGE
            </span>
          </label>

          {error && (
            <p className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-300">
              <Icon name="alert" size={14} />
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-white/10 pt-4">
            <button type="button" onClick={closeModal} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? "Saving…" : isNew ? "Publish game" : "Save changes"}
              <Icon name="check" size={14} />
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
