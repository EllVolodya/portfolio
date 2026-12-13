
import { useLanguage } from "./context/LanguageContext";
import type { Language } from "./context/LanguageContext";

const languages: { code: Language; label: string }[] = [
  { code: "ua", label: "UA" },
  { code: "en", label: "EN" },
  { code: "pl", label: "PL" },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      {languages.map((item) => (
        <button
          key={item.code}
          className={`language-option ${
            language === item.code ? "active" : ""
          }`}
          onClick={() => setLanguage(item.code)}
          aria-label={`Switch language to ${item.label}`}
          aria-pressed={language === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
