import { useState } from "react";
import { CloseIcon, MenuIcon } from "~/components/ui/icons";
import { useActiveSection } from "~/hooks/use-active-section";
import { useContent } from "~/i18n";
import { cn } from "~/lib/utils";
import type { NavSectionId } from "~/types/cv";
import { LanguageSwitcher } from "./language-switcher";

const navIds: readonly NavSectionId[] = ["about", "experience", "projects", "skills", "contact"];

export function Header() {
  const { t } = useContent();
  const active = useActiveSection(navIds);
  const [open, setOpen] = useState(false);

  const links = navIds.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className={cn(
        "relative py-1 text-sm font-medium tracking-wide uppercase transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-primary after:transition-transform hover:text-white",
        active === id ? "text-white after:scale-x-100" : "text-gray after:scale-x-0",
      )}
    >
      {t.nav[id]}
    </a>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-black/85 backdrop-blur">
      {/* Fixed height: the hero uses it to fill exactly the rest of the screen. */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <a href="#top" className="flex items-center gap-3 font-bold tracking-wide whitespace-nowrap uppercase">
          <img src="/images/logo.png" alt="" className="size-7" />
          {t.fullName}
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links}
          <LanguageSwitcher />
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="p-1 text-gray hover:text-white"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="flex flex-col items-start gap-4 border-t border-line px-4 py-6 lg:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
