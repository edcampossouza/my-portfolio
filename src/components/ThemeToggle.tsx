import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

// The theme lives on <html> (set in _document before paint), so both icons are
// rendered and CSS picks one. That avoids a hydration mismatch.
export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:text-ink"
    >
      <BsMoonStarsFill className="dark:hidden" aria-hidden="true" />
      <BsSunFill className="hidden dark:block" aria-hidden="true" />
    </button>
  );
}
