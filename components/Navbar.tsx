"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Command, FileDown } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 32);

      const offsets = navLinks
        .map((link) => {
          const el = document.querySelector(link.href);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { href: link.href, top: rect.top };
        })
        .filter((item): item is { href: string; top: number } => item !== null);

      const current = offsets
        .filter((o) => o.top <= 160)
        .sort((a, b) => b.top - a.top)[0];

      if (current) setActive(current.href);
      else if (window.scrollY < 100) setActive("#top");
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openPalette() {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <div
        className={`flex w-full items-center justify-between transition-all duration-300 ${
          scrolled
            ? "panel-elevated max-w-5xl rounded-full px-4 py-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)]"
            : "panel max-w-6xl rounded-2xl px-5 py-3"
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight text-[var(--color-text)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] font-mono text-[11px] text-[var(--color-cyan)]">
            TN
          </span>
          <span>
            {profile.brand}
            <span className="text-[var(--color-indigo)]">.</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-[var(--color-text-muted)] transition-colors hover:border-white/20 hover:text-[var(--color-text)] sm:inline-flex cursor-pointer"
            aria-label="Open quick command palette"
          >
            <Command size={12} />
            <span>K</span>
          </button>

          <a
            href={profile.resumeUrl}
            download="Tejas_Naik_J_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-full bg-white/[0.92] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#06070a] transition-colors hover:bg-white sm:inline-flex"
          >
            <FileDown size={13} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[var(--color-text)] lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-[calc(100%+8px)] rounded-2xl border border-white/15 bg-[#090c14]/[0.97] p-3 shadow-[0_24px_64px_rgba(0,0,0,0.92)] backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/[0.05] hover:text-[var(--color-text)]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3">
                <a
                  href={profile.resumeUrl}
                  download="Tejas_Naik_J_Resume.pdf"
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-semibold text-[#06070a]"
                >
                  <FileDown size={14} />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openPalette();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-[var(--color-text-muted)]"
                >
                  <Command size={13} />K
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
