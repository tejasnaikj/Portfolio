"use client";

import { Home } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-24">
      <div className="panel-elevated specular-edge flex max-w-md flex-col items-center rounded-3xl p-10 text-center">
        <span className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-cyan)]">
          Error 404
        </span>
        <div className="mb-4 font-display text-7xl font-bold tracking-tight text-accent-gradient">
          404
        </div>
        <h1 className="mb-3 font-display text-xl font-semibold">
          Route not found
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-[var(--color-text-muted)]">
          The page you requested doesn&apos;t exist or was moved. Jump back to
          the main portfolio.
        </p>
        <MagneticButton href="/" variant="primary">
          <Home size={15} />
          Back to Portfolio
        </MagneticButton>
      </div>
    </div>
  );
}
