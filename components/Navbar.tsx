"use client";

import Link from "next/link";
import { useState, useEffect, useSyncExternalStore } from "react";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useActiveSection } from "./ActiveSectionContext";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "next-themes";

const navItems = [
  { nameKey: "home", href: "#home" },
  { nameKey: "myStory", href: "#my-story" },
  { nameKey: "techStack", href: "#tech-stack" },
  { nameKey: "projects", href: "#projects" },
  { nameKey: "contact", href: "#contact" },
] as const;

const noopSubscribe = () => () => {};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, setActiveSection } = useActiveSection();
  const { language, setLanguage, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  // False while prerendering and hydrating, true afterwards.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const isDark = resolvedTheme === "dark";
    const newTheme = isDark ? "light" : "dark";

    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      setTheme(newTheme);
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 700,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      // Track whichever section crosses the middle of the viewport, so sections
      // taller than the screen are detected too.
      { rootMargin: "-50% 0px -50% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold tracking-tight">
              Yhepra
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors duration-200 ${
                    isActive
                      ? "border-black dark:border-white text-gray-900 dark:text-gray-100"
                      : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  {t(item.nameKey)}
                </Link>
              );
            })}

            {/* Toggles */}
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={() => setLanguage(language === "en" ? "id" : "en")}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50 font-medium flex items-center gap-1"
                aria-label="Toggle Language"
              >
                <Globe size={20} />
                <span>{language.toUpperCase()}</span>
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                aria-label="Toggle Theme"
              >
                {mounted && resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <div className="flex items-center space-x-2 mr-2">
               <button
                onClick={() => setLanguage(language === "en" ? "id" : "en")}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50 font-medium"
                aria-label="Toggle Language"
              >
                {language.toUpperCase()}
              </button>
               <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                aria-label="Toggle Theme"
              >
                {mounted && resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden border-b border-gray-200 dark:border-gray-800">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                    isActive
                      ? "bg-gray-50 dark:bg-gray-900 border-black dark:border-white text-gray-900 dark:text-gray-100"
                      : "border-transparent text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  {t(item.nameKey)}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
