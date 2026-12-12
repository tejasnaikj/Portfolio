"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Send,
  Copy,
  Check,
  FileDown,
} from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [drafted, setDrafted] = useState(false);

  function copyValue(key: string, value: string) {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Hi Tejas,\n\n${message.trim()}\n\n— ${name.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setDrafted(true);
    setTimeout(() => setDrafted(false), 3000);
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-cyan)]">
                06 / Contact
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s talk about{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-[var(--color-text-muted)]">
                  engineering or research.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              {profile.availability} · Based in {profile.location}.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left direct channels */}
          <Reveal>
            <div className="panel-elevated specular-edge flex h-full flex-col gap-3.5 rounded-3xl p-6 sm:p-7">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-dim)]">
                  Direct Channels
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-emerald)]">
                  <span className="pulse-emerald h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                  Available
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--color-cyan)]">
                    <Mail size={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--color-text)]">
                      {profile.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("email", profile.email)}
                  className="rounded-lg border border-white/10 p-2 text-[var(--color-text-muted)] hover:text-white cursor-pointer"
                  aria-label="Copy email"
                >
                  {copiedField === "email" ? (
                    <Check size={14} className="text-[var(--color-emerald)]" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--color-indigo)]">
                    <Phone size={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]">
                      Phone
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--color-text)]">
                      {profile.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", profile.phone)}
                  className="rounded-lg border border-white/10 p-2 text-[var(--color-text-muted)] hover:text-white cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check size={14} className="text-[var(--color-emerald)]" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-white/20"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--color-text)]">
                  <Github size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]">
                    GitHub
                  </div>
                  <div className="text-sm font-medium text-[var(--color-text)]">
                    github.com/tejasnaikj
                  </div>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-white/20"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--color-cyan)]">
                  <Linkedin size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]">
                    LinkedIn
                  </div>
                  <div className="text-sm font-medium text-[var(--color-text)]">
                    linkedin.com/in/tejas-naik-j
                  </div>
                </div>
              </a>

              <div className="mt-auto flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-black/30 px-4 py-3.5">
                <div className="flex items-center gap-2.5 text-xs text-[var(--color-text-muted)]">
                  <MapPin size={14} className="text-[var(--color-cyan)]" />
                  <span>{profile.location}</span>
                </div>
                <a
                  href={profile.resumeUrl}
                  download="Tejas_Naik_J_Resume.pdf"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--color-text)] hover:text-[var(--color-cyan)]"
                >
                  <FileDown size={13} />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right email composer */}
          <Reveal delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="panel-elevated specular-edge flex h-full flex-col gap-4 rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-1">
                <h3 className="font-display text-lg font-semibold">
                  Compose Email Draft
                </h3>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Opens your default email client pre-addressed to{" "}
                  <span className="font-mono text-[var(--color-text)]">
                    {profile.email}
                  </span>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-indigo)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-indigo)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role, collaboration, or project inquiry"
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-indigo)]"
                />
              </div>

              <div className="flex-1">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-dim)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the team, role, or engineering challenge..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-indigo)]"
                />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-text)] py-3 text-sm font-semibold text-[#06070a] transition-colors hover:bg-white cursor-pointer"
              >
                <Send size={15} />
                <span>
                  {drafted ? "Email Client Opened" : "Open in Email Client"}
                </span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
