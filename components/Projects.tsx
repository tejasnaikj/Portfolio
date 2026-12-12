"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  MonitorPlay,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import {
  profile,
  projectFilters,
  projects,
  type ProjectItem,
} from "@/lib/data";

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null
  );
  const [compactView, setCompactView] = useState(false);

  useEffect(() => {
    if (!previewProject) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setPreviewProject(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-cyan)]">
                02 / Interactive Projects
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Renderable systems,{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                  live on the web.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectFilters.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`rounded-full px-3.5 py-2 font-mono text-[11.5px] font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--color-text)] text-[#06070a]"
                        : "panel text-[var(--color-text-muted)] hover:border-white/20 hover:text-[var(--color-text)]"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="panel-elevated panel-interactive specular-edge flex h-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-emerald)]/30 bg-[var(--color-emerald)]/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-emerald)]">
                    <span className="pulse-emerald h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                    {p.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-text-dim)]">
                    {p.category}
                  </span>
                </div>

                <h3 className="mb-2.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {p.title}
                </h3>

                <p className="mb-4 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
                  {p.description}
                </p>

                <ul className="mb-5 flex-1 space-y-1.5 text-[13px] text-[var(--color-text-muted)]">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-indigo)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2.5 border-t border-white/8 pt-4">
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-text)] px-4 py-2.5 text-[13px] font-semibold text-[#06070a] transition-colors hover:bg-white"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>

                  {p.embedSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        setCompactView(false);
                        setPreviewProject(p);
                      }}
                      className="panel inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-[var(--color-cyan)] transition-colors hover:border-[var(--color-cyan)]/50 cursor-pointer"
                    >
                      <MonitorPlay size={14} />
                      <span>Preview</span>
                    </button>
                  )}

                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="panel inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-indigo)]/50"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-4">
            <span className="text-sm text-[var(--color-text-muted)]">
              Explore additional repositories, notebooks, and systems code on
              GitHub.
            </span>
            <a
              href={profile.githubRepos}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--color-cyan)] hover:underline"
            >
              <Github size={14} />
              <span>Browse all repositories on GitHub</span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Inline Live Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${previewProject.title} live preview`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`panel-elevated flex flex-col overflow-hidden rounded-3xl border border-white/15 shadow-2xl transition-all ${
                compactView
                  ? "h-[82vh] w-full max-w-md"
                  : "h-[86vh] w-full max-w-6xl"
              }`}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="pulse-emerald h-2 w-2 shrink-0 rounded-full bg-[var(--color-emerald)]" />
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold">
                      {previewProject.title}
                    </div>
                    <div className="truncate font-mono text-[11px] text-[var(--color-text-muted)]">
                      {previewProject.demoUrl}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCompactView((v) => !v)}
                    className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-[var(--color-text-muted)] hover:text-white sm:inline-flex cursor-pointer"
                  >
                    {compactView ? (
                      <>
                        <Maximize2 size={12} />
                        <span>Wide</span>
                      </>
                    ) : (
                      <>
                        <Minimize2 size={12} />
                        <span>Compact</span>
                      </>
                    )}
                  </button>

                  <a
                    href={previewProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#06070a]"
                  >
                    <ExternalLink size={12} />
                    <span>Open Tab</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="rounded-full border border-white/10 p-1.5 text-[var(--color-text-muted)] hover:text-white cursor-pointer"
                    aria-label="Close live preview"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-[#040508]">
                <iframe
                  src={previewProject.demoUrl}
                  title={previewProject.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
