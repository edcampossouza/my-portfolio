import { site } from "@/config/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight">
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-accent" />
        <path
          d="M9 8h14v4H9zM9 14h9v4H9zM9 20h14v4H9z"
          className="fill-on-accent"
        />
      </svg>
      {site.name}
    </span>
  );
}
