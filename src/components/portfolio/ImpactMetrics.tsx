"use client";

import { AnimatedCounter } from "@/src/components/ui/AnimatedCounter";
import { Card } from "@/src/components/ui/Card";

interface MetricItem {
  id: string;
  value: string;
  label: string;
  context: string;
  icon: string;
  badge: string;
  accentColor: string;
}

export function ImpactMetrics({
  certificationCount = 9,
  yearsOfExperience = "4+",
}: {
  certificationCount?: number;
  yearsOfExperience?: string;
}) {
  const metrics: MetricItem[] = [
    {
      id: "certs",
      value: `${certificationCount}`,
      label: "Salesforce Certs",
      context: "Agentforce, OmniStudio & PD1",
      icon: "🏆",
      badge: "Validated",
      accentColor: "from-amber-500/20 to-amber-500/0 text-amber-500",
    },
    {
      id: "experience",
      value: yearsOfExperience,
      label: "Years Experience",
      context: "Telecom, Insurance & Banking",
      icon: "⚡",
      badge: "Enterprise",
      accentColor: "from-sky-500/20 to-sky-500/0 text-sky-500",
    },
    {
      id: "csat",
      value: "43%",
      label: "CSAT Increase",
      context: "Agentforce Telstra AI Agent",
      icon: "📈",
      badge: "Customer Impact",
      accentColor: "from-emerald-500/20 to-emerald-500/0 text-emerald-500",
    },
    {
      id: "data",
      value: "50,000+",
      label: "Records Migrated",
      context: "Unum OS Policy Architecture",
      icon: "💾",
      badge: "Data Governance",
      accentColor: "from-violet-500/20 to-violet-500/0 text-violet-500",
    },
    {
      id: "time",
      value: "30-45s",
      label: "Per-Case Time Saved",
      context: "~3-4 hrs saved daily across CSRs",
      icon: "⏱️",
      badge: "Automation ROI",
      accentColor: "from-teal-500/20 to-teal-500/0 text-teal-500",
    },
  ];

  return (
    <section className="relative px-4 pt-10 pb-4 sm:px-6 sm:pt-14 sm:pb-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Subtle mesh backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-r from-accent/5 via-violet-500/5 to-accent/5 blur-2xl"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {metrics.map((item, index) => (
            <Card
              key={item.id}
              className={`group relative flex flex-col justify-between overflow-hidden border-border/70 bg-surface/75 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lg hover:shadow-accent/5 dark:bg-surface/50 sm:p-5 ${
                index === 4 ? "col-span-2 md:col-span-1 lg:col-span-1" : ""
              }`}
            >
              {/* Subtle top edge gradient line */}
              <div
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.accentColor}`}
              />

              <div className="flex items-center justify-between gap-2">
                <span className="text-xl" role="img" aria-label={item.label}>
                  {item.icon}
                </span>
                <span className="rounded-full border border-border/80 bg-background/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {item.badge}
                </span>
              </div>

              <div className="mt-3">
                <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  <AnimatedCounter value={item.value} duration={1500} />
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/90">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-tight text-muted-foreground">
                  {item.context}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
