
import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "ua" | "en" | "pl";

const translations = {
  ua: {
    projects: "Проєкти",
    tech: "Технології",
    contact: "Контакти",
    heroTitle: "Привіт, я ElVolodya",
    heroDescription: "Розробник програмного забезпечення та творець цифрових проєктів.",
    viewProjects: "Мої проєкти",
    contactMe: "Зв'язатися",
  },
  en: {
    projects: "Projects",
    tech: "Tech",
    contact: "Contact",
    heroTitle: "Hello, I'm ElVolodya",
    heroDescription: "Software developer and creator of digital projects.",
    viewProjects: "My projects",
    contactMe: "Contact me",
  },
  pl: {
    projects: "Projekty",
    tech: "Technologie",
    contact: "Kontakt",
    heroTitle: "Cześć, jestem ElVolodya",
    heroDescription: "Programista i twórca projektów cyfrowych.",
    viewProjects: "Moje projekty",
    contactMe: "Skontaktuj się",
  },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof translations.ua;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("portfolio-language");
    return saved === "ua" || saved === "en" || saved === "pl"
      ? saved
      : "ua";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio-language", lang);
  };

  useEffect(() => {
    document.documentElement.lang =
      language === "ua" ? "uk" : language;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};
