"use client";

import {
  Microscope,
  GraduationCap,
  BookOpen,
  Award,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { certifications, experience } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  microscope: Microscope,
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-cyan)]">
                04 / Experience &amp; Education
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Research training &amp;{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                  academic foundation.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              Graduated July 2026 in Computer Science &amp; Engineering after
              completing ML research at CDSAML Lab, PES University.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_0.55fr]">
          {/* Timeline column */}
          <div className="relative pl-8 sm:pl-10">
            <div
              aria-hidden
              className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-indigo)] via-[var(--color-cyan)] to-transparent"
            />

            <div className="flex flex-col gap-6">
              {experience.map((entry, idx) => {
                const Icon = iconMap[entry.icon];
                return (
                  <Reveal key={entry.title} delay={idx * 0.07}>
                    <div className="relative">
                      <div className="panel-elevated absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[var(--color-cyan)] sm:-left-10">
                        {Icon && <Icon size={13} />}
                      </div>

                      <div className="panel specular-edge rounded-2xl p-6">
                        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-lg font-semibold tracking-tight">
                              {entry.title}
                            </h3>
                            <div className="text-sm text-[var(--color-text-muted)]">
                              {entry.org}
                            </div>
                          </div>
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[var(--color-cyan)]">
                            {entry.period}
                          </span>
                        </div>

                        <div className="mb-3 font-mono text-xs text-[var(--color-text-dim)]">
                          {entry.subtitle}
                        </div>

                        {entry.bullets.length > 0 && (
                          <ul className="space-y-2 text-[13.5px] leading-relaxed text-[var(--color-text-muted)]">
                            {entry.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-indigo)]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Certifications & Academic Snapshot column */}
          <div className="flex flex-col gap-5">
            <Reveal delay={0.1}>
              <div className="panel-elevated specular-edge rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <Award size={17} className="text-[var(--color-indigo)]" />
                  <h3 className="font-display text-base font-semibold">
                    Certifications
                  </h3>
                </div>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl border border-white/8 bg-white/[0.03] p-4"
                    >
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-cyan)]">
                        {cert.issuer}
                      </div>
                      <div className="mt-1 text-sm font-medium text-[var(--color-text)]">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--color-text-dim)]">
                        {cert.category}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="panel rounded-2xl p-6">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-dim)]">
                  Degree Summary
                </div>
                <div className="font-display text-2xl font-bold">7.89 / 10</div>
                <div className="mt-1 text-xs text-[var(--color-text-muted)]">
                  B.Tech CSE CGPA · PES University · Class of July 2026
                </div>
                <div className="mt-4 border-t border-white/8 pt-4 font-mono text-[11px] text-[var(--color-text-dim)]">
                  Languages spoken: English (Fluent) · Kannada (Native) · Hindi
                  (Proficient)
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
