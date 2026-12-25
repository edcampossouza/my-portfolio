import { BsBraces, BsDatabase, BsHddNetwork, BsWindow } from "react-icons/bs";
import type { Content } from "@/content";
import { Section } from "./Section";

export function Services({ services }: { services: Content["services"] }) {
  const { api, web, data, infra } = services.items;
  const items = [
    { ...api, Icon: BsBraces },
    { ...web, Icon: BsWindow },
    { ...data, Icon: BsDatabase },
    { ...infra, Icon: BsHddNetwork },
  ];

  return (
    <Section id="services" title={services.title} text={services.text} tinted>
      <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {items.map(({ title, text, Icon }) => (
          <li key={title} className="flex gap-5">
            <Icon
              className="mt-1 h-6 w-6 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
