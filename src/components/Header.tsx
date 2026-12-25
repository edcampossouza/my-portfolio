import type { Content } from "@/content";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ nav }: { nav: Content["nav"] }) {
  const links = [
    ["#services", nav.services],
    ["#technology", nav.technology],
    ["#process", nav.process],
    ["#about", nav.about],
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas">
      <a
        href="#main"
        className="btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:px-4 focus:py-2"
      >
        {nav.skip}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex">
          <Logo />
        </a>
        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex gap-8 text-sm font-medium text-muted">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <LanguageSwitch />
          <ThemeToggle label={nav.toggleTheme} />
          <a href="#contact" className="btn-primary ml-2 px-4 py-2 text-sm">
            {nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
