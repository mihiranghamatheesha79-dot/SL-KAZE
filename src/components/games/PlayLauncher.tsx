"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { NeonKiteGame } from "@/components/games/NeonKiteGame";
import type { GameDTO } from "@/lib/serializers";

/**
 * Launch surface for a game: iframe for hosted builds, the built-in SL KAZE
 * arcade demo for browser titles, or a friendly note when a download is needed.
 */
export function PlayLauncher({ game }: { game: GameDTO }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isBrowserGame = game.category === "browser";
  const canEmbed = Boolean(game.playUrl);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-primary">
        <Icon name="play" size={14} />
        Play now
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[90] grid place-items-center bg-[#02040a]/85 px-4 py-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Play ${game.title}`}
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-strong relative w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
              <div>
                <p className="eyebrow">NOW PLAYING</p>
                <h3 className="heading-game text-base text-white sm:text-lg">{game.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-icon h-9 w-9"
                aria-label="Close player"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="p-3 sm:p-5">
              {canEmbed ? (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                  <iframe
                    src={game.playUrl}
                    title={`${game.title} player`}
                    className="aspect-video w-full"
                    allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
                    allowFullScreen
                  />
                </div>
              ) : isBrowserGame ? (
                <NeonKiteGame />
              ) : (
                <div className="grid place-items-center rounded-xl border border-white/10 bg-[#060b18] px-6 py-16 text-center">
                  <Icon name="download" size={30} className="text-cyan-300" />
                  <h4 className="heading-game mt-4 text-lg text-white">Download to play</h4>
                  <p className="mt-2 max-w-sm text-sm text-slate-400">
                    {game.title} runs on your PC, console or phone. Grab the build below and launch
                    it locally.
                  </p>
                  {game.downloadUrl && (
                    <a href={game.downloadUrl} className="btn btn-primary mt-5">
                      <Icon name="download" size={14} />
                      Download build
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
