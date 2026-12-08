import { AnimatedCounter } from "@/src/components/ui/AnimatedCounter";
import { Card } from "@/src/components/ui/Card";
import { ExternalLink } from "@/src/components/ui/ExternalLink";
import { TagList } from "@/src/components/ui/TagList";
import type { Project } from "@/src/types/portfolio";

function parseKpi(text: string): { metric: string } | null {
  const match = text.match(
    /(\b\d+(?:\.\d+)?%|\b\d[\d,]*\+(?:\s*(?:records|users|service lines))?|\b\d+\s*(?:to|–|-)\s*\d+\s*(?:seconds|s|min|mins|hours|hrs|days)\b)/i,
  );
  if (match) {
    return { metric: match[0].trim() };
  }
  return null;
}

export function ProjectCard({
  project,
  detailed = false,
}: {
  project: Project;
  detailed?: boolean;
}) {
  const visibleAchievements = detailed
    ? project.achievements
    : project.achievements.slice(0, 3);
  const visibleResponsibilities = detailed
    ? project.responsibilities
    : project.responsibilities.slice(0, 3);

  return (
    <Card className="group flex h-full flex-col gap-5 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl hover:shadow-accent/10">
      {/* Unboxed typographic metadata kicker */}
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          {project.client ? (
            <>
              <span>{project.client}</span>
              <span aria-hidden="true" className="text-muted-foreground/50">
                ·
              </span>
            </>
          ) : null}
          <span>{project.domain}</span>
          <span aria-hidden="true" className="text-muted-foreground/50">
            ·
          </span>
          <span className="font-medium normal-case tracking-normal text-muted-foreground">
            {project.role}
          </span>
        </div>

        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
      </div>

      <div className="flex flex-1 flex-col gap-5">
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Business Context
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            {project.overview}
          </p>
        </div>

        <div className="rounded-xl border border-border/80 bg-surface-muted/35 p-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Impact &amp; Outcomes
          </p>
          <div className="divide-y divide-border/60">
            {visibleAchievements.map((achievement) => {
              const kpi = parseKpi(achievement);
              if (kpi) {
                return (
                  <div
                    key={achievement}
                    className="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-xs font-medium leading-5 text-foreground">
                      {achievement}
                    </span>
                    <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-accent">
                      <AnimatedCounter value={kpi.metric} />
                    </span>
                  </div>
                );
              }
              return (
                <div
                  key={achievement}
                  className="flex gap-2.5 py-2.5 text-xs leading-5 text-muted-foreground first:pt-0 last:pb-0"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span>{achievement}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Delivery Scope
          </p>
          <ul className="grid gap-2 text-sm text-muted-foreground">
            {visibleResponsibilities.map((responsibility) => (
              <li key={responsibility} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.features && detailed ? (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Features
          </p>
          <TagList items={project.features} />
        </div>
      ) : null}

      {project.links ? (
        <div className="flex flex-wrap gap-4 pt-1">
          {project.links.map((link) => (
            <ExternalLink href={link.url} key={link.url}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      ) : null}

      <div className="mt-auto grid gap-2.5 border-t border-border/60 pt-4">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
          Tech Stack
        </p>
        <TagList items={project.technologies} limit={detailed ? undefined : 6} />
      </div>
    </Card>
  );
}
