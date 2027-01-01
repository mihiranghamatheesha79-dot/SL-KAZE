"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type Phase = "idle" | "playing" | "over";

type ObjectItem = {
  x: number;
  y: number;
  vy: number;
  kind: "orb" | "storm";
  r: number;
  spin: number;
  drift: number;
};

type GameState = {
  phase: Phase;
  score: number;
  lives: number;
  best: number;
  playerX: number;
  objects: ObjectItem[];
  spawnTimer: number;
  invuln: number;
  time: number;
};

const W = 800;
const H = 450;

export function NeonKiteGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>({
    phase: "idle",
    score: 0,
    lives: 3,
    best: 0,
    playerX: W / 2,
    objects: [],
    spawnTimer: 0,
    invuln: 0,
    time: 0,
  });
  const [ui, setUi] = useState({ phase: "idle" as Phase, score: 0, lives: 3, best: 0 });

  const syncUi = () => {
    const s = stateRef.current;
    setUi({ phase: s.phase, score: s.score, lives: s.lives, best: s.best });
  };

  const start = () => {
    const best = Number(window.localStorage.getItem("slkaze-neon-kite-best") || 0) || 0;
    stateRef.current = {
      phase: "playing",
      score: 0,
      lives: 3,
      best,
      playerX: W / 2,
      objects: [],
      spawnTimer: 0,
      invuln: 1,
      time: 0,
    };
    syncUi();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.6 + 0.2,
      vy: Math.random() * 0.25 + 0.05,
    }));

    const keys = new Set<string>();
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowLeft", "ArrowRight", "a", "d"].includes(event.key)) {
        keys.add(event.key.toLowerCase());
        if (stateRef.current.phase === "playing") event.preventDefault();
      }
      if (event.key === " " && stateRef.current.phase !== "playing") {
        start();
        event.preventDefault();
      }
    };
    const onKeyUp = (event: KeyboardEvent) => keys.delete(event.key.toLowerCase());
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let raf = 0;
    let last = performance.now();

    const drawPlayer = (x: number, invuln: boolean) => {
      ctx.save();
      ctx.translate(x, H - 52);
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 22;
      const gradient = ctx.createLinearGradient(-22, -22, 22, 18);
      gradient.addColorStop(0, "#67e8f9");
      gradient.addColorStop(0.55, "#3b82f6");
      gradient.addColorStop(1, "#a855f7");
      ctx.fillStyle = gradient;
      ctx.globalAlpha = invuln ? 0.45 : 1;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(22, 14);
      ctx.lineTo(0, 6);
      ctx.lineTo(-22, 14);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    const spawn = () => {
      const s = stateRef.current;
      const kind: "orb" | "storm" = Math.random() < 0.42 ? "storm" : "orb";
      s.objects.push({
        x: 40 + Math.random() * (W - 80),
        y: -20,
        vy: 110 + Math.random() * 60 + Math.min(s.score * 4, 160),
        kind,
        r: kind === "orb" ? 9 : 15,
        spin: Math.random() * Math.PI,
        drift: (Math.random() - 0.5) * 40,
      });
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = stateRef.current;
      s.time += dt;

      if (s.phase === "playing") {
        const speed = keys.has("arrowleft") || keys.has("a") ? -1 : keys.has("arrowright") || keys.has("d") ? 1 : 0;
        s.playerX = Math.min(W - 40, Math.max(40, s.playerX + speed * 420 * dt));
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          spawn();
          s.spawnTimer = Math.max(0.28, 0.75 - s.score * 0.015);
        }
        s.invuln = Math.max(0, s.invuln - dt);

        for (const item of s.objects) {
          item.y += item.vy * dt;
          item.x += item.drift * dt;
          item.spin += dt * 2;
        }

        s.objects = s.objects.filter((item) => item.y < H + 30);

        s.objects.forEach((item, index) => {
          const dx = item.x - s.playerX;
          const dy = item.y - (H - 52);
          if (Math.abs(dx) < 30 && Math.abs(dy) < 30) {
            s.objects.splice(index, 1);
            if (item.kind === "orb") {
              s.score += 1;
            } else if (s.invuln <= 0) {
              s.lives -= 1;
              s.invuln = 1.4;
            }
            if (s.lives <= 0) {
              s.phase = "over";
              s.best = Math.max(s.best, s.score);
              window.localStorage.setItem("slkaze-neon-kite-best", String(s.best));
              syncUi();
            }
            syncUi();
          }
        });
      }

      // Background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#050b1c");
      bg.addColorStop(0.55, "#0a1230");
      bg.addColorStop(1, "#120a26");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (const star of stars) {
        if (s.phase === "playing") {
          star.y += star.vy * (s.score > 20 ? 3 : 1.6);
          if (star.y > H) star.y = -2;
        }
        ctx.globalAlpha = star.a;
        ctx.fillStyle = "#bfe9ff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Horizon grid
      ctx.strokeStyle = "rgba(56,189,248,0.18)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i += 1) {
        const y = H - 80 + (i * i) * 1.6;
        if (y > H) continue;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      for (let i = -6; i <= 6; i += 1) {
        ctx.beginPath();
        ctx.moveTo(W / 2 + i * 26, H - 70);
        ctx.lineTo(W / 2 + i * 120, H);
        ctx.stroke();
      }

      // Objects
      for (const item of s.objects) {
        ctx.save();
        ctx.translate(item.x, item.y);
        if (item.kind === "orb") {
          ctx.shadowColor = "#22d3ee";
          ctx.shadowBlur = 18;
          ctx.fillStyle = "#67e8f9";
          ctx.beginPath();
          ctx.arc(0, 0, item.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "rgba(255,255,255,0.7)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else {
          ctx.rotate(item.spin);
          ctx.shadowColor = "#a855f7";
          ctx.shadowBlur = 20;
          ctx.fillStyle = "rgba(168,85,247,0.9)";
          ctx.beginPath();
          for (let i = 0; i < 6; i += 1) {
            const angle = (i / 6) * Math.PI * 2;
            const radius = i % 2 === 0 ? item.r : item.r * 0.55;
            const px = Math.cos(angle) * radius;
            const py = Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (s.phase !== "idle") {
        drawPlayer(s.playerX, s.invuln > 0);
      }

      raf = window.requestAnimationFrame(frame);
    };

    raf = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    const best = Number(window.localStorage.getItem("slkaze-neon-kite-best") || 0) || 0;
    stateRef.current.best = best;
    setUi((prev) => ({ ...prev, best }));
  }, []);

  const moveTo = (clientX: number, rect: DOMRect) => {
    const ratio = (clientX - rect.left) / rect.width;
    stateRef.current.playerX = Math.min(W - 40, Math.max(40, ratio * W));
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#050b1c] shadow-[0_30px_80px_-40px_rgba(34,211,238,0.6)]">
      <canvas
        ref={canvasRef}
        className="block aspect-video w-full cursor-crosshair touch-none"
        onPointerMove={(event) => {
          if (stateRef.current.phase !== "playing") return;
          const rect = event.currentTarget.getBoundingClientRect();
          moveTo(event.clientX, rect);
        }}
        onPointerDown={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          moveTo(event.clientX, rect);
          if (stateRef.current.phase === "idle" || stateRef.current.phase === "over") start();
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
        <div className="glass-chip ui-font flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.62rem] tracking-[0.18em] text-cyan-200">
          <Icon name="star" size={11} />
          SCORE {ui.score}
        </div>
        <div className="glass-chip ui-font flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.62rem] tracking-[0.18em] text-slate-200">
          LIVES {"♥".repeat(Math.max(ui.lives, 0)) || "—"}
        </div>
        <div className="glass-chip ui-font hidden items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.62rem] tracking-[0.18em] text-violet-200 sm:flex">
          BEST {ui.best}
        </div>
      </div>

      {ui.phase !== "playing" && (
        <div className="absolute inset-0 grid place-items-center bg-[#04060e]/72 px-6 text-center backdrop-blur-[3px]">
          <div>
            <p className="eyebrow mb-2">{ui.phase === "over" ? "GAME OVER" : "SL KAZE ARCADE DEMO"}</p>
            <h3 className="heading-display text-xl font-black text-white sm:text-3xl">
              {ui.phase === "over" ? `Score ${ui.score}` : "Neon Kite"}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-300 sm:text-sm">
              {ui.phase === "over"
                ? `You collected ${ui.score} energy orbs. Best run: ${ui.best}.`
                : "Collect glowing orbs, dodge the storm shards. Move with your mouse, touch or arrow keys."}
            </p>
            <button type="button" onClick={start} className="btn btn-primary mt-5">
              <Icon name={ui.phase === "over" ? "refresh" : "play"} size={14} />
              {ui.phase === "over" ? "Play again" : "Start demo"}
            </button>
            <p className="ui-font mt-3 text-[0.55rem] tracking-[0.28em] text-slate-500">
              PRESS SPACE TO START
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
