import { Badge } from "~/components/ui/badge";
import { ButtonLink } from "~/components/ui/button";
import { ArrowRightIcon } from "~/components/ui/icons";
import { featuredProjects, otherProjects, type Period } from "~/data/profile";
import { useContent } from "~/i18n";
import { cn } from "~/lib/utils";
import { Section } from "./section";

function formatPeriod(period: Period, present: string) {
  if (period.to === undefined || period.to === period.from) return String(period.from);
  return `${period.from} - ${period.to === "present" ? present : period.to}`;
}

export function Projects() {
  const { t } = useContent();

  return (
    <Section id="projects" title={t.projects.heading}>
      <ul className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => {
          const text = t.projects.items[project.id];
          const highlight = project.highlight === true;
          return (
            <li
              key={project.id}
              className={cn(
                "group flex flex-col border bg-surface transition-colors",
                highlight
                  ? "border-primary bg-linear-to-br from-primary-op to-surface to-60% shadow-[0_0_48px_-12px_rgb(255_197_47/0.35)] md:col-span-2 lg:flex-row"
                  : "border-line hover:border-primary/60",
              )}
            >
              <div
                className={cn(
                  "shrink-0 border-b",
                  highlight ? "border-primary/40 lg:flex lg:w-1/2 lg:items-center lg:border-r lg:border-b-0" : "border-line",
                )}
                style={highlight && project.imageBackdrop ? { background: project.imageBackdrop } : undefined}
              >
                <img
                  src={project.image}
                  alt={t.projects.screenshotAlt(text.name)}
                  loading={highlight ? "eager" : "lazy"}
                  decoding="async"
                  width={1280}
                  height={720}
                  className="aspect-video w-full bg-gray-op object-cover object-[left_top]"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <ul
                  className={cn(
                    "flex flex-wrap gap-x-3 gap-y-1 border-b px-4 py-2 text-xs font-medium tracking-wide uppercase",
                    highlight ? "border-primary/40 text-primary/90 lg:px-6" : "border-line text-gray",
                  )}
                >
                  {project.techs.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className={cn("flex flex-1 flex-col gap-3 p-4", highlight && "lg:gap-4 lg:p-6")}>
                  <div>
                    {highlight && (
                      <p className="mb-3">
                        <Badge tone="primary">{t.projects.highlightLabel}</Badge>
                      </p>
                    )}
                    {project.period && (
                      <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                        {formatPeriod(project.period, t.projects.present)}
                      </p>
                    )}
                    <h3 className={cn("mt-1 font-bold", highlight ? "text-3xl lg:text-4xl" : "text-2xl")}>
                      {text.name}
                    </h3>
                  </div>
                  <p className={cn("flex-1", highlight ? "text-white/85" : "text-gray")}>{text.description}</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <ButtonLink
                        key={link.href}
                        href={link.href}
                        variant={link.kind === "live" ? "primary" : "secondary"}
                      >
                        {t.projects.links[link.kind]}
                        <ArrowRightIcon className="size-4" />
                      </ButtonLink>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-20 mb-8 flex items-center gap-3 text-xl font-bold tracking-tight uppercase">
        <span className="square-marker" aria-hidden="true" />
        {t.projects.moreHeading}
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project) => {
          const text = t.projects.items[project.id];
          const link = project.links[0];
          return (
            <li key={project.id} className="flex flex-col gap-2 border border-line bg-surface p-5 transition-colors hover:border-primary/60">
              <h4 className="font-bold">{text.name}</h4>
              <p className="flex-1 text-sm text-gray">{text.description}</p>
              <p className="text-xs text-gray/80">{project.techs.join(" · ")}</p>
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-fit items-center gap-1.5 text-sm font-semibold text-primary uppercase transition-colors hover:text-white"
                >
                  {t.projects.links[link.kind]}
                  <ArrowRightIcon className="size-4" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
