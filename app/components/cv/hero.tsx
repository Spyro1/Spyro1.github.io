import { ButtonLink } from "~/components/ui/button";
import { ArrowRightIcon, Dots, DownloadIcon, Wireframe } from "~/components/ui/icons";
import { Portrait } from "~/components/ui/portrait";
import { profile } from "~/data/profile";
import { useContent } from "~/i18n";

/** The four logos on the banner, in the same order. */
const stack = [
  { name: "Python", src: "/images/tech/python-original.svg" },
  { name: "React", src: "/images/tech/react-original.svg" },
  { name: "C# .NET", src: "/images/tech/csharp-original.svg" },
  { name: "Angular", src: "/images/tech/angular-original.svg" },
];

/**
 * Full-width opening section, laid out like the LinkedIn banner.
 * From `md` up it fills the screen below the 4rem header.
 */
export function Hero() {
  const { lang, t } = useContent();

  return (
    <section
      id="top"
      className="bg-fabric relative flex overflow-hidden border-b border-line md:min-h-[calc(100svh-4rem)]"
    >
      {/* Line art and dots in the same corners as on the banner, sized to stay clear of the text. */}
      <Wireframe className="pointer-events-none absolute -top-1 -left-4 hidden w-40 opacity-30 sm:block xl:w-60 xl:opacity-40" />
      <Wireframe
        variant="polyhedron"
        className="pointer-events-none absolute -right-8 -bottom-1 hidden w-[26rem] opacity-30 lg:block"
      />
      <Dots cols={10} rows={2} className="absolute top-8 right-[6%] hidden opacity-70 sm:block" />
      <Dots className="absolute bottom-8 left-4 opacity-70 sm:left-8" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-4 pt-14 pb-24 sm:pt-20 md:grid-cols-[1.2fr_1fr] md:gap-10 md:py-16">
        <div>
          {t.hero.eyebrow && (
            <p className="mb-3 text-sm font-medium tracking-[0.3em] text-gray uppercase">{t.hero.eyebrow}</p>
          )}
          {/* One word per line, like on the banner. Smaller on narrow phones so long names fit. */}
          <h1 className="text-[44px] leading-[0.95] font-extrabold tracking-tight uppercase min-[400px]:text-[56px] sm:text-7xl md:text-[clamp(56px,8.5vh,88px)]">
            {t.fullName.split(" ").map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </h1>
          <p className="label mt-5 text-lg sm:text-2xl">{t.hero.role}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 block w-fit text-sm break-all text-white/90 transition-colors hover:text-primary sm:text-lg"
          >
            {profile.email}
          </a>

          <p className="mt-6 max-w-xl text-gray md:mt-[clamp(1rem,3vh,2rem)]">{t.hero.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="#contact">
              {t.hero.contactCta}
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href={profile.cv[lang]} download={profile.cvFileName} variant="secondary">
              <DownloadIcon className="size-4" />
              {t.hero.downloadCv}
            </ButtonLink>
            {t.hero.cvLanguageNote && (
              <span className="text-sm text-gray">{t.hero.cvLanguageNote}</span>
            )}
          </div>

          <ul aria-label={t.hero.stackLabel} className="mt-10 flex flex-wrap gap-x-8 gap-y-4 md:mt-[clamp(1.5rem,5vh,3rem)]">
            {stack.map((tech) => (
              <li key={tech.name} className="flex flex-col items-center gap-2 text-sm font-medium">
                <img src={tech.src} alt="" width={40} height={40} className="size-10" />
                {tech.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Narrower on phones; on desktop also capped by screen height so it never overflows. */}
        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-sm md:max-w-[min(24rem,52vh)] xl:max-w-[min(28rem,56vh)]">
          <Portrait
            src="/images/hero-mentor.webp"
            alt={t.hero.photoAlt}
            width={485}
            height={652}
            priority
            className="ml-auto w-[76%]"
          >
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 border border-line bg-black px-3 py-2 text-xs font-semibold tracking-wide whitespace-nowrap uppercase sm:text-sm">
              <span className="square-marker" />
              {t.hero.status}
            </div>
          </Portrait>
          <img
            src="/images/logo.png"
            alt=""
            className="absolute top-[8%] -left-[4%] w-[46%] drop-shadow-[0_6px_24px_rgb(0_0_0/0.7)]"
          />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 hidden h-14 w-px bg-gradient-to-b from-transparent to-primary md:block"
      />
    </section>
  );
}
