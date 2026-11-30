"use client";

import { useState } from "react";
import { CertificationCard } from "@/src/components/portfolio/CertificationCard";
import { Button } from "@/src/components/ui/Button";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { cn } from "@/src/lib/utils";
import type { Certification } from "@/src/types/portfolio";

export function CertificationsSection({
  certifications,
  groupedCertifications,
  featured = false,
  headingLevel = "h2",
  trailheadUrl = "https://www.salesforce.com/trailblazer/prathameshkunjeer",
}: {
  certifications?: Certification[];
  groupedCertifications?: Record<string, Certification[]>;
  featured?: boolean;
  headingLevel?: "h1" | "h2";
  trailheadUrl?: string;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const allCertifications: Certification[] = groupedCertifications
    ? Object.values(groupedCertifications).flat()
    : certifications ?? [];

  // Compute counts per category
  const categoryCounts = allCertifications.reduce<Record<string, number>>(
    (acc, cert) => {
      acc[cert.category] = (acc[cert.category] || 0) + 1;
      return acc;
    },
    {}
  );

  const filterTabs = [
    {
      id: "All",
      label: "All Credentials",
      icon: "🏆",
      count: allCertifications.length,
    },
    {
      id: "AI",
      label: "AI & Agentforce",
      icon: "🤖",
      count: categoryCounts["AI"] || 0,
    },
    {
      id: "Consultant",
      label: "Consultant",
      icon: "🔷",
      count: categoryCounts["Consultant"] || 0,
    },
    {
      id: "Developer",
      label: "Developer",
      icon: "⚡",
      count: categoryCounts["Developer"] || 0,
    },
    {
      id: "Administration",
      label: "Administration",
      icon: "⚙️",
      count: categoryCounts["Administration"] || 0,
    },
  ];

  const filteredCertifications =
    activeCategory === "All"
      ? allCertifications
      : allCertifications.filter((cert) => cert.category === activeCategory);

  return (
    <section
      className="border-y border-border bg-surface-muted/40 px-4 py-20 sm:px-6 lg:px-8"
      id="certifications"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            description="Salesforce certifications across administration, development, consulting, OmniStudio, Service Cloud, JavaScript, and Agentforce."
            eyebrow="Certifications & Trailhead"
            level={headingLevel}
            title="Credentials aligned with enterprise Salesforce delivery."
          />
          {featured ? (
            <Button href="/certifications" variant="secondary">
              Review All Credentials
            </Button>
          ) : null}
        </div>

        {/* Trailblazer Official Verification Banner */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/25 bg-surface/85 p-4 shadow-lg shadow-accent/5 backdrop-blur-xl dark:border-white/10 dark:bg-surface/70">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-foreground">
                  Official Salesforce Trailblazer Profile
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified Credentials
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                All {allCertifications.length} credentials verified via Trailhead & Webassessor • Ranger Rank
              </p>
            </div>
          </div>

          <a
            href={trailheadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-accent-foreground shadow-md shadow-accent/20 transition hover:bg-accent-strong active:scale-95"
          >
            <span>Verify on Trailblazer</span>
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-border/80 pb-4">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Filter:
          </span>
          {filterTabs.map((tab) => {
            const isActive = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
                  isActive
                    ? "border-accent bg-accent text-accent-foreground shadow-md shadow-accent/20"
                    : "border-border/80 bg-surface text-muted-foreground hover:border-accent/40 hover:text-foreground"
                )}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    isActive
                      ? "bg-accent-foreground/20 text-accent-foreground"
                      : "bg-surface-muted text-muted-foreground"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Certifications Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCertifications.map((certification) => (
            <CertificationCard
              certification={certification}
              key={certification.name}
              trailheadUrl={trailheadUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
