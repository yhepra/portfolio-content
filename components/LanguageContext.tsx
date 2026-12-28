"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Language = "en" | "id";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    home: "Home",
    myStory: "My Story",
    techStack: "Tech Stack",
    projects: "Key Projects",
    contact: "Contact",
    seeProjects: "See my projects",
    contactMe: "Contact me",
    builtWith: "Built with",
    open: "Open",
    screenshotOf: "Screenshot of",
    myStoryTitle: "My Story",
  },
  id: {
    home: "Beranda",
    myStory: "Cerita Saya",
    techStack: "Teknologi",
    projects: "Proyek Utama",
    contact: "Kontak",
    seeProjects: "Lihat proyek saya",
    contactMe: "Hubungi saya",
    builtWith: "Dibuat dengan",
    open: "Buka",
    screenshotOf: "Tampilan",
    myStoryTitle: "Cerita Saya",
  },
};

type TranslationKey = keyof typeof translations.en;

const STORAGE_KEY = "language";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSavedLanguage(): Language {
  return localStorage.getItem(STORAGE_KEY) === "id" ? "id" : "en";
}

function saveLanguage(lang: Language) {
  localStorage.setItem(STORAGE_KEY, lang);
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribe, getSavedLanguage, () => "en");

  // Keep <html lang> in sync for screen readers and browser translation.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: TranslationKey): string => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage: saveLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
