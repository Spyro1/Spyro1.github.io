import { ButtonLink } from "~/components/ui/button";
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
            <li key={project.id} className="flex flex-col border border-gray">
              <img
                src={project.image}
                alt={t.projects.screenshotAlt(text.name)}
                loading="lazy"
                decoding="async"
                width={1280}
                height={720}
                className="aspect-video w-full border-b border-gray bg-gray-op object-cover object-[left_top]"
              />
              <ul className="flex flex-wrap gap-x-3 gap-y-1 border-b border-gray p-2 text-sm text-gray">
                {project.techs.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  {project.period && (
                    <p className="text-sm text-primary">
                      {formatPeriod(project.period, t.projects.present)}
                    </p>
                  )}
                  <h3 className="text-2xl font-medium">{text.name}</h3>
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
                    </ButtonLink>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-16 mb-6 text-2xl font-medium">
        <span className="text-primary">## </span>
        {t.projects.moreHeading}
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project) => {
          const text = t.projects.items[project.id];
          const link = project.links[0];
          return (
            <li key={project.id} className="flex flex-col gap-2 border border-gray p-4">
              <h4 className="font-semibold">{text.name}</h4>
              <p className="flex-1 text-sm text-gray">{text.description}</p>
              <p className="text-xs text-gray/80">{project.techs.join(" · ")}</p>
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-primary transition-colors hover:text-white"
                >
                  {t.projects.links[link.kind]}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
