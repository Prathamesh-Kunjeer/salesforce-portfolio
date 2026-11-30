import Image from "next/image";
import { Card } from "@/src/components/ui/Card";
import type { Contact, Profile } from "@/src/types/portfolio";

export function ProfileSummary({
  profile,
  certificationCount,
  contact,
}: {
  profile: Profile;
  certificationCount: number;
  contact?: Contact;
}) {
  return (
    <div className="relative mx-auto flex max-w-sm flex-col items-center">
      {/* ── Main Portrait Frame with Ambient Lighting ── */}
      <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
        {/* Soft back-glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-accent/20 via-violet-500/20 to-sky-400/20 opacity-70 blur-xl"
        />

        {/* Floating Top-Left Status Indicator */}
        <div className="absolute -top-3 left-2 z-20 flex items-center gap-2 rounded-full border border-emerald-500/30 bg-surface/90 px-3 py-1 shadow-md backdrop-blur-md dark:bg-surface/85">
          <span className="relative flex h-2 w-2">
            <span className="agent-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            Open to Roles
          </span>
        </div>

        {/* Floating Top-Right AI Specialization Pill */}
        <div className="absolute -top-3 -right-3 z-20 flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-surface/90 px-3 py-1 text-xs font-bold text-foreground shadow-lg shadow-violet-500/10 backdrop-blur-md dark:bg-surface/85">
          <span className="text-sm">🤖</span>
          <span className="text-violet-600 dark:text-violet-400">Agentforce</span>
        </div>

        {/* Portrait Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-2xl shadow-black/10 ring-1 ring-white/20 dark:border-white/10 dark:shadow-black/30">
          <Image
            alt={`${profile.name} profile photo`}
            className="object-cover transition-transform duration-500 hover:scale-105"
            fill
            priority
            sizes="(max-width: 768px) 280px, 320px"
            src="/profile-photo.jpg"
          />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/25 dark:ring-white/10" />
        </div>

        {/* Floating Bottom-Left Credential Pill */}
        <div className="absolute -bottom-3 -left-3 z-20 flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-surface/90 px-3.5 py-1 text-xs font-bold text-foreground shadow-lg shadow-amber-500/10 backdrop-blur-md dark:bg-surface/85">
          <span className="text-sm">🏆</span>
          <span className="text-amber-600 dark:text-amber-400">{certificationCount}x Certified</span>
        </div>

        {/* Floating Bottom-Right Location Pill */}
        <div className="absolute -bottom-3 -right-3 z-20 flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1 text-[11px] font-semibold text-muted-foreground shadow-lg backdrop-blur-md dark:bg-surface/85">
          <span>📍</span>
          <span>Pune, India</span>
        </div>
      </div>

      {/* ── Refined Credential Card Below Photo ── */}
      <Card className="mt-7 w-full border-accent/20 bg-surface/80 p-4 text-center backdrop-blur-xl dark:border-white/10">
        <p className="text-xs font-bold uppercase tracking-wider text-accent">
          {profile.currentRole}
        </p>
        <p className="mt-0.5 text-sm font-semibold text-foreground">
          {profile.name}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Specialized in SOMA Architecture, Service Cloud & OmniStudio
        </p>

        {/* Quick Social & Professional Links */}
        {contact ? (
          <div className="mt-3.5 flex items-center justify-center gap-2 border-t border-border/70 pt-3">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground transition hover:border-[#0077b5] hover:text-[#0077b5]"
              title="LinkedIn Profile"
            >
              <span>LinkedIn</span>
            </a>
            <a
              href={contact.trailhead}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground transition hover:border-accent hover:text-accent"
              title="Trailblazer Profile"
            >
              <span>Trailhead</span>
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground transition hover:border-foreground hover:text-foreground"
              title="GitHub Profile"
            >
              <span>GitHub</span>
            </a>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
