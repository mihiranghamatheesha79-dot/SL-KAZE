"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

/**
 * Cinematic first-visit loading screen with animated intro logo.
 * Plays once per browser session and is skipped for reduced motion.
 */
export function BootScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("slkaze-booted") === "1";
    } catch {
      seen = false;
    }
    if (seen || reduced) {
      setVisible(false);
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const leaveTimer = window.setTimeout(() => setLeaving(true), 1850);
    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem("slkaze-booted", "1");
      } catch {
        /* storage may be unavailable */
      }
    }, 2550);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`boot-screen fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#04060e] transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(700px 420px at 50% 42%, rgba(56,189,248,0.18), transparent 65%), radial-gradient(600px 380px at 50% 60%, rgba(168,85,247,0.16), transparent 70%)",
      }}
    >
      <div className="grid-floor absolute inset-0 opacity-40" />
      <div className="noise-overlay absolute inset-0" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative">
          <span className="absolute inset-0 -m-10 animate-spin-slow rounded-full border border-dashed border-cyan-400/25" />
          <span className="absolute inset-0 -m-16 animate-spin-slow rounded-full border border-violet-500/20" style={{ animationDirection: "reverse", animationDuration: "26s" }} />
          <span className="absolute inset-0 -m-24 animate-pulse-glow rounded-full bg-cyan-500/10 blur-3xl" />
          <div style={{ animation: "bootLogo 1s cubic-bezier(0.22,1,0.36,1) both" }}>
            <Logo size={78} compact />
          </div>
        </div>

        <h1 className="heading-display mt-10 text-2xl font-black tracking-[0.28em] text-white sm:text-4xl">
          SL KAZE
        </h1>
        <p className="ui-font mt-2 text-[0.65rem] tracking-[0.5em] text-cyan-300/80 sm:text-xs">
          GAMING HUB
        </p>

        <div className="mt-9 h-[3px] w-52 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500"
            style={{ animation: "bootBar 1.75s cubic-bezier(0.4,0,0.2,1) forwards" }}
          />
        </div>
        <p className="audiowide-text mt-4 text-[0.58rem] tracking-[0.42em]">INITIALISING ARENA</p>
      </div>
    </div>
  );
}
