import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Footer({ tagline }: { tagline: string }) {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. {tagline}.
        </p>
      </div>
    </footer>
  );
}
