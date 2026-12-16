import type { CvContent } from "~/types/cv";

export default {
  fullName: "Szenes Márton",
  meta: {
    title: "Szenes Márton | Full-stack szoftvermérnök",
    description:
      "Budapesti full-stack szoftvermérnök vagyok. Webes alkalmazásokat és backend szolgáltatásokat fejlesztek C# .NET-ben, Pythonban, Angularban és Reactben.",
    ogLocale: "hu_HU",
  },
  nav: {
    about: "rólam",
    experience: "tapasztalat",
    projects: "projektek",
    skills: "készségek",
    contact: "kapcsolat",
    menu: "Menü",
    language: "Nyelv",
  },
  hero: {
    eyebrow: "",
    role: "Full-stack fejlesztő",
    stackLabel: "Fő technológiák",
    description:
      "Az Evosoftnál C# .NET-tel és Angularral dolgozom, a BME-s diákközösségnek Pythonban és Reactben fejlesztek. Az egyik szolgáltatásomat élesben több mint 10 000-en használják.",
    status: "Tanulj | Építs | Fejlődj",
    contactCta: "Írj nekem",
    downloadCv: "Önéletrajz letöltése",
    cvLanguageNote: "(angol)",
    photoAlt: "Szenes Márton portréja",
  },
  quote: {
    text: "Először működjön, aztán legyen jó, aztán legyen gyors.",
    author: "Kent Beck",
  },
  about: {
    heading: "rólam",
    paragraphs: [
      "Mérnökinformatikát tanulok a BME-n, 2027 januárjában végzek. Mellette részmunkaidőben full-stack mérnök vagyok az Evosoftnál, ahol C# .NET-ben írok backendet és Angularban felületet ipari menedzsmentrendszerekhez.",
      "A hobbiprojektjeim nagy része a KSZK-ban született, 2024 óta vagyok a kör tagja. Több ott írt szolgáltatásom is élesben fut, a levelezőlista-kezelőt például több mint 10 000-en használják.",
      "Szeretem, ha egy feladat elejétől a végéig az enyém: az adatmodell, az API, a felület és a deploy is. Szívesebben mutatom meg, mit építettem és kik használják, mint hogy hány éve csinálom.",
    ],
    stats: {
      yearsCoding: "Év programozás",
      usersServed: "Felhasználó élesben",
      projects: "Megépített projekt",
    },
    studying: { label: "Jelenlegi tanulmányok", detail: "Mérnökinformatikus BSc, BME" },
    photoAlt: "Szenes Márton mosolyog, kockás ingben",
  },
  experience: {
    heading: "tapasztalat",
    items: [
      {
        period: "2025. jún. - jelenleg",
        title: "Full-stack szoftvermérnök",
        place: "Evosoft Hungary Kft. · Budapest",
        description:
          "Mikroszolgáltatásokra épülő ipari menedzsmentrendszeren dolgozom. C# .NET-ben írok backend szolgáltatásokat, Angularban fejlesztem a felületet, és karbantartok néhány régebbi WinForms-alkalmazást is. Automatizációs CI/CD pipeline-okkal is foglalkozom: PowerShell-szkriptek Jenkinsben, automatizálás GitLabon és Azure DevOpsban. Terveztem és építettem egy AI-ágenst is, ami automatikusan átnézi a pull requesteket.",
        tags: ["C# .NET", "Angular", "Mikroszolgáltatások", "CI/CD", "Azure DevOps", "AI-ágensek"],
      },
      {
        period: "2024. jún. - jelenleg",
        title: "Full-stack fejlesztő (szabadúszó, részmunkaidő)",
        place: "Szabadúszó · Budapest",
        description:
          "Egyedi webalkalmazásokat és szolgáltatásokat készítek ügyfeleknek, az első ötlettől az éles indulásig.",
        tags: ["Python", "C# .NET", "React", "Docker", "CI/CD"],
      },
      {
        period: "2024 - jelenleg",
        title: "DevTeam-vezető (2025 - 2026) és rendszergazda",
        place: "KSZK, Schönherz Kollégium · BME",
        description:
          "DevTeam-vezetőként megterveztem a projektjeink architektúráját, és összefogtam a rajtuk dolgozó fejlesztőket. Rendszergazda is vagyok. Többek között az AdminSCH levelezőlista- és értesítési szolgáltatását, a BeléptetőSCH frontendjét és a KasszaSCH-t is én írtam.",
        tags: ["Csapatvezetés", "Python FastAPI", "React TS", "Rendszerüzemeltetés"],
      },
    ],
  },
  education: {
    heading: "tanulmányok",
    items: [
      {
        period: "2023. szept. - 2027. jan. (várható)",
        title: "Mérnökinformatikus BSc",
        place: "Budapesti Műszaki és Gazdaságtudományi Egyetem (BME)",
        description:
          "2027 januárjában végzek. Az alábbi projektek többsége az egyetem mellett, a KSZK-ban készült.",
      },
    ],
  },
  projects: {
    heading: "projektek",
    moreHeading: "Kisebb projektek",
    highlightLabel: "Fejlesztés alatt",
    present: "jelenleg",
    screenshotAlt: (name) => `Képernyőkép: ${name}`,
    items: {
      maxi: {
        name: "MAXi",
        description:
          "A MAXi egy ágensalapú AI-rendszer, amely a tervezés előtt kutatja fel a fejlesztési feladatot, majd átfogó, szakaszokra és konkrét lépésekre bontott megvalósítási tervet készít. A különböző feladatokhoz specializált AI-eszközöket használ, így kevesebb tokent fogyaszt és gyorsabban dolgozik. A megvalósítás szakaszonként legfeljebb 10 fájlt érint, ezért a fejlesztő minden lépést át tud nézni, miközben a projekt végig buildelhető és a tesztek zöldek maradnak. Minden szakaszt ellenőriz a következő megkezdése előtt, így a kódminőség a teljes folyamat során megmarad. Az Azure DevOps work itemeket és a SonarQube-találatokat MCP-n keresztül olvassa, de commitolni, pusholni vagy deployolni magától soha nem fog.",
      },
      kassza: {
        name: "KasszaSCH",
        description:
          "Köröknek terveztem és fejlesztettem ezt az egyenleg- és tranzakciókezelő rendszert. A tagok belső egyenlegből vásárolnak a kör készletéből, a termékeket és az árakat pedig a körvezetők állítják be. Az egyenlegek automatikusan elszámolódnak, azt pedig, hogy ki mit tehet, szerepkörök döntik el. A BecskasszaSCH 2 utódja.",
      },
      levlista: {
        name: "Levelezőlista-kezelő",
        description:
          "Az AdminSCH egyik backend szolgáltatása, ami a Google Admin SDK-n és a Microsoft Exchange-en keresztül kezeli a levelezőlistákat. Élesben több mint 10 000-en használják.",
      },
      notification: {
        name: "Értesítési szolgáltatás",
        description:
          "Ez is AdminSCH-szolgáltatás: más projektek ezen keresztül küldenek e-mail- és webhook-értesítést a felhasználóknak, így nem kell saját megoldást írniuk. Minden projekt saját eseményeket, üzenetsablonokat és API-kulcsokat kap.",
      },
      belepteto: {
        name: "BeléptetőSCH",
        description:
          "A kollégium beléptetőrendszere. Egy 15 fős csapatban dolgozom rajta: a React TypeScript frontendet én építettem, és azóta is karbantartom.",
      },
      becskassza: {
        name: "BecskasszaSCH 2",
        description:
          "A KasszaSCH elődje: Flaskes webalkalmazás, amiben egy kör nyilvántartja a termékeit, a tranzakcióit és a tagjait. A körvezetőknek admin felület is jár hozzá.",
      },
      sprinkle: {
        name: "Automata öntözőrendszer",
        description:
          "Arduino-vezérlő kerti öntözőhöz. Relékkel kapcsolja a vizet, az időzítést egy RTC modul adja, beállítani pedig a TFT kijelzőn lehet. Van benne automata mód, menthető profilok és tesztmód is.",
      },
      kareoq: {
        name: "KareoQ",
        description: "Virtuális sor karaokeestekre: az énekesek feliratkoznak, és látják, mikor jönnek.",
      },
      gameOfLife: {
        name: "Game of Life",
        description: "Conway életjátéka interaktív asztali alkalmazásként.",
      },
      vaultVader: {
        name: "Vault Vader",
        description: "Jelszó- és jegyzetkezelő Java Swingben.",
      },
      basicLite: {
        name: "BASIC-Lite Interpreter",
        description: "Értelmező egy kis, BASIC-szerű nyelvhez, C++-ban írva.",
      },
      sokoban: {
        name: "Sokoban",
        description: "A klasszikus dobozt tologatós logikai játék terminálos változata, C-ben.",
      },
      luxus: {
        name: "Luxusfinance",
        description: "Reszponzív weboldal egy pénzügyi tanácsadónak, kapcsolatfelvételi űrlappal.",
      },
    },
    links: { live: "Élő", github: "GitHub", gitlab: "GitLab" },
  },
  skills: {
    heading: "készségek",
    categories: {
      languages: "Programozási nyelvek",
      backend: "Backend",
      frontend: "Frontend",
      devops: "DevOps és eszközök",
      ai: "AI-támogatott fejlesztés",
      spoken: "Beszélt nyelvek",
    },
  },
  interests: {
    heading: "érdeklődés",
    items: [
      {
        title: "Szoftver a közösségnek",
        description:
          "A KSZK a Schönherz Kollégium számítástechnikai köre. 2025 és 2026 között a DevTeamet vezettem, rendszergazdaként pedig ma is önkéntes vagyok. A kollégistáknak fejlesztünk és üzemeltetünk szolgáltatásokat, ilyen például az AdminSCH és a beléptetéshez használt BeléptetőSCH.",
      },
      {
        title: "AI a fejlesztésben",
        description:
          "Az Evosoftnál építettem egy AI-ágenst, ami átnézi a pull requesteket, a napi munkához pedig Claude Code-ot és GitHub Copilotot használok. A saját projektjeimen több ágensből álló rendszerekkel kísérletezem: ezek a nagyobb változtatásokat még kódírás előtt megtervezik.",
      },
      {
        title: "Zongora, karaoke, sci-fi",
        description:
          "Ha épp nem a számítógép billentyűzeténél ülök, akkor jó eséllyel a zongoráénál. Ha ott sem, akkor egy karaokeesten vagyok, vagy épp egy újabb sci-fi sorozat közepén tartok.",
      },
    ],
  },
  contact: {
    heading: "kapcsolat",
    title: "Beszéljünk",
    description:
      "Full-stack és backend pozíciók érdekelnek, és szabadúszó projektekre is nyitott vagyok. E-mailben érsz el a leggyorsabban, de LinkedInen is megtalálsz.",
    boxTitle: "Itt érsz el",
    photoAlt: "Szenes Márton nevet",
    bannerAlt: "Szenes Márton, full-stack fejlesztő: Python, React, C# .NET, Angular",
    linkedinCta: "Keress meg LinkedInen",
  },
  footer: {
    description: "Full-stack szoftvermérnök, Budapest.",
    links: "Linkek",
    copyright: (year) => `© Copyright ${year}. Készítette: Szenes Márton`,
  },
} satisfies CvContent;
