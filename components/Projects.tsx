"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import ScrollAnimation from "@/components/ScrollAnimation";

type Project = {
  title: string;
  focus: string;
  description: string;
  techStack: string[];
  image: string;
  company?: string;
  link?: string;
};

export default function Projects({ content }: { content: string }) {
  const { t } = useLanguage();

  // Parse markdown content manually since we have a specific structure
  const parseProjects = (markdown: string): Project[] => {
    const projects: Project[] = [];
    const sections = markdown.split("# ").filter(Boolean);

    sections.forEach((section) => {
      const lines = section.split("\n").filter(Boolean);
      const title = lines[0].trim();
      let focus = "";
      let description = "";
      let techStack: string[] = [];
      let image = "";
      let company = "";
      let link = "";

      lines.slice(1).forEach((line) => {
        if (line.startsWith("Focus:")) {
          focus = line.replace("Focus:", "").trim();
        } else if (line.startsWith("Description:")) {
          description = line.replace("Description:", "").trim();
        } else if (line.startsWith("Tech Stack:")) {
          techStack = line
            .replace("Tech Stack:", "")
            .split(",")
            .map((item) => item.trim());
        } else if (line.startsWith("Image:")) {
          image = line.replace("Image:", "").trim();
        } else if (line.startsWith("Company:")) {
          company = line.replace("Company:", "").trim();
        } else if (line.startsWith("Link:")) {
          link = line.replace("Link:", "").trim();
        }
      });

      if (title) {
        projects.push({ title, focus, description, techStack, image, company, link });
      }
    });

    return projects;
  };

  const projects = parseProjects(content);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <ScrollAnimation key={index} delay={index * 0.1}>
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-800 h-full flex flex-col"
          >
            <div className="h-48 overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{project.focus}</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              </h3>
              
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {project.focus}
                </span>
                {project.company && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                    <span>@</span>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors underline decoration-dotted"
                    >
                      {project.company}
                    </a>
                  </div>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </ScrollAnimation>
      ))}
    </div>
  );
}
