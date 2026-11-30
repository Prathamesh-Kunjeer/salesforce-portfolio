"use client";

import { useState } from "react";
import { ResumeDownloadButton } from "@/src/components/portfolio/ResumeDownloadButton";
import { Card } from "@/src/components/ui/Card";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import type { Contact, Profile } from "@/src/types/portfolio";

const EMAIL_INTENTS = [
  {
    id: "role",
    label: "💼 Full-Time Role",
    subject: "Salesforce Opportunity - Full-Time Role Discussion",
    body: "Hi Praathamesh,\n\nI reviewed your Salesforce & Agentforce portfolio and would love to discuss an engineering / consulting role with our team.\n\nBest regards,\n[Your Name]",
  },
  {
    id: "agentforce",
    label: "🤖 Agentforce AI Consulting",
    subject: "Inquiry: Agentforce AI Architecture & Implementation",
    body: "Hi Praathamesh,\n\nWe are looking to implement autonomous AI agents / Agentforce on Salesforce and would like to explore your consulting and development expertise.\n\nBest regards,\n[Your Name]",
  },
  {
    id: "chat",
    label: "☕ Architecture Chat",
    subject: "Connecting: Salesforce Architecture & Tech Discussion",
    body: "Hi Praathamesh,\n\nI came across your portfolio and would like to connect for a quick tech chat regarding Salesforce, OmniStudio, and AI.\n\nBest regards,\n[Your Name]",
  },
];

export function ContactSection({
  contact,
  profile,
  headingLevel = "h2",
}: {
  contact: Contact;
  profile: Profile;
  headingLevel?: "h1" | "h2";
}) {
  const [copied, setCopied] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState<string>("role");

  const currentIntent =
    EMAIL_INTENTS.find((i) => i.id === selectedIntent) || EMAIL_INTENTS[0];

  const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
    currentIntent.subject
  )}&body=${encodeURIComponent(currentIntent.body)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      className="relative overflow-hidden border-t border-border bg-contact px-4 py-20 sm:px-6 lg:px-8"
      id="contact"
    >
      {/* Ambient Aurora Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-mesh aurora-mesh-1 -left-20 -bottom-20 h-96 w-96 opacity-30 dark:opacity-40" />
        <div className="aurora-mesh aurora-mesh-2 -right-20 top-10 h-80 w-80 opacity-25 dark:opacity-35" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr] items-start">
        {/* Left Column: Value Pitch & Collaboration Context */}
        <div className="flex flex-col justify-between h-full">
          <div>
            {/* Live Availability Status Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shadow-sm shadow-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="agent-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Open to Full-Time Roles & Strategic Consulting</span>
            </div>

            <SectionHeader
              description="Looking to deploy autonomous Agentforce AI agents, architect high-throughput Service Cloud systems, or scale OmniStudio order flows? Let's connect to discuss architecture, team fit, or consulting opportunities."
              eyebrow="Get In Touch"
              level={headingLevel}
              title="Let's build scalable Salesforce & Agentforce solutions together."
            />
          </div>

          {/* 3 Interactive Spotlight Value Pillars */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Card className="p-4 bg-surface/85 border-border/80 transition-all hover:border-accent/40">
              <span className="text-2xl">⚡</span>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-accent">
                Enterprise Scale
              </p>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                4+ years architecting Service Cloud, OmniStudio & CPQ systems at Telstra & Unum.
              </p>
            </Card>

            <Card className="p-4 bg-surface/85 border-border/80 transition-all hover:border-violet-500/40">
              <span className="text-2xl">🤖</span>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Agentforce AI
              </p>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Hands-on SOMA multi-intent routing, Invocable Apex & Trust Layer security guardrails.
              </p>
            </Card>

            <Card className="p-4 bg-surface/85 border-border/80 transition-all hover:border-emerald-500/40">
              <span className="text-2xl">🌐</span>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Global Synergy
              </p>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Based in Pune, India (IST), experienced delivering across US, UK, and APAC time zones.
              </p>
            </Card>
          </div>

          {/* Recruiter Assurance Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-border/70 bg-surface/60 p-3.5 backdrop-blur-md text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <svg className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Fast Turnaround:
            </span>
            <span>Usually responds within 12–24 hours</span>
            <span className="text-border">•</span>
            <span>Open to Remote, Hybrid, & Relocation</span>
          </div>
        </div>

        {/* Right Column: High-End Glassmorphic Connect Hub */}
        <Card className="overflow-hidden border-accent/25 bg-surface/90 p-6 shadow-2xl shadow-accent/5 backdrop-blur-xl dark:border-white/10 dark:bg-surface/80 sm:p-7">
          <div className="flex items-center justify-between border-b border-border/80 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                Direct Channels
              </p>
              <h3 className="text-lg font-bold text-foreground">
                Connect with {profile.name}
              </h3>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              ● Active Today
            </span>
          </div>

          {/* One-Click Subject Intent Selector */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold text-muted-foreground mb-2">
              Select inquiry intent for pre-filled email:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EMAIL_INTENTS.map((intent) => {
                const isActive = selectedIntent === intent.id;
                return (
                  <button
                    key={intent.id}
                    type="button"
                    onClick={() => setSelectedIntent(intent.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-accent text-accent-foreground shadow-xs font-semibold"
                        : "border border-border/80 bg-surface text-muted-foreground hover:border-accent/40 hover:text-foreground"
                    }`}
                  >
                    {intent.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-3.5">
            {/* Interactive Email Channel */}
            <div className="group/item flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface-muted/40 p-3.5 transition-all hover:border-accent/40 hover:bg-surface-muted/70">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Email Address
                  </p>
                  <a
                    href={mailtoUrl}
                    className="text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                    copied
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold"
                      : "border-border bg-surface text-muted-foreground hover:border-accent hover:text-foreground"
                  }`}
                  title="Copy email to clipboard"
                >
                  {copied ? "✓ Copied!" : "Copy"}
                </button>
                <a
                  href={mailtoUrl}
                  className="rounded-lg bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow-xs transition hover:bg-accent-strong inline-flex items-center gap-1"
                >
                  <span>Compose</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Interactive Phone / WhatsApp Channel */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface-muted/40 p-3.5 transition-all hover:border-accent/40 hover:bg-surface-muted/70">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
                >
                  WhatsApp ↗
                </a>
                <a
                  href={`tel:${contact.phone}`}
                  className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground transition hover:border-accent hover:text-foreground"
                >
                  Call ↗
                </a>
              </div>
            </div>

            {/* Location & Timezone Channel */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface-muted/40 p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-500">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Location & Base
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-foreground">
                    {profile.location}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-border/80 bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                IST (UTC +5:30)
              </span>
            </div>
          </div>

          {/* Social Profiles Grid with Sleek Icons */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex flex-col items-center justify-center rounded-xl border border-border/80 bg-surface-muted/30 p-2.5 text-center transition-all hover:border-[#0077b5] hover:bg-[#0077b5]/5"
            >
              <div className="mb-1 text-muted-foreground group-hover/link:text-[#0077b5] transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <span className="text-xs font-bold text-foreground group-hover/link:text-[#0077b5]">
                LinkedIn ↗
              </span>
              <span className="text-[10px] text-muted-foreground">
                Connect
              </span>
            </a>

            <a
              href={contact.trailhead}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex flex-col items-center justify-center rounded-xl border border-border/80 bg-surface-muted/30 p-2.5 text-center transition-all hover:border-accent hover:bg-accent/5"
            >
              <div className="mb-1 text-muted-foreground group-hover/link:text-accent transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
                </svg>
              </div>
              <span className="text-xs font-bold text-foreground group-hover/link:text-accent">
                Trailhead ↗
              </span>
              <span className="text-[10px] text-muted-foreground">
                9x Certified
              </span>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex flex-col items-center justify-center rounded-xl border border-border/80 bg-surface-muted/30 p-2.5 text-center transition-all hover:border-foreground hover:bg-surface"
            >
              <div className="mb-1 text-muted-foreground group-hover/link:text-foreground transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <span className="text-xs font-bold text-foreground">
                GitHub ↗
              </span>
              <span className="text-[10px] text-muted-foreground">
                Repositories
              </span>
            </a>
          </div>

          {/* Resume Download Action */}
          <div className="mt-5 border-t border-border/80 pt-4">
            <ResumeDownloadButton className="w-full justify-center shadow-md shadow-accent/20" variant="primary" />
          </div>
        </Card>
      </div>
    </section>
  );
}
