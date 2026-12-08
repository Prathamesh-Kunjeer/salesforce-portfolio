import Image from "next/image";
import type { Contact, Profile } from "@/src/types/portfolio";

export function ProfileSummary({
  profile,
  certificationCount,
}: {
  profile: Profile;
  certificationCount: number;
  contact?: Contact;
}) {
  return (
    <div className="relative mx-auto flex w-full max-w-sm flex-col items-center">
      {/* ── Main Portrait Frame with Ambient Lighting ── */}
      <div className="relative w-[280px] sm:w-[320px]">
        {/* Soft back-glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-accent/20 via-violet-500/20 to-sky-400/20 opacity-70 blur-xl"
        />

        {/* Floating Top-Left Status Indicator */}
        <div className="absolute -top-3 left-4 z-20 flex items-center gap-2 rounded-full border border-emerald-500/30 bg-surface/95 px-3.5 py-1 whitespace-nowrap shadow-md backdrop-blur-md dark:bg-surface/90">
          <span className="relative flex h-2 w-2">
            <span className="agent-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            Open to Roles
          </span>
        </div>

        {/* Portrait Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-2xl shadow-black/10 ring-1 ring-white/20 dark:border-white/10 dark:shadow-black/30">
          <Image
            alt={`${profile.name} profile photo`}
            className="object-cover transition-transform duration-500 hover:scale-105"
            fill
            priority
            sizes="(max-width: 768px) 290px, 340px"
            src="/profile-photo.jpg"
          />
          {/* Subtle bottom scrim with clean location & credential caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-10 pb-3.5 text-white">
            <p className="text-xs font-medium tracking-wide text-white/95">
              {certificationCount}x Salesforce Certified · Pune, India
            </p>
          </div>
          <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/25 dark:ring-white/10" />
        </div>
      </div>
    </div>
  );
}
