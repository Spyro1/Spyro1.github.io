import type { ReactNode } from "react";
import type { SectionId } from "~/types/cv";

type SectionProps = {
  id: SectionId;
  title: string;
  children: ReactNode;
};

/** Page section with a bold uppercase heading and an amber bar. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="heading mb-12">
        {title}
      </h2>
      {children}
    </section>
  );
}
