"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "ghost" | "subtle";

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  download,
  target,
  rel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  download?: string | boolean;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.22,
      y: (e.clientY - rect.top - rect.height / 2) * 0.22,
    });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-body text-[13.5px] font-medium transition-all duration-200 cursor-pointer";

  const styles =
    variant === "primary"
      ? "bg-[var(--color-text)] text-[#06070a] font-semibold shadow-[0_0_24px_-6px_rgba(255,255,255,0.4)] hover:bg-white"
      : variant === "ghost"
        ? "panel text-[var(--color-text)] hover:border-[var(--color-indigo)]/50 hover:bg-white/[0.06]"
        : "border border-[var(--color-border)] bg-white/[0.03] text-[var(--color-text-muted)] hover:border-white/20 hover:text-[var(--color-text)]";

  const content = (
    <motion.span
      ref={ref}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 16, mass: 0.25 }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className="inline-block">
      {content}
    </button>
  );
}
