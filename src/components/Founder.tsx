import Image from "next/image";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { BsFileEarmarkText } from "react-icons/bs";
import { site } from "@/config/site";
import type { Content } from "@/content";
import portrait from "../../public/ed.jpeg";
import { Section } from "./Section";

export function Founder({ founder }: { founder: Content["founder"] }) {
  const links = [
    { href: site.linkedin, label: "LinkedIn", Icon: AiFillLinkedin },
    { href: site.github, label: "GitHub", Icon: AiFillGithub },
    { href: site.resume, label: founder.resume, Icon: BsFileEarmarkText },
  ];

  return (
    <Section id="about" title={founder.title}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12">
        <Image
          src={portrait}
          alt={founder.photoAlt}
          sizes="224px"
          placeholder="blur"
          className="h-44 w-44 shrink-0 rounded-lg object-cover sm:h-56 sm:w-56"
        />
        <div className="max-w-2xl">
          <h3 className="text-xl font-semibold">{site.founder}</h3>
          <p className="mt-1 text-muted">{founder.role}</p>
          <p className="mt-5 text-lg leading-relaxed">{founder.text}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {links.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
