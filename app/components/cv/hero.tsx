import { Fragment } from "react";
import { ButtonLink } from "~/components/ui/button";
import { DownloadIcon } from "~/components/ui/icons";
import { profile } from "~/data/profile";
import { useContent } from "~/i18n";

export function Hero() {
  const { lang, t } = useContent();

  return (
    <section id="top" className="grid items-center gap-12 md:grid-cols-2">
      <div>
        <p className="mb-4 flex items-center gap-3 text-sm text-gray">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          {t.hero.eyebrow}
        </p>
        {/* Smaller on very narrow phones so long words still fit on one line. */}
        <h1 className="text-[26px] leading-snug font-semibold text-balance min-[380px]:text-[32px] sm:text-[40px]">
          {t.hero.title.map((part, i) =>
            typeof part === "string" ? (
              part
            ) : (
              <span key={i} className="text-primary">
                {/* Keep each word whole so "Full-Stack" never breaks at its hyphen. */}
                {part.highlight.split(" ").map((word, j) => (
                  <Fragment key={j}>
                    {j > 0 && " "}
                    <span className="whitespace-nowrap">{word}</span>
                  </Fragment>
                ))}
              </span>
            ),
          )}
        </h1>
        <p className="my-8 text-gray">{t.hero.description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="#contact">{t.hero.contactCta}</ButtonLink>
          <ButtonLink href={profile.cv[lang]} download={profile.cvFileName} variant="secondary">
            <DownloadIcon className="size-4" />
            {t.hero.downloadCv}
          </ButtonLink>
          {t.hero.cvLanguageNote && (
            <span className="text-sm text-gray">{t.hero.cvLanguageNote}</span>
          )}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <img
          src="/images/logo.png"
          alt=""
          className="absolute top-[10%] left-0 w-1/2"
        />
        {/* Photo, status box and dots share one column so the box stays centred under the photo. */}
        <div className="relative ml-auto flex w-[260px] max-w-[72%] flex-col items-center">
          <img
            src="/images/hero-mentor.webp"
            alt={t.hero.photoAlt}
            width={485}
            height={914}
            fetchPriority="high"
            className="relative z-10 h-auto w-full border-b border-primary"
          />
          {/* On very narrow screens the box is wider than the photo: align it right so it grows left, not off-screen. */}
          <div className="relative z-20 -mt-px flex w-fit items-center self-end min-[400px]:self-center gap-2 border border-gray bg-background p-2 text-sm font-medium whitespace-nowrap text-gray sm:text-base">
            <span className="square-marker" />
            {t.hero.status}
          </div>        </div>
      </div>
    </section>
  );
}
