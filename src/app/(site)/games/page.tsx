import type { Metadata } from "next";
import Link from "next/link";
import { GamesExplorer } from "@/components/games/GamesExplorer";
import { Icon } from "@/components/ui/Icon";
import { listGames } from "@/lib/games";
import { toGameDTO } from "@/lib/serializers";
import { CATEGORIES } from "@/lib/site";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse Games",
  description:
    "Search and filter every game in the SL KAZE Gaming Hub — PC, mobile, browser, 3D and 2D titles for Sri Lankan gamers.",
};

export default async function GamesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : "all";
  const query = typeof params.q === "string" ? params.q : "";

  const rows = await listGames({ limit: 60 });
  const games = rows.map(toGameDTO);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div data-reveal className="relative overflow-hidden rounded-3xl border border-cyan-400/20 glass px-6 py-10 sm:px-10">
        <div className="grid-floor absolute inset-0 opacity-30" />
        <div className="relative">
          <p className="eyebrow">GAME CATALOG</p>
          <h1 className="heading-display mt-3 text-3xl font-black text-white sm:text-5xl">
            Find your next <span className="gradient-text">obsession</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {games.length} games curated by SL KAZE. Search by name, filter by category and jump
            straight into the play.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((item) => (
              <Link
                key={item.key}
                href={`/games?category=${item.key}`}
                className={cn("chip", category === item.key && "chip-active")}
              >
                <Icon name={item.icon} size={14} />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div data-reveal className="mt-10">
        <GamesExplorer
          initialGames={games}
          initialCategory={category}
          initialQuery={query}
        />
      </div>
    </main>
  );
}
