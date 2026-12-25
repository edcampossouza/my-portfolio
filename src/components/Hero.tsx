import type { Content } from "@/content";

export function Hero({ hero }: { hero: Content["hero"] }) {
  return (
    <section className="container-page py-20 sm:py-32">
      <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl sm:leading-[1.1]">
        {hero.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
        {hero.text}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#contact" className="btn-primary">
          {hero.primary}
        </a>
        <a href="#services" className="btn-secondary">
          {hero.secondary}
        </a>
      </div>
    </section>
  );
}
