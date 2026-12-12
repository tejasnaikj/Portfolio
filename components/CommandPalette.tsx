"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ExternalLink,
  Github,
  FileText,
  Copy,
  Check,
  ArrowRight,
  X,
} from "lucide-react";
import { navLinks, papers, profile, projects } from "@/lib/data";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  sub: string;
  action: () => void;
  kind: "nav" | "demo" | "github" | "paper" | "copy";
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function onCustomOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const items: PaletteItem[] = useMemo(() => {
    const list: PaletteItem[] = [];

    for (const pr of projects) {
      if (pr.demoUrl) {
        list.push({
          id: `demo-${pr.id}`,
          group: "Live Demos",
          label: pr.title,
          sub: pr.demoUrl,
          kind: "demo",
          action: () => {
            window.open(pr.demoUrl!, "_blank", "noreferrer");
            setOpen(false);
          },
        });
      }
    }

    for (const p of papers) {
      list.push({
        id: `paper-${p.id}`,
        group: "Publications",
        label: p.title,
        sub: `${p.venue} · ${p.location}`,
        kind: "paper",
        action: () => {
          window.open(p.paperUrl, "_blank", "noreferrer");
          setOpen(false);
        },
      });
    }

    for (const pr of projects) {
      if (pr.githubUrl) {
        list.push({
          id: `gh-${pr.id}`,
          group: "GitHub Repositories",
          label: pr.title,
          sub: pr.githubUrl.replace("https://github.com/", "github.com/"),
          kind: "github",
          action: () => {
            window.open(pr.githubUrl!, "_blank", "noreferrer");
            setOpen(false);
          },
        });
      }
    }

    list.push({
      id: "copy-email",
      group: "Quick Actions",
      label: "Copy Email Address",
      sub: profile.email,
      kind: "copy",
      action: () => {
        navigator.clipboard?.writeText(profile.email);
        setCopiedId("copy-email");
        setTimeout(() => setCopiedId(null), 1600);
      },
    });

    list.push({
      id: "resume-dl",
      group: "Quick Actions",
      label: "Open Resume PDF",
      sub: "Latest resume · Jul 2026",
      kind: "paper",
      action: () => {
        window.open(profile.resumeUrl, "_blank", "noreferrer");
        setOpen(false);
      },
    });

    for (const n of navLinks) {
      list.push({
        id: `nav-${n.href}`,
        group: "Sections",
        label: `Jump to ${n.label}`,
        sub: n.href,
        kind: "nav",
        action: () => {
          setOpen(false);
          document
            .querySelector(n.href)
            ?.scrollIntoView({ behavior: "smooth" });
        },
      });
    }

    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.sub.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="panel-elevated w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search size={16} className="text-[var(--color-text-muted)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search demos, GitHub repos, papers, or sections..."
                className="w-full bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-white/10 p-1 text-[var(--color-text-muted)] hover:text-white cursor-pointer"
                aria-label="Close palette"
              >
                <X size={14} />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[var(--color-text-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06] cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--color-cyan)]">
                        {item.kind === "demo" && <ExternalLink size={14} />}
                        {item.kind === "github" && <Github size={14} />}
                        {item.kind === "paper" && <FileText size={14} />}
                        {item.kind === "nav" && <ArrowRight size={14} />}
                        {item.kind === "copy" &&
                          (copiedId === item.id ? (
                            <Check
                              size={14}
                              className="text-[var(--color-emerald)]"
                            />
                          ) : (
                            <Copy size={14} />
                          ))}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[var(--color-text)]">
                          {copiedId === item.id ? "Copied to clipboard!" : item.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[var(--color-text-muted)]">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-[var(--color-text-dim)]">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
