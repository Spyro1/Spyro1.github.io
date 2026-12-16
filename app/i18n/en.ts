import type { CvContent } from "~/types/cv";

export default {
  fullName: "Marton Szenes",
  meta: {
    title: "Marton Szenes | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer in Budapest. I build web apps and backend services with C# .NET, Python, Angular and React.",
    ogLocale: "en_US",
  },
  nav: {
    about: "about me",
    experience: "experience",
    projects: "projects",
    skills: "skills",
    contact: "contact",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    eyebrow: "",
    role: "Full-Stack Developer",
    stackLabel: "Main stack",
    description:
      "I write C# .NET and Angular at Evosoft, and Python and React for the student community at BME. One of my services has more than 10,000 users in production.",
    status: "Learn | Build | Succeed",
    contactCta: "Get in touch",
    downloadCv: "Download CV",
    photoAlt: "Portrait of Marton Szenes",
  },
  quote: {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  about: {
    heading: "about me",
    paragraphs: [
      "I'm a Computer Engineering student at the Budapest University of Technology and Economics (BME), graduating in January 2027. Alongside my studies I work part-time as a full-stack engineer at Evosoft, where I write C# .NET services and Angular features for industrial management software.",
      "Most of my side projects come from KSZK, the student IT group I've been part of since 2024. Several services I wrote there are in production, including a mailing list service with more than 10,000 users.",
      "I like owning a problem from start to finish: the data model, the API, the UI and the pipeline that deploys it. I'd rather show what I've built and who uses it than count years.",
    ],
    stats: {
      yearsCoding: "Years coding",
      usersServed: "Users in production",
      projects: "Projects built",
    },
    studying: { label: "Currently studying", detail: "Computer Engineering BSc, BME" },
    photoAlt: "Marton Szenes smiling, in a checked shirt",
  },
  experience: {
    heading: "experience",
    items: [
      {
        period: "Jun 2025 - Present",
        title: "Full-Stack Software Engineer",
        place: "Evosoft Hungary Kft. · Budapest",
        description:
          "I work on a microservice-based industrial management system. I write backend services in C# .NET and frontend features in Angular, and maintain legacy WinForms and WPF apps as well. I automate CI/CD pipelines too (PowerShell scripts on Jenkins, GitLab and Azure DevOps automations), and I designed and built an AI agent that reviews pull requests automatically.",
        tags: ["C# .NET", "Angular", "Microservices", "CI/CD", "Azure DevOps", "AI agents"],
      },
      {
        period: "Jun 2024 - Present",
        title: "Full-Stack Developer (freelance, part-time)",
        place: "Self-employed · Budapest",
        description:
          "I build custom web applications and services for clients and take them from the first idea to production.",
        tags: ["Python", "C# .NET", "React", "Docker", "CI/CD"],
      },
      {
        period: "2024 - Present",
        title: "DevTeam Leader (2025 - 2026) & System Administrator",
        place: "KSZK, Schönherz dormitory · BME",
        description:
          "As DevTeam leader I planned the architecture of our projects and coordinated the developers working on them. I'm also a volunteer system administrator. Among other things, I wrote the AdminSCH mailing list and notification services, the BeléptetőSCH frontend and KasszaSCH.",
        tags: ["Team leadership", "Python FastAPI", "React TS", "System administration"],
      },
    ],
  },
  education: {
    heading: "education",
    items: [
      {
        period: "Sep 2023 - Jan 2027 (expected)",
        title: "BSc in Computer Engineering",
        place: "Budapest University of Technology and Economics (BME)",
        description:
          "Graduating in January 2027. Most of the projects below came out of KSZK, alongside my studies.",
      },
    ],
  },
  projects: {
    heading: "projects",
    moreHeading: "Smaller projects",
    highlightLabel: "Under development",
    present: "Present",
    screenshotAlt: (name) => `Screenshot of ${name}`,
    items: {
      maxi: {
        name: "MAXi",
        description:
          "MAXi is an agentic AI system that researches a work request before planning, then creates a comprehensive implementation plan organized into stages and concrete steps. It uses specialized AI tools for different tasks to reduce token usage and work faster. Implementation is limited to 10 files per stage, so developers can review each increment while keeping the project buildable and its tests green throughout. Every stage is checked before the next begins, preserving code quality from start to finish. It reads Azure DevOps work items and SonarQube issues through MCP, but never commits, pushes or deploys on its own.",
      },
      kassza: {
        name: "KasszaSCH",
        description:
          "I designed and built this balance and transaction system for student groups. Members pay for items from their group's stock with an internal balance, and group leaders set the items and prices. Balances settle automatically, and role-based access control decides who can do what. It replaces BecskasszaSCH 2.",
      },
      levlista: {
        name: "Mailing List Manager",
        description:
          "A backend service in AdminSCH that manages mailing lists through the Google Admin SDK and Microsoft Exchange. More than 10,000 people use it in production.",
      },
      notification: {
        name: "Notification Service",
        description:
          "Another AdminSCH service. Other projects use it to send email and webhook notifications, so they don't have to build their own. Each project gets its own events, message templates and API keys.",
      },
      belepteto: {
        name: "BeléptetőSCH",
        description:
          "The dormitory's access control system. As part of a 15-person team, I built and maintain its React TypeScript frontend.",
      },
      becskassza: {
        name: "BecskasszaSCH 2",
        description:
          "The predecessor of KasszaSCH: a Flask web app where a student group keeps track of its items, transactions and members, with an admin dashboard for group leaders.",
      },
      sprinkle: {
        name: "Automatic Sprinkler System",
        description:
          "An Arduino controller for garden sprinklers. Relays switch the water on a schedule kept by a real-time clock, and you configure it on a TFT screen. It has an automatic mode, saved profiles and a test mode.",
      },
      kareoq: {
        name: "KareoQ",
        description: "A virtual queue for karaoke events: singers sign up and can see when it's their turn.",
      },
      gameOfLife: {
        name: "Game of Life",
        description: "Conway's Game of Life as an interactive desktop app.",
      },
      vaultVader: {
        name: "Vault Vader",
        description: "A password and note manager written in Java Swing.",
      },
      basicLite: {
        name: "BASIC-Lite Interpreter",
        description: "An interpreter for a small BASIC-like language, written in C++.",
      },
      sokoban: {
        name: "Sokoban",
        description: "The classic box-pushing puzzle, played in the terminal and written in C.",
      },
      luxus: {
        name: "Luxusfinance",
        description: "A responsive website for a financial advisor, with a contact form.",
      },
    },
    links: { live: "Live", github: "GitHub", gitlab: "GitLab" },
  },
  skills: {
    heading: "skills",
    categories: {
      languages: "Programming languages",
      backend: "Backend",
      frontend: "Frontend",
      devops: "DevOps & tools",
      ai: "AI-assisted development",
      spoken: "Spoken languages",
    },
  },
  interests: {
    heading: "interests",
    items: [
      {
        title: "Software for my community",
        description:
          "KSZK is the student IT group of BME's Schönherz dormitory. I led its DevTeam from 2025 to 2026 and still volunteer as a system administrator. We build and run services for the students who live there, such as AdminSCH and BeléptetőSCH, which handles door access.",
      },
      {
        title: "AI in the dev workflow",
        description:
          "At Evosoft I built an AI agent that reviews pull requests, and I use Claude Code and GitHub Copilot in my daily work. On my own projects I'm experimenting with multi-agent setups that plan larger changes before any code gets written.",
      },
      {
        title: "Piano, karaoke and sci-fi",
        description:
          "When I'm not at a computer keyboard, I'm usually at a piano. Otherwise you'll find me at a karaoke night or halfway through another sci-fi series.",
      },
    ],
  },
  contact: {
    heading: "contact",
    title: "Let's talk",
    description:
      "I'm open to full-stack and backend roles, and to freelance projects. Email is the quickest way to reach me, but you can also find me on LinkedIn.",
    boxTitle: "Reach me here",
    photoAlt: "Marton Szenes laughing",
    bannerAlt: "Marton Szenes, Full-Stack Developer: Python, React, C# .NET, Angular",
    linkedinCta: "Connect on LinkedIn",
  },
  footer: {
    description: "Full-stack software engineer in Budapest.",
    links: "Links",
    copyright: (year) => `© Copyright ${year}. Made by Marton Szenes`,
  },
} satisfies CvContent;
