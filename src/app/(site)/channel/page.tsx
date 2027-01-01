import type { Metadata } from "next";
import { VideoEmbed } from "@/components/channel/VideoEmbed";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { listChannelVideos } from "@/lib/games";
import { toVideoDTO } from "@/lib/serializers";
import { SOCIALS, YOUTUBE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SL KAZE on YouTube",
  description:
    "Watch Sinhala gameplay, PC and mobile guides, and community drops from the SL KAZE YouTube channel.",
};

export default async function ChannelPage() {
  const videos = (await listChannelVideos()).map(toVideoDTO);
  const featured = videos[0];
  const rest = videos.slice(1);

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img
          src="/channel-banner.jpg"
          alt="SL KAZE channel banner"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04060e]/85 via-[#04060e]/80 to-[#04060e]" />
        <div className="grid-floor absolute inset-0 -z-10 opacity-30" />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Logo size={64} compact />
            <div>
              <p className="eyebrow">THE SL KAZE CHANNEL</p>
              <h1 className="heading-display mt-2 text-3xl font-black text-white sm:text-5xl">
                Gameplay from <span className="gradient-text">Sri Lanka</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Sinhala commentary, PC & mobile gameplay, guides and community chaos. Subscribe for
                every new drop from {YOUTUBE.handle}.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={YOUTUBE.subscribeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Icon name="youtube" size={16} />
              Subscribe on YouTube
            </a>
            {SOCIALS.filter((social) => social.key !== "email").map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="btn-icon h-11 w-11 rounded-xl"
                aria-label={social.label}
                title={social.label}
              >
                <Icon name={social.icon} size={18} />
              </a>
            ))}
            <span className="ui-font ml-1 text-[0.6rem] tracking-[0.22em] text-slate-500">
              {videos.length} VIDEO{videos.length === 1 ? "" : "S"} EMBEDDED ON THIS HUB
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div data-reveal>
            {featured ? (
              <>
                <VideoEmbed
                  videoId={featured.videoId}
                  title={featured.title}
                  className="shadow-[0_40px_100px_-50px_rgba(34,211,238,0.6)]"
                />
                <h2 className="heading-game mt-4 text-lg text-white sm:text-xl">{featured.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{featured.description}</p>
              </>
            ) : (
              <div className="grid aspect-video place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                <a href={YOUTUBE.channelUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <Icon name="youtube" size={16} />
                  Watch on YouTube
                </a>
              </div>
            )}
          </div>

          <aside data-reveal className="h-fit rounded-2xl glass p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-600/15 text-red-400">
                <Icon name="youtube" size={22} />
              </span>
              <div>
                <p className="heading-game text-sm text-white">{YOUTUBE.name}</p>
                <p className="ui-font text-[0.6rem] tracking-[0.18em] text-slate-500">{YOUTUBE.handle}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              New gameplay every week — Sinhala commentary, mobile horror, PC adventures and more
              from Sri Lanka.
            </p>
            <a href={YOUTUBE.channelUrl} target="_blank" rel="noreferrer" className="btn btn-primary mt-5 w-full py-2.5 text-[0.68rem]">
              Visit channel
              <Icon name="external" size={13} />
            </a>
            <div className="mt-5 border-t border-white/8 pt-4">
              <p className="ui-font text-[0.58rem] tracking-[0.2em] text-slate-500">FOLLOW THE HUB</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {SOCIALS.filter((social) => social.key !== "email").map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] py-2.5 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon} size={17} />
                    <span className="ui-font text-[0.48rem] tracking-[0.12em]">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="LATEST UPLOADS"
            title={
              <>
                More from the <span className="gradient-text">channel</span>
              </>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((video) => (
              <article key={video.id} className="card-glow overflow-hidden rounded-2xl glass">
                <VideoEmbed videoId={video.videoId} title={video.title} />
                <div className="p-4">
                  <h3 className="heading-game line-clamp-2 text-sm text-white">{video.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {video.description}
                  </p>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ui-font mt-3 inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.18em] text-cyan-300"
                  >
                    WATCH ON YOUTUBE
                    <Icon name="external" size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
