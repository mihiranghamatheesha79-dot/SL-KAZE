import Link from "next/link";
import { GamesExplorer } from "@/components/games/GamesExplorer";
import { GameCard } from "@/components/games/GameCard";
import { NeonKiteGame } from "@/components/games/NeonKiteGame";
import { TiltCard } from "@/components/games/TiltCard";
import { VideoEmbed } from "@/components/channel/VideoEmbed";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { listChannelVideos, listGames } from "@/lib/games";
import { toGameDTO, toVideoDTO } from "@/lib/serializers";
import { CATEGORIES, SOCIALS, YOUTUBE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [gameRows, videoRows] = await Promise.all([listGames({ limit: 60 }), listChannelVideos()]);
  const games = gameRows.map(toGameDTO);
  const videos = videoRows.map(toVideoDTO);
  const featured = games.filter((game) => game.featured).slice(0, 3);
  const spotlight = games.find((game) => game.slug === "neon-kite") ?? games[0];
  const featuredGame = games.find((game) => game.slug === "kandy-kings") ?? games[0];
  const video = videos[0];

  const countByCategory = (key: string) => games.filter((game) => game.category === key).length;

  return (
    <main className="relative">
      {/* ============================= HERO ============================= */}
      <section className="relative isolate overflow-hidden">
        <img
          src="/hero-bg.jpg"
          alt="Neon city of SL KAZE Gaming Hub"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04060e]/80 via-[#04060e]/70 to-[#04060e]" />
        <div className="grid-floor absolute inset-0 -z-10 opacity-50" />
        <div className="noise-overlay absolute inset-0 -z-10" />
        <div className="absolute -left-24 top-32 -z-10 h-72 w-72 animate-pulse-glow rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="absolute -right-20 top-10 -z-10 h-80 w-80 animate-pulse-glow rounded-full bg-cyan-500/20 blur-[110px]" />

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="glass-chip ui-font inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6rem] tracking-[0.26em] text-cyan-200 sm:text-[0.65rem]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]" />
                SRI LANKA&apos;S PREMIUM GAMING HUB
              </span>

              <h1 className="heading-display mt-6 text-[clamp(2.5rem,7.4vw,5.4rem)] font-black leading-[0.92]">
                <span className="gradient-text block">SL KAZE</span>
                <span className="neon-text mt-1 block">GAMING HUB</span>
              </h1>

              <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-slate-300 sm:text-lg">
                Discover, download and play the best PC, mobile, browser, 3D and 2D games — curated
                for Sri Lankan gamers by the SL KAZE crew.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/games" className="btn btn-primary">
                  Explore games
                  <Icon name="arrow-right" size={15} />
                </Link>
                <Link href="/channel" className="btn btn-ghost">
                  <Icon name="youtube" size={16} />
                  Watch SL KAZE
                </Link>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-5">
                {[
                  { value: `${games.length}+`, label: "GAMES CURATED" },
                  { value: String(CATEGORIES.length), label: "CATEGORIES" },
                  { value: "100%", label: "FREE TO EXPLORE" },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-xl px-3 py-3">
                    <dt className="font-orbitron text-lg font-black text-white sm:text-2xl">
                      {stat.value}
                    </dt>
                    <dd className="ui-font mt-1 text-[0.55rem] tracking-[0.16em] text-slate-400 sm:text-[0.6rem]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {featuredGame && (
              <div className="relative">
                <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-transparent to-violet-600/25 blur-2xl" />
                <TiltCard max={6}>
                  <div className="glass-strong relative overflow-hidden rounded-2xl p-3">
                    <Link href={`/games/${featuredGame.slug}`} className="relative block overflow-hidden rounded-xl">
                      <img
                        src={featuredGame.coverImage}
                        alt={`${featuredGame.title} key art`}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04060e] via-transparent to-transparent" />
                      <div className="ui-font absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.55rem] tracking-[0.2em] text-cyan-200 backdrop-blur">
                        FEATURED RELEASE
                      </div>
                    </Link>
                    <div className="px-2 pb-1 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="heading-game text-xl text-white">{featuredGame.title}</h2>
                          <p className="mt-1 text-xs text-slate-400">{featuredGame.tagline}</p>
                        </div>
                        <span className="flex items-center gap-1 text-amber-300">
                          <Icon name="star" size={13} />
                          <span className="ui-font text-xs text-white">{featuredGame.rating}</span>
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <Link href={`/games/${featuredGame.slug}`} className="btn btn-primary flex-1 py-2.5 text-[0.68rem]">
                          <Icon name="play" size={12} />
                          Play now
                        </Link>
                        <span className="btn-icon h-10 w-10" aria-hidden="true">
                          <Icon name={CATEGORIES.find((c) => c.key === featuredGame.category)?.icon ?? "gamepad"} size={17} />
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            )}
          </div>
        </div>

        {/* marquee */}
        <div className="marquee-mask relative border-y border-cyan-400/12 bg-[#05080f]/60 py-3">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {["PC GAMES", "MOBILE GAMES", "BROWSER GAMES", "3D GAMES", "2D GAMES", "STAY KAZE"].map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="ui-font flex items-center gap-6 px-6 text-[0.68rem] tracking-[0.34em] text-slate-400"
                  >
                    {item}
                    <span className="text-cyan-400/70">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== CATEGORIES ========================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="BROWSE BY CATEGORY"
          title={
            <>
              Pick your <span className="gradient-text">arena</span>
            </>
          }
          description="Five curated categories, one hub. Jump straight into the kind of games you love playing."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.key}
              href={`/games?category=${category.key}`}
              data-reveal
              className="card-glow group relative overflow-hidden rounded-2xl glass p-5 transition-transform duration-400 hover:-translate-y-1"
              style={{ "--accent-glow": index % 2 === 0 ? "#22d3ee" : "#a855f7" } as React.CSSProperties}
            >
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/20 to-violet-500/15 text-cyan-200 transition group-hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.8)]">
                  <Icon name={category.icon} size={21} />
                </span>
                <span className="ui-font rounded-full border border-white/10 px-2 py-0.5 text-[0.55rem] tracking-[0.16em] text-slate-400">
                  {countByCategory(category.key)}
                </span>
              </div>
              <h3 className="heading-game mt-4 text-base text-white transition group-hover:text-cyan-200">
                {category.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{category.description}</p>
              <span className="ui-font mt-4 flex items-center gap-1.5 text-[0.6rem] tracking-[0.2em] text-cyan-300/80">
                EXPLORE
                <Icon name="arrow-right" size={12} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================= FEATURED GAMES ========================= */}
      <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="TRENDING NOW"
          title={
            <>
              Featured <span className="neon-text-violet">releases</span>
            </>
          }
          description="Hand-picked titles from the SL KAZE team — verified, tested and ready to play."
          action={
            <Link href="/games" className="btn btn-ghost px-4 py-2.5 text-[0.68rem]">
              View all
              <Icon name="arrow-right" size={14} />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      </section>

      {/* ======================= BROWSE / SEARCH ======================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="THE FULL CATALOG"
          title={
            <>
              Browse the <span className="gradient-text">gaming hub</span>
            </>
          }
          description="Search by name, filter by category and find your next obsession. Every game is backed by the live catalog."
        />
        <div data-reveal>
          <GamesExplorer initialGames={games} />
        </div>
      </section>

      {/* ========================== ARCADE ========================== */}
      <section className="relative overflow-hidden border-y border-cyan-400/10 bg-gradient-to-b from-[#060b18]/80 to-[#04060e] py-20">
        <div className="grid-floor absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal>
              <p className="audiowide-text text-[0.7rem] uppercase tracking-[0.34em]">SL KAZE ARCADE</p>
              <h2 className="heading-display mt-3 text-3xl font-black text-white sm:text-4xl">
                Play free in your <span className="gradient-text">browser</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                No installs, no waiting. Our in-browser demo is running right here — steer the glowing
                dragon-kite, collect energy orbs and dodge the storm shards.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Instant play on any modern device",
                  "Mouse, touch and keyboard controls",
                  "Best score saved on your device",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
                      <Icon name="check" size={12} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {spotlight && (
                <Link href={`/games/${spotlight.slug}#play`} className="btn btn-violet mt-7">
                  <Icon name="gamepad" size={16} />
                  Open {spotlight.title}
                </Link>
              )}
            </div>
            <div data-reveal>
              <NeonKiteGame />
            </div>
          </div>
        </div>
      </section>

      {/* ========================== CHANNEL ========================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <div className="relative">
            <img
              src="/channel-banner.jpg"
              alt="SL KAZE channel banner"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#04060e]/90 via-[#05080f]/70 to-[#0a0618]/90" />
            <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div data-reveal>
                <p className="eyebrow">SL KAZE ON YOUTUBE</p>
                <h2 className="heading-display mt-3 text-2xl font-black text-white sm:text-3xl">
                  Gameplay from <span className="neon-text">Sri Lanka</span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                  Sinhala commentary, PC and mobile gameplay, guides and chaos — straight from the
                  SL KAZE channel. Subscribe and hit the bell so you never miss a drop.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={YOUTUBE.subscribeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <Icon name="youtube" size={16} />
                    Subscribe on YouTube
                  </a>
                  <a
                    href={SOCIALS.find((s) => s.key === "discord")?.href ?? "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <Icon name="discord" size={16} />
                    Join Discord
                  </a>
                </div>
                <p className="ui-font mt-5 text-[0.6rem] tracking-[0.24em] text-slate-500">
                  {YOUTUBE.handle} · {videos.length} VIDEO{videos.length === 1 ? "" : "S"} ON THIS HUB
                </p>
              </div>
              <div data-reveal>
                {video ? (
                  <VideoEmbed videoId={video.videoId} title={video.title} className="shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]" />
                ) : (
                  <Link
                    href="/channel"
                    className="grid aspect-video place-items-center rounded-xl border border-white/10 bg-white/5 text-sm text-slate-300"
                  >
                    Visit the SL KAZE channel
                    <Icon name="arrow-up-right" size={18} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================== FEATURES ========================== */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHY SL KAZE"
          title={
            <>
              Built like a <span className="gradient-text">premium platform</span>
            </>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "shield" as const,
              title: "Verified releases",
              text: "Every title in the hub is checked by the owner before it goes live.",
            },
            {
              icon: "zap" as const,
              title: "Instant browser play",
              text: "No installs for browser titles — the arcade demo runs on this page.",
            },
            {
              icon: "users" as const,
              title: "Sri Lankan first",
              text: "Sinhala commentary, local gaming culture and community support.",
            },
            {
              icon: "mobile" as const,
              title: "Every screen ready",
              text: "A responsive hub that feels premium on phones, tablets and desktops.",
            },
          ].map((feature, index) => (
            <div
              key={feature.title}
              data-reveal
              className="rounded-2xl glass p-5 transition duration-400 hover:-translate-y-1 hover:border-cyan-400/35"
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-cyan-400/15 text-violet-200">
                <Icon name={feature.icon} size={19} />
              </span>
              <h3 className="heading-game mt-4 text-base text-white">{feature.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================== CTA =========================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl border border-cyan-400/25 p-8 text-center sm:p-12"
          style={{
            background:
              "radial-gradient(700px 320px at 50% 0%, rgba(56,189,248,0.22), transparent 70%), linear-gradient(150deg, rgba(20,36,68,0.9), rgba(12,8,28,0.92))",
          }}
        >
          <div className="grid-floor absolute inset-0 opacity-30" />
          <div className="relative">
            <p className="eyebrow">JOIN THE SQUAD</p>
            <h2 className="heading-display mt-3 text-2xl font-black text-white sm:text-4xl">
              Ready to <span className="neon-text">level up</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Get the latest releases, Sinhala gameplay and community drops from SL KAZE Gaming Hub.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/games" className="btn btn-primary">
                Browse games
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                <Icon name="mail" size={15} />
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
