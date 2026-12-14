import { Card } from "~/components/ui/card";
import { ArrowRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "~/components/ui/icons";
import { Portrait } from "~/components/ui/portrait";
import { profile } from "~/data/profile";
import { useContent } from "~/i18n";
import { Section } from "./section";

export function Contact() {
  const { t } = useContent();
  const rows = [
    { href: `mailto:${profile.email}`, label: profile.email, Icon: MailIcon },
    { href: profile.github, label: "github.com/Spyro1", Icon: GithubIcon },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ];

  return (
    <Section id="contact" title={t.contact.heading}>
      {/* The LinkedIn banner itself, linking to the profile it came from. */}
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group mb-16 block overflow-hidden border border-line bg-black transition-colors hover:border-primary/60"
      >
        <img
          src="/images/banner.webp"
          alt={t.contact.bannerAlt}
          width={1584}
          height={396}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
        <span className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-sm font-semibold tracking-wide uppercase">
          <span className="flex items-center gap-2">
            <LinkedinIcon className="size-4 text-primary" />
            {t.contact.linkedinCta}
          </span>
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>

      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-8">
          <div className="max-w-xl">
            <h3 className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">{t.contact.title}</h3>
            <p className="mt-4 text-gray">{t.contact.description}</p>
          </div>

          <Card title={t.contact.boxTitle} className="w-full sm:w-fit sm:min-w-80">
            <ul className="space-y-3">
              {rows.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-3 break-all text-white transition-colors hover:text-primary"
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Portrait
          src="/images/contact-me.webp"
          alt={t.contact.photoAlt}
          width={560}
          height={759}
          className="mx-auto w-[240px] max-w-[70%]"
        />
      </div>
    </Section>
  );
}
