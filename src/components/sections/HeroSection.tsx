import { ProfileSummary } from "@/src/components/portfolio/ProfileSummary";
import { ResumeDownloadButton } from "@/src/components/portfolio/ResumeDownloadButton";
import { AnimatedCounter } from "@/src/components/ui/AnimatedCounter";
import { Button } from "@/src/components/ui/Button";
import type { Contact, Profile } from "@/src/types/portfolio";

export function HeroSection({
  profile,
  contact,
  certificationCount,
}: {
  profile: Profile;
  contact: Contact;
  certificationCount: number;
}) {
  const domains = profile.domains
    .filter((domain) =>
      ["Telecommunications", "Insurance", "Financial Services"].includes(
        domain,
      ),
    )
    .join(" • ");

  const specializedExpertise =
    profile.coreStrengths.find((strength) => strength.includes("LLMs")) ??
    "Agentforce & OmniStudio";

  const kpis = [
    {
      label: "Experience",
      value: profile.experience,
      featured: false,
    },
    {
      label: "Salesforce Certifications",
      value: `${certificationCount} Certifications`,
      featured: true,
    },
    {
      label: "Domain Experience",
      value: domains,
      featured: false,
    },
    {
      label: "Specialized Expertise",
      value: specializedExpertise,
      featured: true,
    },
  ];

  const credibility = [
    `${certificationCount} Salesforce Certifications`,
    "Agentforce Specialist",
    "OmniStudio Consultant",
    "Telecom Domain",
    "Insurance Domain",
    "Financial Services Domain",
  ];

  return (
    <section className="relative overflow-hidden border-b border-border bg-hero">
      {/* Floating Aurora Mesh Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-mesh aurora-mesh-1 -left-20 -top-20 h-96 w-96 opacity-40 dark:opacity-50" />
        <div className="aurora-mesh aurora-mesh-2 -right-24 top-1/4 h-[28rem] w-[28rem] opacity-35 dark:opacity-45" />
        <div className="aurora-mesh aurora-mesh-3 -bottom-16 left-1/3 h-80 w-80 opacity-30 dark:opacity-40" />
      </div>

      {/* Original network overlay */}
      <div className="hero-network" aria-hidden="true" />

      {/* Salesforce animated cloud silhouettes — soft ambient atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Cloud 1 — large, top-right */}
        <svg
          className="cloud-1 absolute -right-16 -top-8 h-72 w-72 fill-accent opacity-[0.035]"
          viewBox="0 0 200 130"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M160,90 C160,90 175,90 175,75 C175,61 163,55 150,58 C148,42 135,30 118,30 C102,30 90,40 87,54 C83,52 78,51 73,51 C58,51 46,63 46,78 C46,78 46,90 60,90 Z" />
        </svg>
        {/* Cloud 2 — medium, mid-right */}
        <svg
          className="cloud-2 absolute right-8 top-32 h-48 w-48 fill-accent opacity-[0.025]"
          viewBox="0 0 200 130"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M160,90 C160,90 175,90 175,75 C175,61 163,55 150,58 C148,42 135,30 118,30 C102,30 90,40 87,54 C83,52 78,51 73,51 C58,51 46,63 46,78 C46,78 46,90 60,90 Z" />
        </svg>
        {/* Cloud 3 — small accent, Agentforce violet tint */}
        <svg
          className="cloud-3 absolute -right-4 top-16 h-36 w-36 fill-[#818cf8] opacity-[0.045]"
          viewBox="0 0 200 130"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M160,90 C160,90 175,90 175,75 C175,61 163,55 150,58 C148,42 135,30 118,30 C102,30 90,40 87,54 C83,52 78,51 73,51 C58,51 46,63 46,78 C46,78 46,90 60,90 Z" />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-20">
        <div className="max-w-4xl">
          {/* Role Status Pill */}
          <div className="animate-hero-pill mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent shadow-sm shadow-accent/10">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span>{profile.currentRole}</span>
          </div>

          {/* Name Headline with Gradient Text */}
          <h1 className="animate-hero-heading max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          {/* High-Impact Value Hook */}
          <h2 className="mt-3.5 text-xl font-semibold text-foreground/90 sm:text-2xl leading-snug">
            Architecting Scalable Salesforce CRM & Autonomous Agentforce AI Solutions.
          </h2>

          {/* Scannable Elevator Pitch */}
          <p className="animate-hero-summary mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Salesforce Developer with 4+ years designing high-throughput Service Cloud, OmniStudio, and Agentforce architectures across Telecommunications, Insurance, and Financial Services.
          </p>

          {/* Quick Capability Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-md border border-accent/25 bg-accent/5 px-2.5 py-1 text-xs font-semibold text-accent">
              ⚡ Apex & LWC Architecture
            </span>
            <span className="rounded-md border border-violet-500/25 bg-violet-500/5 px-2.5 py-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
              🤖 SOMA Agentforce AI
            </span>
            <span className="rounded-md border border-teal-500/25 bg-teal-500/5 px-2.5 py-1 text-xs font-semibold text-teal-600 dark:text-teal-400">
              🔷 OmniStudio Consulting
            </span>
            <span className="rounded-md border border-border/80 bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground">
              🔗 REST & Enterprise Integrations
            </span>
          </div>

          {/* KPI Cards Grid */}
          <div className="animate-hero-kpis mt-7 grid gap-3 sm:grid-cols-2">
            {kpis.map((kpi) => (
              <div
                className={
                  kpi.featured
                    ? "animate-kpi-card rounded-xl border border-accent/35 bg-accent/10 p-4 shadow-xl shadow-accent/10 ring-1 ring-accent/10"
                    : "animate-kpi-card rounded-xl border border-border/80 bg-surface/90 p-4 shadow-lg shadow-black/[0.04] ring-1 ring-white/40 dark:shadow-black/20 dark:ring-white/5"
                }
                key={kpi.label}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {kpi.label}
                </p>
                <p className="mt-1.5 text-lg font-bold leading-snug text-foreground">
                  <AnimatedCounter value={kpi.value} />
                </p>
              </div>
            ))}
          </div>

          {/* Call-to-Action Hierarchy */}
          <div className="animate-hero-ctas mt-8 flex flex-wrap items-center gap-3">
            <Button
              href="#agentforce"
              className="gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40"
              variant="primary"
            >
              <span>Explore AI Solutions</span>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </Button>
            <Button href="/projects" variant="secondary">
              View All Projects
            </Button>
            <ResumeDownloadButton variant="secondary" />
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-muted-foreground transition hover:border-[#0077b5] hover:text-[#0077b5] hover:bg-[#0077b5]/5"
              title="Connect on LinkedIn"
            >
              <svg className="h-4 w-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 0 0-1.62 1.62c0 .9.72 1.62 1.62 1.62a1.62 1.62 0 0 0 1.62-1.62c0-.9-.72-1.62-1.62-1.62Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Floating Depth Portrait Column */}
        <div className="animate-hero-side flex flex-col items-center justify-center lg:pt-2">
          <ProfileSummary
            certificationCount={certificationCount}
            profile={profile}
            contact={contact}
          />
        </div>
      </div>

      {/* Credibility Strip */}
      <div className="animate-hero-credibility relative border-t border-border/70 bg-surface/65 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-4 sm:px-6 lg:px-8">
          {credibility.map((item) => (
            <span
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"
              key={item}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
