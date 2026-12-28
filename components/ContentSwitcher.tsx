"use client";

import ReactMarkdown, { Components } from "react-markdown";
import { Plus } from "lucide-react";
import ContactSocials from "@/components/ContactSocials";
import Payslip from "@/components/Payslip";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import { useLanguage } from "@/components/LanguageContext";

type ContentMap = {
  [key: string]: {
    en: string;
    id: string;
  };
};

const sectionTitle = "display text-4xl sm:text-5xl";

const homeComponents: Components = {
  h1: ({ children }) => (
    <h1 className="display text-[max(min(10vw,2.5rem),min(5.6vw,4.5rem))]">{children}</h1>
  ),
  p: ({ children }) => <p className="mt-5 max-w-[58ch] first-of-type:text-2xl first-of-type:font-semibold">{children}</p>,
};

const storyComponents: Components = {
  p: ({ children }) => <p className="max-w-[68ch] not-first:mt-4">{children}</p>,
};

// Categories sit in the first column, their items in the second.
const techStackComponents: Components = {
  h1: ({ children }) => <h2 className={`${sectionTitle} mb-8 sm:col-span-2`}>{children}</h2>,
  p: ({ children }) => (
    <h3 className="border-t border-line pt-5 text-xl [&_strong]:font-bold">{children}</h3>
  ),
  ul: ({ children }) => (
    <ul className="space-y-1 pt-2 pb-7 text-lg sm:border-t sm:border-line sm:pt-5">{children}</ul>
  ),
};

const contactComponents: Components = {
  h1: ({ children }) => <h2 className={sectionTitle}>{children}</h2>,
  p: ({ children }) => <p className="mt-4 max-w-[52ch] text-lg">{children}</p>,
};

// "# Title", an opening text, then one chapter per "## Heading".
function parseStory(markdown: string) {
  const [opening, ...chapters] = markdown.split(/^## /m);
  return {
    opening: opening.replace(/^# .*\n/, ""),
    chapters: chapters.map((chapter) => {
      const end = chapter.indexOf("\n");
      return { title: chapter.slice(0, end).trim(), body: chapter.slice(end) };
    }),
  };
}

export default function ContentSwitcher({ content }: { content: ContentMap }) {
  const { language, t } = useLanguage();
  const story = parseStory(content.story[language]);

  return (
    <div className="space-y-28 sm:space-y-36">
      <section
        id="home"
        className="scroll-mt-24 grid items-center gap-14 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[7fr_5fr] lg:gap-16"
      >
        <div>
          <ReactMarkdown components={homeComponents}>{content.home[language]}</ReactMarkdown>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#projects" className="bg-accent px-6 py-3 font-semibold text-on-accent hover:bg-ink hover:text-ground">
              {t("seeProjects")}
            </a>
            <a href="#contact" className="text-link">
              {t("contactMe")}
            </a>
          </div>
        </div>
        <Payslip />
      </section>

      <section id="projects" className="scroll-mt-24">
        <h2 className={`${sectionTitle} mb-10`}>{t("projects")}</h2>
        <Projects content={content.projects[language]} />
      </section>

      <section id="my-story" className="scroll-mt-24">
        <h2 className={`${sectionTitle} mb-6`}>{t("myStoryTitle")}</h2>
        <div className="text-lg">
          <ReactMarkdown components={storyComponents}>{story.opening}</ReactMarkdown>
        </div>

        <Timeline />

        <div className="border-b border-line">
          {story.chapters.map((chapter, index) => (
            <details key={index} className="story-chapter border-t border-line" open={index === 0}>
              <summary className="flex items-center justify-between gap-6 py-5 hover:text-accent">
                <h3 className="text-xl font-bold sm:text-2xl">{chapter.title}</h3>
                <Plus aria-hidden className="chapter-mark shrink-0" />
              </summary>
              <div className="pb-8">
                <ReactMarkdown components={storyComponents}>{chapter.body}</ReactMarkdown>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="scroll-mt-24 sm:grid sm:grid-cols-[2fr_5fr]">
        <ReactMarkdown components={techStackComponents}>{content.techStack[language]}</ReactMarkdown>
      </section>

      <section id="contact" className="scroll-mt-24 grid gap-10 bg-sheet p-6 sm:p-10 lg:grid-cols-[6fr_5fr] lg:items-center lg:p-14">
        <div>
          <ReactMarkdown components={contactComponents}>{content.contact[language]}</ReactMarkdown>
        </div>
        <ContactSocials />
      </section>
    </div>
  );
}
