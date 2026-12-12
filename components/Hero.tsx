"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileDown,
  Check,
  Copy,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { profile } from "@/lib/data";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  function handleCopyEmail() {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  }

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT INTRODUCTION COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] leading-snug text-[var(--color-text-muted)] sm:rounded-full">
            <span className="pulse-emerald h-2 w-2 shrink-0 rounded-full bg-[var(--color-emerald)]" />
            <span>{profile.statusBadge}</span>
          </div>

          <h1 className="mb-4 font-display text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl">
            {profile.name}
          </h1>

          <p className="mb-6 font-display text-xl leading-snug text-[var(--color-text-muted)] sm:text-2xl">
            Software Engineer crafting{" "}
            <span className="font-editorial text-[1.22em] italic text-[var(--color-text)]">
              grounded AI, spatial AR
            </span>{" "}
            and{" "}
            <span className="text-accent-gradient font-semibold">
              real-time 3D systems.
            </span>
          </p>

          <p className="mb-8 max-w-[56ch] text-[15px] leading-relaxed text-[var(--color-text-muted)]">
            {profile.blurb}
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects" variant="primary">
              <span>View Projects</span>
              <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton href="#about" variant="ghost">
              About Me
            </MagneticButton>
            <MagneticButton
              href={profile.resumeUrl}
              variant="subtle"
              download="Tejas_Naik_J_Resume.pdf"
            >
              <FileDown size={15} />
              Resume PDF
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="panel inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-white/25 hover:text-[var(--color-text)]"
            >
              <Github size={14} />
              <span>github.com/tejasnaikj</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="panel inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-white/25 hover:text-[var(--color-text)]"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="panel inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-white/25 hover:text-[var(--color-text)] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check size={14} className="text-[var(--color-emerald)]" />
                  <span className="text-[var(--color-emerald)]">
                    Copied {profile.email}
                  </span>
                </>
              ) : (
                <>
                  <Mail size={14} />
                  <span>{profile.email}</span>
                  <Copy size={12} className="opacity-60" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* RIGHT PORTRAIT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px]"
        >
          {/* Ambient glow behind frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-8 -z-10 rounded-full opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(129,140,248,0.28), rgba(34,211,238,0.12) 60%, transparent 78%)",
            }}
          />

          <div className="panel-elevated specular-edge relative overflow-hidden rounded-[28px] p-2.5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.92)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#0b0e17]">
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 768px) 85vw, 360px"
                className="object-cover object-top"
              />
              {/* Subtle dark bottom gradient overlay for seamless dark-theme blend */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070a]/90 via-transparent to-transparent" />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#06070a]/80 px-3.5 py-2.5 backdrop-blur-md">
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-semibold text-[var(--color-text)]">
                    {profile.name}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--color-text-muted)]">
                    <MapPin size={11} className="shrink-0 text-[var(--color-cyan)]" />
                    <span className="truncate">{profile.location}</span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--color-emerald)]/35 bg-[var(--color-emerald)]/15 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--color-emerald)]">
                  Class of &apos;26
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-[var(--color-text-muted)]">
            <span className="pulse-emerald h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
            <span>{profile.availability}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
