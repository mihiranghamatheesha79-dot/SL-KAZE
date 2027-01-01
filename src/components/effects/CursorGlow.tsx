"use client";

import { useEffect, useRef } from "react";

/** Mouse-following lighting effect rendered on a fixed overlay. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.28;
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (!node) return;
      node.style.setProperty("--mx", `${x}px`);
      node.style.setProperty("--my", `${y}px`);
      node.style.setProperty("--nx", `${x + 180}px`);
      node.style.setProperty("--ny", `${y + 140}px`);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] hidden md:block"
      style={{
        backgroundImage:
          "radial-gradient(460px circle at var(--mx, 50%) var(--my, 30%), rgba(34,211,238,0.10), transparent 68%), radial-gradient(520px circle at var(--nx, 60%) var(--ny, 40%), rgba(168,85,247,0.10), transparent 70%)",
        transition: "background 120ms linear",
      }}
    />
  );
}
