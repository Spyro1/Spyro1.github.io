import { useContent } from "~/i18n";

export function Quote() {
  const { t } = useContent();

  return (
    <figure className="mx-auto max-w-3xl text-center">
      <span aria-hidden="true" className="block h-12 text-8xl leading-none font-extrabold text-primary">
        &ldquo;
      </span>
      <blockquote className="text-2xl leading-tight font-bold tracking-tight text-balance uppercase sm:text-4xl">
        {t.quote.text}
      </blockquote>
      <figcaption className="mt-6 text-sm font-medium tracking-[0.3em] text-gray uppercase">
        {t.quote.author}
      </figcaption>
    </figure>
  );
}
