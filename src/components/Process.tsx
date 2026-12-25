import type { Content } from "@/content";
import { Section } from "./Section";

export function Process({ process }: { process: Content["process"] }) {
  return (
    <Section id="process" title={process.title} tinted>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map(({ title, text }, index) => (
          <li key={title} className="border-t-2 border-accent pt-5">
            <h3 className="text-lg font-semibold">
              {index + 1}. {title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
