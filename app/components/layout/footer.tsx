import { Dots } from "~/components/ui/icons";
import { profile } from "~/data/profile";
import { useContent } from "~/i18n";
import { SocialLinks } from "./social-links";

export function Footer() {
  const { t } = useContent();

  return (
    <footer className="bg-fabric relative overflow-hidden border-t border-line">
      <Dots className="absolute right-6 bottom-6 opacity-40" />
      <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 py-12 md:flex-row">
        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#top" className="flex items-center gap-3 font-bold tracking-wide uppercase">
              <img src="/images/logo.png" alt="" className="size-7" />
              {t.fullName}
            </a>
            <a href={`mailto:${profile.email}`} className="break-all text-gray transition-colors hover:text-primary">
              {profile.email}
            </a>
          </div>
          <p className="label mt-4 text-sm">{t.footer.description}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-[0.2em] text-gray uppercase">{t.footer.links}</h2>
          <SocialLinks withCv className="mt-2 -ml-1" />
        </div>
      </div>
      <p className="relative px-4 pb-8 text-center text-sm text-gray">
        {t.footer.copyright(new Date().getFullYear())}
      </p>
    </footer>
  );
}
