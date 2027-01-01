"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/games/TiltCard";
import { accentMap, categoryLabel } from "@/lib/site";
import type { GameDTO } from "@/lib/serializers";

export function GameCard({ game, index = 0 }: { game: GameDTO; index?: number }) {
  const accent = accentMap(game.accent);
  const isBrowserGame = game.category === "browser";
  const playHref = game.playUrl || (isBrowserGame ? `/games/${game.slug}#play` : `/games/${game.slug}`);
  const downloadHref = game.downloadUrl || (isBrowserGame ? "" : `/api/downloads/${game.slug}`);

  return (
    <TiltCard className="h-full">
      <article
        data-reveal
        className="card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl glass"
        style={
          {
            "--accent-glow": accent.glow,
            animationDelay: `${Math.min(index, 8) * 45}ms`,
          } as React.CSSProperties
        }
      >
        <Link href={`/games/${game.slug}`} className="relative block overflow-hidden" tabIndex={-1}>
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={game.coverImage || "/hero-bg.jpg"}
              alt={`${game.title} cover art`}
              loading={index > 3 ? "lazy" : "eager"}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080f] via-[#05080f]/25 to-transparent" />
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), ${accent.glow}33, transparent 70%)`,
              }}
            />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span
                className="ui-font rounded-full px-2.5 py-1 text-[0.6rem] tracking-[0.18em] text-white"
                style={{
                  background: "rgba(4,8,16,0.62)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {categoryLabel(game.category)}
              </span>
            </div>
            <div className="absolute right-3 top-3 flex items-center gap-1">
              {game.featured && (
                <span className="glass-chip ui-font flex items-center gap-1 rounded-full px-2 py-1 text-[0.58rem] tracking-[0.16em] text-amber-300">
                  <Icon name="star" size={10} />
                  FEATURED
                </span>
              )}
            </div>
            <div className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="ui-font text-[0.6rem] tracking-[0.2em] text-cyan-200">VIEW DETAILS</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan-400/90 text-[#021018]">
                <Icon name="arrow-up-right" size={15} />
              </span>
            </div>
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-4">
          <Link href={`/games/${game.slug}`} className="block">
            <h3 className="heading-game text-[1.05rem] leading-tight text-white transition-colors group-hover:text-cyan-200">
              {game.title}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-[0.8rem] leading-relaxed text-slate-400">
            {game.tagline || game.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {game.platforms.slice(0, 3).map((platform) => (
              <span
                key={platform}
                className="ui-font rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[0.58rem] tracking-[0.12em] text-slate-400"
              >
                {platform}
              </span>
            ))}
            <span className="ml-auto flex items-center gap-1 text-amber-300">
              <Icon name="star" size={11} />
              <span className="ui-font text-[0.65rem] tracking-wider text-slate-300">{game.rating}</span>
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/8 pt-3">
            <span className="ui-font text-[0.62rem] tracking-[0.16em] text-slate-500">
              v{game.version}
              {game.fileSize ? ` · ${game.fileSize}` : ""}
            </span>
            <div className="flex items-center gap-1.5">
              {downloadHref && (
                <a
                  href={downloadHref}
                  target={downloadHref.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="btn-icon h-8 w-8 rounded-lg"
                  title={`Download ${game.title}`}
                  aria-label={`Download ${game.title}`}
                >
                  <Icon name="download" size={14} />
                </a>
              )}
              <Link
                href={playHref}
                className="btn btn-ghost px-3 py-1.5 text-[0.62rem] tracking-[0.14em]"
              >
                <Icon name="play" size={10} />
                {isBrowserGame ? "PLAY" : game.playUrl ? "PLAY" : "VIEW"}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
