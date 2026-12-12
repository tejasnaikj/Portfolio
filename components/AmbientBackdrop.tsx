"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackdrop() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onPointerMove(e: PointerEvent) {
      const el = spotlightRef.current;
      if (!el) return;
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[var(--color-bg)]"
      aria-hidden
    >
      {/* Architectural grid + micro-dots */}
      <div className="line-grid absolute inset-0 opacity-75" />
      <div
        className="dot-grid absolute inset-0 opacity-45"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)",
        }}
      />

      {/* Nocturnal restrained ambient light */}
      <div
        className="ambient-drift absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 40% 45%, rgba(99, 102, 241, 0.18), rgba(34, 211, 238, 0.08) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-[-220px] right-[-140px] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.11), transparent 70%)",
        }}
      />

      {/* Pointer spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 hidden md:block"
        style={
          {
            "--mx": "50%",
            "--my": "30%",
            background:
              "radial-gradient(520px circle at var(--mx) var(--my), rgba(129, 140, 248, 0.07), transparent 65%)",
          } as React.CSSProperties
        }
      />

      {/* Film grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
