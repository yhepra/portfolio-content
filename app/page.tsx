import fs from "fs";
import path from "path";
import ContentSwitcher from "@/components/ContentSwitcher";

async function getMarkdownContent(filename: string) {
  const filePath = path.join(process.cwd(), "content", filename);
  return await fs.promises.readFile(filePath, "utf8");
}

export default async function Home() {
  const homeEn = await getMarkdownContent("home-intro.en.md");
  const homeId = await getMarkdownContent("home-intro.id.md");
  
  const storyEn = await getMarkdownContent("my-story.en.md");
  const storyId = await getMarkdownContent("my-story.id.md");
  
  const techStackEn = await getMarkdownContent("tech-stack.en.md");
  const techStackId = await getMarkdownContent("tech-stack.id.md");

  const projectsEn = await getMarkdownContent("projects.en.md");
  const projectsId = await getMarkdownContent("projects.id.md");
  
  const contactEn = await getMarkdownContent("contact.en.md");
  const contactId = await getMarkdownContent("contact.id.md");

  const content = {
    home: { en: homeEn, id: homeId },
    story: { en: storyEn, id: storyId },
    techStack: { en: techStackEn, id: techStackId },
    projects: { en: projectsEn, id: projectsId },
    contact: { en: contactEn, id: contactId },
  };

  return <ContentSwitcher content={content} />;
}
