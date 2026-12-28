"use client";

import ReactMarkdown, { Components } from "react-markdown";
import { motion } from "framer-motion";
import ContactSocials from "@/components/ContactSocials";
import ScrollAnimation from "@/components/ScrollAnimation";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import { useLanguage } from "@/components/LanguageContext";

type ContentMap = {
  [key: string]: {
    en: string;
    id: string;
  };
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 }
};

const markdownComponents: Components = {
  // The section already renders its own title above the timeline.
  h1: () => null,
  p: ({ children }) => (
    <motion.p {...fadeInUp} className="mb-4">
      {children}
    </motion.p>
  ),
  h3: ({ children }) => (
    <motion.h3 {...fadeInUp} className="text-xl font-bold mt-8 mb-4">
      {children}
    </motion.h3>
  ),
  ul: ({ children }) => (
    <motion.ul {...fadeInUp} className="list-disc list-outside ml-6 mb-4">
      {children}
    </motion.ul>
  ),
  li: ({ children }) => (
    <motion.li className="mb-1">
      {children}
    </motion.li>
  ),
};

const homeComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-4xl sm:text-5xl break-words">{children}</h1>
  ),
};

const contactComponents: Components = {
  h1: ({ children }) => (
    <h2 className="text-3xl font-bold mt-0 mb-6">{children}</h2>
  ),
};

const techStackComponents: Components = {
  h1: ({ children }) => (
    <motion.h2 {...fadeInUp} className="text-3xl font-bold mt-0 mb-8 text-gray-900 dark:text-white">
      {children}
    </motion.h2>
  ),
  p: ({ children }) => (
    <motion.div {...fadeInUp} className="mb-4 mt-8">
      <span className="text-xl font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-4 py-1 rounded-full inline-block">
        {children}
      </span>
    </motion.div>
  ),
  ul: ({ children }) => (
    <motion.ul 
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1
          }
        }
      }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none pl-0 mb-8"
    >
      {children}
    </motion.ul>
  ),
  li: ({ children }) => (
    <motion.li 
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-gray-900 p-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-colors"
    >
      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 shrink-0" />
      <span className="text-gray-700 dark:text-gray-300 font-medium">{children}</span>
    </motion.li>
  ),
};

export default function ContentSwitcher({
  content,
}: {
  content: ContentMap;
}) {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-24">
      <section id="home" className="scroll-mt-24 min-h-[calc(100vh-8rem)] flex flex-col justify-center">
        <ScrollAnimation>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown components={homeComponents}>{content.home[language]}</ReactMarkdown>
          </div>
        </ScrollAnimation>
      </section>

      <section id="my-story" className="scroll-mt-24 pb-32">
        <ScrollAnimation>
          <h2 className="text-3xl font-bold mb-6">{t("myStoryTitle")}</h2>
        </ScrollAnimation>
        
        <Timeline />
        
        <div className="prose prose-lg dark:prose-invert max-w-none mt-12">
          <ReactMarkdown components={markdownComponents}>
            {content.story[language]}
          </ReactMarkdown>
        </div>
      </section>

      <section id="tech-stack" className="scroll-mt-24">
        <ScrollAnimation>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown components={techStackComponents}>
              {content.techStack[language]}
            </ReactMarkdown>
          </div>
        </ScrollAnimation>
      </section>

      <section id="projects" className="scroll-mt-24">
        <ScrollAnimation>
          <h2 className="text-3xl font-bold mb-10 text-center">{t("projects")}</h2>
        </ScrollAnimation>
        <Projects content={content.projects[language]} />
      </section>

      <section id="contact" className="scroll-mt-24 min-h-[calc(100vh-8rem)] flex flex-col justify-center">
        <ScrollAnimation>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown components={contactComponents}>{content.contact[language]}</ReactMarkdown>
          </div>
          <ContactSocials />
        </ScrollAnimation>
      </section>
    </div>
  );
}
