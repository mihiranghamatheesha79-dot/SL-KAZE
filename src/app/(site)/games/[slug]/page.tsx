import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GameCard } from "@/components/games/GameCard";
import { NeonKiteGame } from "@/components/games/NeonKiteGame";
import { PlayLauncher } from "@/components/games/PlayLauncher";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getGameBySlug, listGames, relatedGames } from "@/lib/games";
import { toGameDTO } from "@/lib/serializers";
import { accentMap, categoryLabel, CATEGORIES } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) return { title: "Game not found" };
  return {
    title: game.title,
    description: game.tagline || game.description.slice(0, 160),
    openGraph: { images: game.coverImage ? [game.coverImage] : ["/hero-bg.jpg"] },
  };
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const row = await getGameBySlug(slug);
  if (!row) notFound();

  const game = toGameDTO(row);
  const accent = accentMap(game.accent);
  const isBrowserGame = game.category === "browser";
  const category = CATEGORIES.find((item) => item.key === game.category);
  const downloadHref = game.downloadUrl || (isBrowserGame ? "" : `/api/downloads/${game.slug}`);
  const related = (await relatedGames(row)).map(toGameDTO);
  const total = (await listGames({ limit: 60 })).length;

  return (
    <main className="relative">
      {/* detail hero */}
      <section className="relative isolate overflow-hidden border-b border-white/8">
        <img
          src={game.coverImage || "/hero-bg.jpg"}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 blur-[2px]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04060e]/85 via-[#04060e]/90 to-[#04060e]" />
        <div className="grid-floor absolute inset-0 -z-10 opacity-30" />

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-[0.68rem] tracking-[0.18em] text-slate-500">
            <Link href="/" className="transition hover:text-cyan-300">
              HOME
            </Link>
            <span>/</span>
            <Link href="/games" className="transition hover:text-cyan-300">
              GAMES
            </Link>
            <span>/</span>
            <span className="text-cyan-300/80">{game.title.toUpperCase()}</span>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="ui-font rounded-full px-3 py-1 text-[0.58rem] tracking-[0.2em] text-white"
                  style={{ background: `${accent.glow}26`, border: `1px solid ${accent.glow}66` }}
                >
                  {categoryLabel(game.category)}
                </span>
                {game.featured && (
                  <span className="ui-font flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[0.58rem] tracking-[0.2em] text-amber-300">
                    <Icon name="star" size={10} />
                    FEATURED
                  </span>
                )}
                <span className="ui-font rounded-full border border-white/10 px-3 py-1 text-[0.58rem] tracking-[0.2em] text-slate-400">
                  v{game.version}
                </span>
              </div>

              <h1 className="heading-game mt-5 text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
                {game.title}
              </h1>
              <p className="mt-3 text-base text-cyan-200/90 sm:text-lg">{game.tagline}</p>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex items-center gap-0.5 text-amber-300">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Icon
                      key={index}
                      name="star"
                      size={15}
                      className={index < game.rating ? "text-amber-300" : "text-slate-700"}
                    />
                  ))}
                </div>
                <span className="ui-font text-[0.62rem] tracking-[0.2em] text-slate-500">
                  {game.rating}.0 / 5 · {total} GAMES IN HUB
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <PlayLauncher game={game} />
                {downloadHref && (
                  <a
                    href={downloadHref}
                    target={downloadHref.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <Icon name="download" size={15} />
                    Download
                    {game.fileSize ? ` · ${game.fileSize}` : ""}
                  </a>
                )}
                <a
                  href="https://www.youtube.com/@slkaze"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <Icon name="youtube" size={15} />
                  Gameplay on YouTube
                </a>
              </div>
            </div>

            <div className="glass-strong overflow-hidden rounded-2xl p-3">
              <img
                src={game.coverImage || "/hero-bg.jpg"}
                alt={`${game.title} cover art`}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <div className="grid grid-cols-3 gap-2 px-1 pb-1 pt-3">
                {[
                  { label: "PLATFORMS", value: game.platforms.slice(0, 2).join(", ") || "Web" },
                  { label: "SIZE", value: game.fileSize || "—" },
                  { label: "UPDATED", value: formatDate(row.updatedAt) || "—" },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg border border-white/8 bg-white/[0.03] px-2 py-2">
                    <p className="ui-font text-[0.5rem] tracking-[0.16em] text-slate-500">{item.label}</p>
                    <p className="mt-1 truncate text-[0.7rem] text-slate-200" title={item.value}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div data-reveal>
            <SectionHeading eyebrow="ABOUT THIS GAME" title="The mission brief" />
            <p className="-mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
              {game.description}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: category?.icon ?? "gamepad", label: "CATEGORY", value: categoryLabel(game.category) },
                { icon: "layers", label: "PLATFORMS", value: game.platforms.join(", ") || "Web" },
                { icon: "clock", label: "VERSION", value: `v${game.version}` },
              ].map((item) => (
                <div key={item.label} className="rounded-xl glass p-4">
                  <Icon name={item.icon} size={18} className="text-cyan-300" />
                  <p className="ui-font mt-3 text-[0.55rem] tracking-[0.2em] text-slate-500">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <aside data-reveal className="glass h-fit rounded-2xl p-5">
            <p className="eyebrow">RELEASE INFO</p>
            <dl className="mt-4 space-y-3">
              {[
                ["Title", game.title],
                ["Category", categoryLabel(game.category)],
                ["Platforms", game.platforms.join(", ") || "Web"],
                ["Build size", game.fileSize || "—"],
                ["Version", `v${game.version}`],
                ["Rating", `${game.rating} / 5`],
                ["Added", formatDate(row.createdAt)],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 border-b border-white/8 pb-2.5 last:border-0">
                  <dt className="ui-font text-[0.6rem] tracking-[0.16em] text-slate-500">{label.toUpperCase()}</dt>
                  <dd className="text-right text-xs text-slate-200">{value || "—"}</dd>
                </div>
              ))}
            </dl>
            {downloadHref && (
              <a href={downloadHref} className="btn btn-primary mt-5 w-full">
                <Icon name="download" size={15} />
                Download build
              </a>
            )}
            <p className="ui-font mt-3 text-center text-[0.55rem] tracking-[0.2em] text-slate-500">
              VERIFIED BY SL KAZE
            </p>
          </aside>
        </div>

        {/* play / demo */}
        <section id="play" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="PLAY & DOWNLOAD"
            title={
              <>
                Get in the <span className="gradient-text">game</span>
              </>
            }
            description={
              isBrowserGame
                ? "This title runs right in your browser. Use the live demo below or open the full player."
                : "Download the build for your platform and launch it locally. Need a hand? Message the SL KAZE team."
            }
          />
          <div data-reveal>
            {isBrowserGame ? (
              <NeonKiteGame />
            ) : (
              <div className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8">
                <img
                  src={game.coverImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#05080f]/95 via-[#05080f]/85 to-transparent" />
                <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="heading-game text-xl text-white">Ready to launch {game.title}?</h3>
                    <p className="mt-2 max-w-md text-sm text-slate-300">
                      Build v{game.version} · {game.fileSize || "size on request"} ·{" "}
                      {game.platforms.join(", ") || "Web"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {downloadHref && (
                      <a href={downloadHref} className="btn btn-primary">
                        <Icon name="download" size={15} />
                        Download
                      </a>
                    )}
                    <PlayLauncher game={game} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <SectionHeading
              eyebrow="KEEP PLAYING"
              title={
                <>
                  You may also <span className="neon-text-violet">like</span>
                </>
              }
              action={
                <Link href="/games" className="btn btn-ghost px-4 py-2.5 text-[0.68rem]">
                  All games
                  <Icon name="arrow-right" size={14} />
                </Link>
              }
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <GameCard key={item.id} game={item} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
