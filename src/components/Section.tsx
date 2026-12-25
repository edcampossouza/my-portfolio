import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  text?: string;
  tinted?: boolean;
  children: ReactNode;
};

export function Section({ id, title, text, tinted, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 border-t border-line py-16 sm:py-24 ${
        tinted ? "bg-surface" : ""
      }`}
    >
      <div className="container-page">
        <h2
          id={`${id}-title`}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
        {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
