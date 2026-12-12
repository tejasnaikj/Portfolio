"use client";

import {
  Code2,
  BrainCircuit,
  Glasses,
  Database,
  Wrench,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { skillGroups } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  "code-2": Code2,
  "brain-circuit": BrainCircuit,
  glasses: Glasses,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-indigo)]">
                05 / Technical Stack
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tools &amp; technologies{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                  in active use.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              Synced directly with my latest resume and shipped repositories—no
              inflated percentages or filler buzzwords.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon];
            return (
              <Reveal key={group.key} delay={idx * 0.05}>
                <div className="panel panel-interactive specular-edge flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--color-cyan)]">
                      {Icon && <Icon size={18} />}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold">
                        {group.label}
                      </h3>
                      <p className="text-xs text-[var(--color-text-dim)]">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11.5px] text-[var(--color-text)] transition-colors hover:border-[var(--color-indigo)]/50 hover:bg-white/[0.07]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
