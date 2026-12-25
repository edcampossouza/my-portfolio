import Link from "next/link";
import { useRouter } from "next/router";

export function LanguageSwitch() {
  const { locale } = useRouter();
  const next =
    locale === "pt-BR"
      ? { locale: "en", short: "EN", label: "View this site in English" }
      : { locale: "pt-BR", short: "PT", label: "Ver este site em português" };

  return (
    <Link
      href="/"
      locale={next.locale}
      lang={next.locale}
      hrefLang={next.locale}
      aria-label={`${next.short}: ${next.label}`}
      title={next.label}
      // Next.js reads this cookie, so the choice wins over the browser language.
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${next.locale}; path=/; max-age=31536000; samesite=lax`;
      }}
      className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-semibold text-muted transition-colors hover:text-ink"
    >
      {next.short}
    </Link>
  );
}
