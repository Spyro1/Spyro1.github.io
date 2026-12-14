import { ButtonLink } from "~/components/ui/button";
import { ArrowRightIcon } from "~/components/ui/icons";
import { featuredProjects, otherProjects, type Period } from "~/data/profile";
import { useContent } from "~/i18n";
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
          return (
            <li key={project.id} className="group flex flex-col border border-line bg-surface transition-colors hover:border-primary/60">
              <img
                src={project.image}
                alt={t.projects.screenshotAlt(text.name)}
                loading="lazy"
                decoding="async"
                width={1280}
                height={720}
                className="aspect-video w-full border-b border-line bg-gray-op object-cover object-[left_top]"
              />
              <ul className="flex flex-wrap gap-x-3 gap-y-1 border-b border-line px-4 py-2 text-xs font-medium tracking-wide text-gray uppercase">
                {project.techs.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  {project.period && (
                    <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                      {formatPeriod(project.period, t.projects.present)}
                    </p>
                  )}
                  <h3 className="mt-1 text-2xl font-bold">{text.name}</h3>
                </div>
                <p className="flex-1 text-gray">{text.description}</p>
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
