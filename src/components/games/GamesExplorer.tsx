"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GameCard } from "@/components/games/GameCard";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIES } from "@/lib/site";
import type { GameDTO } from "@/lib/serializers";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "newest" | "rating" | "az";

export function GamesExplorer({
  initialGames,
  initialCategory = "all",
  initialQuery = "",
  showCategories = true,
}: {
  initialGames: GameDTO[];
  initialCategory?: string;
  initialQuery?: string;
  showCategories?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState<SortKey>("featured");
  const [results, setResults] = useState<GameDTO[]>(initialGames);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const catalogRef = useRef<GameDTO[]>(initialGames);

  const localFiltered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return catalogRef.current.filter((game) => {
      const matchesCategory = category === "all" || game.category === category;
      const matchesQuery =
        !term ||
        game.title.toLowerCase().includes(term) ||
        game.tagline.toLowerCase().includes(term) ||
        game.description.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  // Keep the visible list in sync while the server confirms the filtered result.
  useEffect(() => {
    setResults(localFiltered);
  }, [localFiltered]);

  // Debounced server sync — proves the catalog is backed by the database.
  useEffect(() => {
    if (query.trim().length < 1 && category === "all") {
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({ limit: "60" });
        if (query.trim()) params.set("q", query.trim());
        if (category !== "all") params.set("category", category);
        const response = await fetch(`/api/games?${params.toString()}`, { cache: "no-store" });
        const data = (await response.json()) as { games?: GameDTO[]; error?: string };
        if (!response.ok || !data.games) throw new Error(data.error || "Search failed");
        setResults(data.games);
        setError(null);
      } catch {
        setError("Live search is unavailable. Showing local results.");
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => window.clearTimeout(timer);
  }, [query, category]);

  const sorted = useMemo(() => {
    const list = [...results];
    switch (sort) {
      case "newest":
        return list.sort((a, b) => Number(b.id) - Number(a.id));
      case "rating":
        return list.sort((a, b) => b.rating - a.rating || b.id - a.id);
      case "az":
        return list.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.id - a.id);
    }
  }, [results, sort]);

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div>
      <div className="glass rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search games</span>
            <Icon
              name="search"
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-300/70"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search games by name, genre or tagline…"
              className="field pl-11 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                aria-label="Clear search"
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </label>

          <div className="flex items-center gap-2">
            <span className="ui-font hidden text-[0.68rem] tracking-[0.2em] text-slate-500 sm:block">
              SORT
            </span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="field w-auto cursor-pointer py-2.5 text-sm"
              aria-label="Sort games"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="rating">Top rated</option>
              <option value="az">A → Z</option>
            </select>
          </div>
        </div>

        {showCategories && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={cn("chip", category === "all" && "chip-active")}
            >
              All games
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={cn("chip", category === item.key && "chip-active")}
              >
                <Icon name={item.icon} size={14} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="ui-font text-[0.7rem] tracking-[0.22em] text-slate-400">
          {sorted.length} {sorted.length === 1 ? "GAME" : "GAMES"} FOUND
          {query && <span className="text-cyan-300"> · &ldquo;{query}&rdquo;</span>}
        </p>
        <div className="flex items-center gap-3">
          {loading && (
            <span className="ui-font flex items-center gap-2 text-[0.62rem] tracking-[0.2em] text-cyan-300/80">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-cyan-300" />
              SYNCING
            </span>
          )}
          {(query || category !== "all") && (
            <button type="button" onClick={reset} className="btn btn-ghost px-3 py-1.5 text-[0.62rem]">
              <Icon name="refresh" size={12} />
              RESET
            </button>
          )}
        </div>
      </div>

      {error && <p className="mt-3 text-xs text-amber-300/80">{error}</p>}

      {sorted.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sorted.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      ) : (
        <div data-reveal className="glass mt-6 rounded-2xl px-6 py-16 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
            <Icon name="search" size={26} />
          </div>
          <h3 className="heading-game mt-5 text-xl text-white">No games found</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
            Try a different name or category. The full SL KAZE catalog is one click away.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary mt-6">
            <Icon name="refresh" size={14} />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
