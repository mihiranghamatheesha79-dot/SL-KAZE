"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS, SOCIALS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "transition-all duration-500",
            scrolled
              ? "border-b border-cyan-400/15 bg-[#05080f]/85 backdrop-blur-xl"
              : "border-b border-transparent bg-gradient-to-b from-[#04060e]/90 to-transparent",
          )}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6 lg:px-8">
            <Link href="/" className="group shrink-0" aria-label="SL KAZE Gaming Hub home">
              <Logo className="transition-transform duration-300 group-hover:scale-[1.03]" />
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  data-active={isActive(link.href)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/games" className="btn-icon hidden sm:inline-flex" aria-label="Search games">
                <Icon name="search" size={17} />
              </Link>
              <Link href="/games" className="btn btn-primary hidden md:inline-flex">
                Play now
                <Icon name="play" size={13} />
              </Link>
              <button
                type="button"
                className="btn-icon lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
              >
                <Icon name={open ? "close" : "menu"} size={20} />
              </button>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "fixed inset-x-0 top-16 z-40 overflow-hidden border-b border-cyan-400/15 bg-[#05080f]/97 backdrop-blur-2xl transition-all duration-400 lg:hidden sm:top-[74px]",
            open ? "max-h-[calc(100vh-4rem)] opacity-100" : "pointer-events-none max-h-0 opacity-0",
          )}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 font-rajdhani text-base font-bold tracking-[0.14em] uppercase transition",
                  isActive(link.href)
                    ? "bg-cyan-400/12 text-cyan-200"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                {link.label}
                <Icon name="arrow-right" size={16} />
              </Link>
            ))}
            <Link href="/games" className="btn btn-primary mt-3 w-full">
              Browse all games
              <Icon name="play" size={13} />
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              {SOCIALS.filter((social) => social.key !== "email").map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-icon"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
