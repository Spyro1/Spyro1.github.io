import type {
  FeaturedProjectId,
  LinkKind,
  Localized,
  OtherProjectId,
  SkillCategoryId,
} from "~/types/cv";

/** The CV is only available in English for now, so both languages link to it. */
const cvEn = "/cv/marton-szenes-cv-en.pdf";

/** Facts that are the same in every language. */
export const profile = {
  email: "szenes.marton.miklos@kszk.bme.hu",
  github: "https://github.com/Spyro1",
  linkedin: "https://www.linkedin.com/in/m%C3%A1rton-szenes-8032a433b/",
  university: "https://www.bme.hu",
  cv: { en: cvEn, hu: cvEn } satisfies Localized<string>,
  cvFileName: "Marton-Szenes-CV-EN.pdf",
  stats: { yearsCoding: "8+", usersServed: "10k+", projects: "10+" },
};

type ProjectLink = { kind: LinkKind; href: string };

/** `to: "present"` renders as "2026 - Present"; no `to` renders the single year. */
export type Period = { from: number; to?: number | "present" };

export type FeaturedProject = {
  id: FeaturedProjectId;
  period?: Period;
  /** Shown as a full-width card at the top of the list. */
  highlight?: boolean;
  /** CSS background behind the image where it doesn't fill its column (highlighted card on wide screens). */
  imageBackdrop?: string;
  image: string;
  techs: string[];
  links: ProjectLink[];
};

export type OtherProject = {
  id: OtherProjectId;
  techs: string[];
  links: ProjectLink[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "maxi",
    period: { from: 2026, to: "present" },
    highlight: true,
    image: "/images/projects/maxi.webp",
    imageBackdrop: "linear-gradient(to bottom, #e2edf9, #c7daf2)",
    techs: ["Python", "MCP", "Multi-agent-Workflow", "Azure DevOps", "SonarQube"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/MAXi" }],
  },
  {
    id: "kassza",
    period: { from: 2026, to: "present" },
    image: "/images/projects/kasszasch.webp",
    techs: ["React Native", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
    links: [{ kind: "gitlab", href: "https://git.sch.bme.hu/kszk/devteam/kasszasch" }],
  },
  {
    id: "levlista",
    period: { from: 2024, to: 2026 },
    image: "/images/projects/levlista-service.webp",
    techs: ["Python", "FastAPI", "Google Admin SDK", "MS Exchange", "Docker"],
    links: [{ kind: "live", href: "https://admin.sch.bme.hu/" }],
  },
  {
    id: "notification",
    period: { from: 2026 },
    image: "/images/projects/notification-service.webp",
    techs: ["Python", "FastAPI", "Gmail API", "Webhooks", "Docker"],
    links: [{ kind: "live", href: "https://admin.sch.bme.hu/" }],
  },
  {
    id: "belepteto",
    period: { from: 2026, to: "present" },
    image: "/images/projects/beleptetosch.webp",
    techs: ["React", "TypeScript", "Material UI", "Python", "Docker"],
    links: [{ kind: "live", href: "https://belepteto.sch.bme.hu/" }],
  },
  {
    id: "becskassza",
    period: { from: 2025, to: 2026 },
    image: "/images/projects/becskasszasch2.webp",
    techs: ["Python", "Flask", "Jinja", "PostgreSQL", "Bootstrap"],
    links: [
      { kind: "live", href: "https://becskassza.kszk.bme.hu/" },
      { kind: "gitlab", href: "https://git.sch.bme.hu/kszk/devteam/becskasszasch-2" },
    ],
  },
  {
    id: "sprinkle",
    image: "/images/projects/sprinkle-system.webp",
    techs: ["Arduino", "C++", "RTC", "TFT display", "Relays"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/SprinkleSystem" }],
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: "kareoq",
    techs: ["React", "TypeScript", "FastAPI"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/KareoQ" }],
  },
  {
    id: "gameOfLife",
    techs: ["Kotlin", "Compose Multiplatform"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/GameOfLife-kotlin" }],
  },
  {
    id: "vaultVader",
    techs: ["Java", "Swing"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/Vault-Vader" }],
  },
  {
    id: "basicLite",
    techs: ["C++", "CLI"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/Basic-Lite-Interpreter" }],
  },
  {
    id: "sokoban",
    techs: ["C", "Terminal"],
    links: [{ kind: "github", href: "https://github.com/Spyro1/Sokoban" }],
  },
  {
    id: "luxus",
    techs: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP"],
    links: [{ kind: "live", href: "https://luxusfinance.hu" }],
  },
];

export type SkillName = string | Localized<string>;

export const skills: Array<{ id: SkillCategoryId; items: SkillName[] }> = [
  { id: "languages", items: ["C#", "TypeScript", "Python", "SQL", "Kotlin", "Java", "C++", "C"] },
  {
    id: "backend",
    items: [
      "C# .NET",
      "ASP.NET Core Web API",
      "FastAPI",
      "Flask",
      "Entity Framework",
      "SQLAlchemy",
      "PostgreSQL",
      "REST API",
      { en: "Microservices", hu: "Mikroszolgáltatások" },
    ],
  },
  {
    id: "frontend",
    items: [
      "Angular",
      "React",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
      { en: "Responsive design", hu: "Reszponzív design" },
      "UI/UX",
    ],
  },
  {
    id: "devops",
    items: ["Docker", "Git", "GitHub", "GitLab", "Azure DevOps", "Jenkins", "CI/CD", "PowerShell", "Bash"],
  },
  {
    id: "ai",
    items: [
      "Claude Code",
      "GitHub Copilot",
      { en: "Agentic workflows", hu: "AI-ágensek a fejlesztésben" },
      { en: "AI code review", hu: "AI kódreview" },
    ],
  },
  {
    id: "spoken",
    items: [
      { en: "Hungarian (native)", hu: "Magyar (anyanyelv)" },
      { en: "English (C1)", hu: "Angol (C1)" },
    ],
  },
];
