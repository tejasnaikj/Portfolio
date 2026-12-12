"use client";

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nearBottom =
      typeof window !== "undefined" &&
      latest + window.innerHeight >=
        document.documentElement.scrollHeight - 110;
    setShowTop(latest > 560 && !nearBottom);
  });

  return (
    <footer className="relative border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 text-center sm:flex-row sm:text-left md:px-10">
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-tight text-[var(--color-text)]"
        >
          {profile.brand}
          <span className="text-[var(--color-indigo)]">.</span>
        </a>

        <p className="font-mono text-xs text-[var(--color-text-dim)]">
          © {year} {profile.name} · Built with Next.js 16 &amp; Tailwind CSS v4
        </p>

        <div className="flex items-center gap-2.5">
          {[
            { icon: Github, href: profile.github, label: "GitHub" },
            { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="panel flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:border-white/25 hover:text-[var(--color-text)]"
            >
              <Icon size={14} />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Scroll to top"
            className="panel inline-flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] text-[var(--color-text-muted)] transition-colors hover:border-white/25 hover:text-[var(--color-text)]"
          >
            <ArrowUp size={13} />
            <span>Top</span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.85 }}
            className="panel-elevated fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--color-text)] shadow-xl transition-colors hover:border-[var(--color-cyan)]/50"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}
