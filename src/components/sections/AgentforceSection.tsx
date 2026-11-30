import { AgentforceStudioShowcase } from "@/src/components/portfolio/AgentforceStudioShowcase";
import { ProjectCard } from "@/src/components/portfolio/ProjectCard";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { TagList } from "@/src/components/ui/TagList";
import type { Project, Skills } from "@/src/types/portfolio";

function pickExisting(items: string[], names: string[]) {
  return names.filter((name) => items.includes(name));
}

export function AgentforceSection({
  skills,
  aiProjects,
  project,
}: {
  skills: Skills;
  aiProjects?: Project[];
  project?: Project;
}) {
  const displayedProjects =
    aiProjects && aiProjects.length > 0
      ? aiProjects
      : project
      ? [project]
      : [];

  const aiSkills = pickExisting(skills.ai, [
    "Agentforce",
    "Agentforce Actions",
    "Einstein Vector Search",
    "Retrieval-Augmented Generation",
    "Prompt Defense",
    "AI Agent Design",
    "Prompt Engineering",
  ]);

  const allTechs = displayedProjects.flatMap((p) => p.technologies);
  const projectTechnologies = pickExisting(allTechs, [
    "Agentforce",
    "Agentforce Studio",
    "Invocable Apex",
    "Einstein Vector Search",
    "Dynamic SOQL",
    "OTP Authentication",
    "Salesforce AI",
    "SOMA Architecture",
  ]);

  const focusAreas = Array.from(new Set([...aiSkills, ...projectTechnologies]));

  return (
    <section
      className="relative overflow-hidden border-y border-border bg-surface-muted/40 px-4 py-20 sm:px-6 lg:px-8"
      id="agentforce"
    >
      {/* Ambient Aurora Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-mesh aurora-mesh-2 -right-16 -top-16 h-80 w-80 opacity-35 dark:opacity-45" />
        <div className="aurora-mesh aurora-mesh-1 -bottom-20 -left-16 h-80 w-80 opacity-30 dark:opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shadow-sm shadow-emerald-500/10 w-fit">
            <span className="relative flex h-2 w-2">
              <span className="agent-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Agentforce Studio Architecture • SOMA Engine
          </div>

          <SectionHeader
            description="Explore real-world enterprise Agentforce solutions delivered across Telecom and Banking — demonstrating Topics configuration, Invocable Apex actions, Einstein Trust Layer guardrails, and CSR governance thresholds."
            eyebrow="Agentforce & AI Architecture"
            title="Enterprise Agentic AI on Salesforce."
          />

          <div className="mt-2">
            <TagList items={focusAreas} />
          </div>
        </div>

        {/* Interactive Solution Studio Showcase */}
        <AgentforceStudioShowcase />

        {/* Bottom: Featured AI Projects Grid */}
        {displayedProjects.length > 0 ? (
          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent">
                  AI Solution Implementations
                </p>
                <h3 className="mt-1 text-xl font-semibold text-foreground">
                  Featured Open-Source & Enterprise AI Projects
                </h3>
              </div>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                {displayedProjects.length} AI Solutions Available
              </span>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {displayedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} detailed />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
