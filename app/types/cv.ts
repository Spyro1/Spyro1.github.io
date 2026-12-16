import type { Locale } from "~/i18n/config";

export type Localized<T> = Record<Locale, T>;

export type NavSectionId = "about" | "experience" | "projects" | "skills" | "contact";
export type SectionId = NavSectionId | "education" | "interests";
/** Projects shown as large cards with a screenshot. */
export type FeaturedProjectId =
  | "maxi"
  | "kassza"
  | "levlista"
  | "notification"
  | "belepteto"
  | "becskassza"
  | "sprinkle";
/** Smaller projects listed without a screenshot. */
export type OtherProjectId =
  | "kareoq"
  | "gameOfLife"
  | "vaultVader"
  | "basicLite"
  | "sokoban"
  | "luxus";
export type ProjectId = FeaturedProjectId | OtherProjectId;
export type SkillCategoryId = "languages" | "backend" | "frontend" | "devops" | "ai" | "spoken";
export type LinkKind = "live" | "github" | "gitlab";

type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
  /** Optional technology / role tags shown under the description. */
  tags?: string[];
};

/** Every translatable string on the page. `en.ts` and `hu.ts` must both satisfy this. */
export type CvContent = {
  fullName: string;
  meta: { title: string; description: string; ogLocale: string };
  nav: Record<NavSectionId, string> & { menu: string; language: string };
  hero: {
    /** Small line above the name. */
    eyebrow: string;
    /** Shown in the amber label under the name. */
    role: string;
    /** Accessible name of the tech logo list. */
    stackLabel: string;
    description: string;
    status: string;
    contactCta: string;
    downloadCv: string;
    /** Shown next to the CV link when the CV is not available in this language. */
    cvLanguageNote?: string;
    photoAlt: string;
  };
  quote: { text: string; author: string };
  about: {
    heading: string;
    paragraphs: string[];
    stats: { yearsCoding: string; usersServed: string; projects: string };
    studying: { label: string; detail: string };
    photoAlt: string;
  };
  experience: { heading: string; items: TimelineItem[] };
  education: { heading: string; items: TimelineItem[] };
  projects: {
    heading: string;
    moreHeading: string;
    /** Label on the highlighted project card. */
    highlightLabel: string;
    present: string;
    items: Record<ProjectId, { name: string; description: string }>;
    links: Record<LinkKind, string>;
    screenshotAlt: (name: string) => string;
  };
  skills: {
    heading: string;
    categories: Record<SkillCategoryId, string>;
  };
  interests: { heading: string; items: Array<{ title: string; description: string }> };
  contact: {
    heading: string;
    title: string;
    description: string;
    boxTitle: string;
    photoAlt: string;
    bannerAlt: string;
    linkedinCta: string;
  };
  footer: { description: string; links: string; copyright: (year: number) => string };
};
