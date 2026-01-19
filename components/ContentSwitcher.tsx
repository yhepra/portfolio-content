"use client";

import ReactMarkdown, { Components } from "react-markdown";
import { motion } from "framer-motion";
import ContactSocials from "@/components/ContactSocials";
import ScrollAnimation from "@/components/ScrollAnimation";
import Timeline from "@/components/Timeline";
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
            <ReactMarkdown>{content.home[language]}</ReactMarkdown>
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
            <ReactMarkdown>{content.techStack[language]}</ReactMarkdown>
          </div>
        </ScrollAnimation>
      </section>

      <section id="contact" className="scroll-mt-24 min-h-[calc(100vh-8rem)] flex flex-col justify-center">
        <ScrollAnimation>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown>{content.contact[language]}</ReactMarkdown>
          </div>
          <ContactSocials />
        </ScrollAnimation>
      </section>
    </div>
  );
}
