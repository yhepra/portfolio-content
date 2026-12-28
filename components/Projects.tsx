"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageContext";

type Project = {
  title: string;
  focus: string;
  description: string;
  techStack: string;
  image: string;
  company: string;
  link: string;
  featured: boolean;
};

// Each project is a "# Title" followed by "Key: value" lines.
function parseProjects(markdown: string): Project[] {
  return markdown
    .split(/^# /m)
    .filter((section) => section.trim())
    .map((section) => {
      const [title, ...lines] = section.split("\n");
      const field = (key: string) =>
        lines.find((line) => line.startsWith(`${key}:`))?.slice(key.length + 1).trim() ?? "";
      return {
        title: title.trim(),
        focus: field("Focus"),
        description: field("Description"),
        techStack: field("Tech Stack"),
        image: field("Image"),
        company: field("Company"),
        link: field("Link"),
        featured: field("Featured") === "yes",
      };
    });
}

const hostname = (link: string) => new URL(link).hostname.replace(/^www\./, "");
const sheetColors = ["bg-sheet-blue", "bg-sheet-pink", "bg-sheet-canary"];
const sheetClass = (index: number) =>
  `${sheetColors[index % sheetColors.length]} grid content-center items-center gap-8 p-6 sm:p-10 lg:gap-14 lg:p-14`;
const stackIndex = (index: number) => ({ "--i": index }) as CSSProperties;

export default function Projects({ content }: { content: string }) {
  const { t } = useLanguage();
  const projects = parseProjects(content);
  const featured = projects.filter((project) => project.featured);
  const byCompany = new Map<string, Project[]>();
  for (const project of projects.filter((p) => !p.featured)) {
    byCompany.set(project.company, [...(byCompany.get(project.company) ?? []), project]);
  }

  return (
    <div className="sheet-stack space-y-6">
      {featured.map((project, index) => (
        <article
          key={project.title}
          style={stackIndex(index)}
          className={`${sheetClass(index)} lg:grid-cols-[5fr_6fr]`}
        >
          <div>
            <h3 className="display text-[1.6rem] sm:text-4xl">{project.title}</h3>
            <p className="mt-3 text-lg font-semibold leading-snug">{project.focus}</p>
            <p className="mt-4 max-w-[60ch]">{project.description}</p>
            <p className="mt-4 text-sm text-ink-soft">
              {t("builtWith")} {project.techStack}
            </p>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-block">
              {t("open")} {hostname(project.link)}
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${t("screenshotOf")} ${project.title}`}
            width={1000}
            height={625}
            loading="lazy"
            className="order-first h-auto w-full lg:order-none"
          />
        </article>
      ))}

      {[...byCompany].map(([company, items], i) => {
        const index = featured.length + i;
        return (
          <article
            key={company}
            style={stackIndex(index)}
            className={`${sheetClass(index)} lg:grid-cols-[4fr_7fr]`}
          >
            <div>
              <h3 className="display text-[1.6rem] sm:text-4xl">{company}</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={items[0].image}
                alt=""
                width={500}
                height={500}
                loading="lazy"
                className="mt-6 aspect-[5/4] w-full max-w-sm bg-white object-cover"
              />
              <a href={items[0].link} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-block">
                {t("open")} {hostname(items[0].link)}
              </a>
            </div>
            <ul className="divide-y divide-ink/25">
              {items.map((project) => (
                <li key={project.title} className="py-5 first:pt-0 last:pb-0">
                  <h4 className="text-xl font-bold leading-snug">{project.title}</h4>
                  <p className="mt-2 max-w-[68ch] text-base">{project.description}</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    {t("builtWith")} {project.techStack}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
