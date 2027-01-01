import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
  size = 40,
}: {
  className?: string;
  compact?: boolean;
  size?: number;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="0.55" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
            <filter id="logoGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M32 4 56 18v28L32 60 8 46V18z"
            fill="rgba(8,16,34,0.85)"
            stroke="url(#logoGrad)"
            strokeWidth="2.6"
            filter="url(#logoGlow)"
          />
          <path
            d="M23 18v28M23 32l15-14M23 32l16 14"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#logoGlow)"
          />
        </svg>
        <span className="absolute inset-0 -z-10 rounded-full bg-cyan-500/25 blur-2xl" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-orbitron text-[0.95rem] font-black tracking-[0.16em] text-white sm:text-base">
            SL <span className="gradient-text">KAZE</span>
          </span>
          <span className="ui-font mt-1 text-[0.55rem] tracking-[0.42em] text-cyan-300/80">
            GAMING HUB
          </span>
        </span>
      )}
    </span>
  );
}
