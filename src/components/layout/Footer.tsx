import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { CATEGORIES, NAV_LINKS, SITE, SOCIALS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-cyan-400/10 bg-[#04070f]/80">
      <div className="divider-glow absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target={social.key === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="btn-icon"
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="ui-font text-xs tracking-[0.3em] text-cyan-300/90">EXPLORE</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-cyan-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="ui-font text-xs tracking-[0.3em] text-cyan-300/90">CATEGORIES</h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category.key}>
                  <Link
                    href={`/games?category=${category.key}`}
                    className="text-sm text-slate-400 transition hover:text-cyan-200"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="ui-font text-xs tracking-[0.3em] text-cyan-300/90">CONNECT</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>{SITE.email}</li>
              <li>{SITE.location}</li>
              <li>
                <a
                  href="https://www.youtube.com/@slkaze"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-cyan-300 transition hover:text-cyan-200"
                >
                  SL KAZE on YouTube
                  <Icon name="external" size={13} />
                </a>
              </li>
              <li className="pt-2">
                <Link href="/admin" className="inline-flex items-center gap-1.5 text-slate-500 transition hover:text-cyan-200">
                  <Icon name="lock" size={13} />
                  Owner dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} SL KAZE GAMING HUB. All rights reserved.
          </p>
          <p className="ui-font flex items-center gap-2 text-[0.68rem] tracking-[0.24em] text-slate-500">
            BUILT IN SRI LANKA
            <span aria-hidden="true">🇱🇰</span>
            <span className="text-cyan-400/60">·</span>
            <span className="text-violet-300/70">STAY KAZE</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
