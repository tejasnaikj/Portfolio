"use client";

import {
  BrainCircuit,
  Glasses,
  Box,
  Server,
  FolderKanban,
  FileText,
  Globe,
  Award,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { aboutMe, focusAreas, stats } from "@/lib/data";

const areaIconMap: Record<string, LucideIcon> = {
  "brain-circuit": BrainCircuit,
  glasses: Glasses,
  box: Box,
  server: Server,
};

const statIconMap: Record<string, LucideIcon> = {
  "folder-kanban": FolderKanban,
  "file-text": FileText,
  globe: Globe,
  award: Award,
};

const accentStyles: Record<string, string> = {
  indigo:
    "text-[var(--color-indigo)] border-[var(--color-indigo)]/25 bg-[var(--color-indigo)]/10",
  cyan: "text-[var(--color-cyan)] border-[var(--color-cyan)]/25 bg-[var(--color-cyan)]/10",
  emerald:
    "text-[var(--color-emerald)] border-[var(--color-emerald)]/25 bg-[var(--color-emerald)]/10",
  amber:
    "text-[var(--color-amber)] border-[var(--color-amber)]/25 bg-[var(--color-amber)]/10",
};

export default function AboutMe() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Dedicated About Me Segment */}
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-cyan)]">
              {aboutMe.eyebrow}
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {aboutMe.heading}{" "}
              <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                {aboutMe.headingAccent}
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="panel-elevated specular-edge flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div className="space-y-4 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                {aboutMe.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/8 pt-5 font-mono text-[11px] text-[var(--color-text-dim)]">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[var(--color-text-muted)]">
                  B.Tech CSE Graduate (2026)
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[var(--color-text-muted)]">
                  IEEE SmartNets &amp; IJCACI Author
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[var(--color-text-muted)]">
                  AI/ML &amp; Full-Stack Builder
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="panel-elevated specular-edge grid h-full grid-cols-1 gap-3 rounded-3xl p-6 sm:grid-cols-2">
              {aboutMe.details.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-center rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3.5"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--color-text)]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Four Focus Tracks */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, i) => {
            const Icon = areaIconMap[area.icon];
            return (
              <Reveal key={area.id} delay={i * 0.06}>
                <div className="panel panel-interactive specular-edge flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accentStyles[area.accent]}`}
                    >
                      {Icon && <Icon size={18} />}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-text-dim)]">
                      {area.index}
                    </span>
                  </div>

                  <h3 className="mb-2.5 font-display text-[17px] font-semibold tracking-tight">
                    {area.title}
                  </h3>

                  <p className="mb-5 flex-1 text-[13.5px] leading-relaxed text-[var(--color-text-muted)]">
                    {area.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[var(--color-text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Key Metrics */}
        <Reveal delay={0.12}>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => {
              const Icon = statIconMap[s.icon];
              return (
                <div
                  key={s.label}
                  className="panel flex items-center gap-4 rounded-2xl px-5 py-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--color-indigo)]">
                    {Icon && <Icon size={17} />}
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold tracking-tight">
                      {s.value}
                    </div>
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-muted)]">
                      {s.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
