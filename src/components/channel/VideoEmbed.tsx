"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** Click-to-load YouTube player — keeps the page fast until the viewer asks to play. */
export function VideoEmbed({
  videoId,
  title,
  className,
}: {
  videoId: string;
  title: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-xl border border-white/12 bg-black",
        className,
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block h-full w-full overflow-hidden text-left"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#04060e] via-transparent to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-red-600/90 text-white shadow-[0_0_50px_-8px_rgba(239,68,68,0.9)] transition duration-300 group-hover:scale-110">
              <Icon name="play" size={24} />
            </span>
          </span>
          <span className="ui-font absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-[0.6rem] tracking-[0.22em] text-slate-200">
            <span className="line-clamp-1 max-w-[80%]">{title}</span>
            <span className="flex shrink-0 items-center gap-1 text-red-400">
              <Icon name="youtube" size={14} /> PLAY
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
