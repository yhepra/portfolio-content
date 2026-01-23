"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "id";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    home: "Home",
    myStory: "My Story",
    techStack: "Tech Stack",
    projects: "Key Projects",
    contact: "Contact",
    howIWork: "How I Work",
    myStoryTitle: "My Story",
  },
  id: {
    home: "Beranda",
    myStory: "Cerita Saya",
    techStack: "Teknologi",
    projects: "Proyek Utama",
    contact: "Kontak",
    howIWork: "Cara Saya Bekerja",
    myStoryTitle: "Cerita Saya",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // Load language from localStorage if available
  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    // @ts-ignore
    let value: any = translations[language];
    for (const k of keys) {
      // @ts-ignore
      value = value?.[k];
    }
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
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
