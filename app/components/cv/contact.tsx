import { Card } from "~/components/ui/card";
import { GithubIcon, LinkedinIcon, MailIcon } from "~/components/ui/icons";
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
      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-8">
          <div className="max-w-xl">
            <h3 className="text-2xl font-medium">{t.contact.title}</h3>
            <p className="mt-4 text-gray">{t.contact.description}</p>
          </div>

          <Card title={t.contact.boxTitle} className="w-full sm:w-fit sm:min-w-80">
            <ul className="space-y-3">
              {rows.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-3 break-all transition-colors hover:text-white"
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="relative mx-auto w-[240px] max-w-[70%]">
          <img
            src="/images/contact-me.webp"
            alt={t.contact.photoAlt}
            width={560}
            height={999}
            loading="lazy"
            decoding="async"
            className="relative h-auto w-full border-b border-primary"
          />
        </div>
      </div>
    </Section>
  );
}
