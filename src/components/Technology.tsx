import Image from "next/image";
import type { Content } from "@/content";
import apache from "../../public/apache-icon.svg";
import docker from "../../public/docker-icon.svg";
import express from "../../public/express-icon.svg";
import java from "../../public/java-icon.svg";
import javascript from "../../public/javascript-icon.svg";
import mysql from "../../public/mysql2-icon.svg";
import nest from "../../public/nest-icon.svg";
import nginx from "../../public/nginx-icon.svg";
import postgres from "../../public/postgresql-icon.svg";
import prisma from "../../public/prisma-icon.svg";
import python from "../../public/python-icon.svg";
import spring from "../../public/springio-icon.svg";
import typescript from "../../public/typescript-icon.svg";
import { Section } from "./Section";

// `mono` marks black icons, which are inverted in the dark theme.
type Tool = { name: string; icon: any; mono?: boolean };

const tools: Record<keyof Content["technology"]["groups"], Tool[]> = {
  databases: [
    { name: "PostgreSQL", icon: postgres },
    { name: "MySQL", icon: mysql, mono: true },
    { name: "Prisma ORM", icon: prisma, mono: true },
  ],
  languages: [
    { name: "TypeScript", icon: typescript },
    { name: "JavaScript", icon: javascript },
    { name: "Java", icon: java },
    { name: "Python", icon: python },
  ],
  backend: [
    { name: "Express.js", icon: express, mono: true },
    { name: "NestJS", icon: nest },
    { name: "Spring Boot", icon: spring },
  ],
  infrastructure: [
    { name: "Docker", icon: docker },
    { name: "Nginx", icon: nginx },
    { name: "Apache", icon: apache },
  ],
};

export function Technology({
  technology,
}: {
  technology: Content["technology"];
}) {
  const groups = Object.keys(tools) as (keyof typeof tools)[];

  return (
    <Section id="technology" title={technology.title} text={technology.text}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group}>
            <h3 className="border-b border-line pb-3 font-semibold">
              {technology.groups[group]}
            </h3>
            <ul className="mt-4 space-y-4">
              {tools[group].map(({ name, icon, mono }) => (
                <li key={name} className="flex items-center gap-3 text-muted">
                  <Image
                    src={icon}
                    alt=""
                    className={`h-6 w-6 object-contain ${
                      mono ? "dark:invert" : ""
                    }`}
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
