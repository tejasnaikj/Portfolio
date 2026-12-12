"use client";

import { useState } from "react";
import { FileText, Github, ChevronDown, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { papers } from "@/lib/data";

export default function Research() {
  const [expandedId, setExpandedId] = useState<string | null>(papers[0].id);

  return (
    <section id="research" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-indigo)]">
                03 / Peer-Reviewed Publications
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Two accepted papers on{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                  grounding &amp; accessibility.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              Published across IEEE SmartNets (Rome) and IJCACI (USA), bridging
              LLM attention interpretability and clinical AR navigation.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {papers.map((paper, idx) => {
            const isOpen = expandedId === paper.id;
            return (
              <Reveal key={paper.id} delay={idx * 0.08}>
                <article className="panel-elevated panel-interactive specular-edge flex h-full flex-col rounded-3xl p-6 sm:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--color-indigo)]/35 bg-[var(--color-indigo)]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--color-indigo)]">
                      {paper.venue}
                    </span>
                    <span className="rounded-full border border-[var(--color-emerald)]/30 bg-[var(--color-emerald)]/10 px-3 py-1 font-mono text-[10.5px] font-medium text-[var(--color-emerald)]">
                      {paper.status}
                    </span>
                  </div>

                  <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-[var(--color-text-muted)]">
                    <MapPin size={12} className="text-[var(--color-cyan)]" />
                    <span>{paper.location}</span>
                    <span>·</span>
                    <span>{paper.date}</span>
                  </div>

                  <h3 className="mb-3 font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                    {paper.title}
                  </h3>

                  <p className="mb-5 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
                    {paper.description}
                  </p>

                  {/* Metrics */}
                  <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {paper.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">
                          {m.label}
                        </div>
                        <div className="mt-1 font-mono text-[12px] font-medium text-[var(--color-text)]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Key Contributions */}
                  <div className="mb-5 rounded-2xl border border-white/8 bg-black/25">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isOpen ? null : paper.id)
                      }
                      className="flex w-full items-center justify-between px-4 py-3 text-left font-mono text-[11.5px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer"
                    >
                      <span>Key Contributions &amp; Architecture</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/8 px-4 py-3.5">
                        <div className="mb-2 font-mono text-[10.5px] text-[var(--color-text-dim)]">
                          {paper.venueFull}
                        </div>
                        <ul className="space-y-2 text-[13px] text-[var(--color-text-muted)]">
                          {paper.contributions.map((c) => (
                            <li key={c} className="flex items-start gap-2.5">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-cyan)]" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {paper.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-cyan)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-white/8 pt-5">
                    <p className="mb-4 text-xs italic text-[var(--color-text-muted)]">
                      {paper.authors}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-text)] px-4 py-2.5 text-[12.5px] font-semibold text-[#06070a] transition-colors hover:bg-white"
                      >
                        <FileText size={14} />
                        <span>Read Paper PDF</span>
                      </a>
                      {paper.githubUrl && (
                        <a
                          href={paper.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="panel inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] font-medium text-[var(--color-text)] transition-colors hover:border-white/25"
                        >
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
