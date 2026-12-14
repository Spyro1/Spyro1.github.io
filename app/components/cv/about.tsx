import { Portrait } from "~/components/ui/portrait";
import { profile } from "~/data/profile";
import { useContent } from "~/i18n";
import { cn } from "~/lib/utils";
import { Section } from "./section";

export function About() {
  const { t } = useContent();
  const stats = [
    { value: profile.stats.yearsCoding, label: t.about.stats.yearsCoding },
    { value: profile.stats.usersServed, label: t.about.stats.usersServed },
    { value: profile.stats.projects, label: t.about.stats.projects },
  ];

  return (
    <Section id="about" title={t.about.heading}>
      <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 text-gray">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="flex flex-col gap-4 self-start">
          <Portrait
            src="/images/about-me.webp"
            alt={t.about.photoAlt}
            width={472}
            height={492}
            className="mx-auto w-full max-w-64"
          />
          <dl className="mt-4 grid grid-cols-3 border border-line bg-surface">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  // Reversed so the value shows above its label; justify-end keeps
                  // values on one line even when a label wraps to two lines.
                  "flex flex-col-reverse items-center justify-end gap-1 px-2 py-4 text-center",
                  i > 0 && "border-l border-line",
                )}
              >
                <dt className="text-xs text-gray">{stat.label}</dt>
                <dd className="text-3xl font-extrabold text-primary">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center gap-3 border border-line bg-surface p-4">
            <span className="square-marker" />
            <div>
              <div className="text-xs font-medium tracking-[0.2em] text-gray uppercase">{t.about.studying.label}</div>
              <a
                href={profile.university}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold transition-colors hover:text-primary"
              >
                {t.about.studying.detail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
