
import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const roles = [
  "Software Developer",
  "Launcher Developer",
  "Systems / Infrastructure",
  "Web & API",
];

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  platform: string;
  stage: string;
  technologies: string[];
  screenshots: string[];
  overview: string;
  features: string[];
  architecture: string;
};

const projects: Project[] = [
  {
    id: "furexa-launcher",
    title: "Furexa Launcher",
    category: "Desktop Application",
    description:
      "A custom game launcher with download management, automatic updates and a modern desktop interface.",
    platform: "Windows",
    stage: "In Development",
    technologies: ["C++", "Qt", "QML", "CMake", "MinGW"],
    screenshots: [
      "/projects/furexa-launcher/1.webp",
      "/projects/furexa-launcher/2.webp",
      "/projects/furexa-launcher/3.webp",
    ],
    overview:
      "Furexa Launcher is a desktop application designed to provide a centralized environment for managing and launching games. The project focuses on performance, usability and a modern interface.",
    features: [
      "Modern desktop interface",
      "Game download management",
      "Automatic update system",
      "Application settings",
      "Game library management",
    ],
    architecture:
      "The application is built using C++ and Qt Quick. QML handles the user interface, while C++ provides the application logic and system integration.",
  },
  {
    id: "nextgen-forum",
    title: "NextGen Forum",
    category: "Web Development",
    description:
      "A custom forum platform with authentication, categories, topics and a dedicated backend API.",
    platform: "Web",
    stage: "In Development",
    technologies: ["Next.js", "React", "Tailwind CSS", "Go", "PostgreSQL"],
    screenshots: [
      "/projects/nextgen-forum/1.webp",
      "/projects/nextgen-forum/2.webp",
      "/projects/nextgen-forum/3.webp",
    ],
    overview:
      "NextGen Forum is a web-based community platform with a custom backend and frontend. Its architecture is designed to support user accounts, forum categories and discussions.",
    features: [
      "User authentication",
      "Forum categories",
      "Subforums and topics",
      "REST API",
      "PostgreSQL database",
    ],
    architecture:
      "The frontend uses Next.js, React and Tailwind CSS. The backend is developed in Go using Gin, with PostgreSQL for data storage.",
  },
  {
    id: "updateprice",
    title: "UpdatePrice",
    category: "Desktop Application",
    description:
      "A desktop application for product management and price updates with an integrated API service.",
    platform: "Windows",
    stage: "Development",
    technologies: ["Java", "JavaFX", "Maven"],
    screenshots: [
      "/projects/updateprice/1.webp",
      "/projects/updateprice/2.webp",
    ],
    overview:
      "UpdatePrice is a desktop application developed to simplify working with product data and price updates.",
    features: [
      "Product data management",
      "API integration",
      "Dashboard interface",
      "Background data processing",
    ],
    architecture:
      "The application uses JavaFX for its desktop interface and Java for application logic and API communication.",
  },
  {
    id: "flamex-engine",
    title: "FlameX Engine",
    category: "Game Development",
    description:
      "An ambitious project focused on developing a custom game engine and development environment.",
    platform: "Windows / PC",
    stage: "Early Development",
    technologies: ["C++", "Game Engine", "Wren"],
    screenshots: [
      "/projects/flamex-engine/1.webp",
      "/projects/flamex-engine/2.webp",
    ],
    overview:
      "FlameX Engine is a long-term project aimed at building a custom game development ecosystem with its own editor, runtime and scripting integration.",
    features: [
      "Custom engine architecture",
      "Editor development",
      "Audio runtime",
      "Wren scripting integration",
    ],
    architecture:
      "The project is focused on designing a modular engine architecture, with separate runtime systems and development tools.",
  },
  {
    id: "nextgen-rp",
    title: "NextGen RP",
    category: "Game Development",
    description:
      "A multiplayer roleplay game project with its own gameplay systems and supporting infrastructure.",
    platform: "PC",
    stage: "In Development",
    technologies: ["Game Development", "Server Systems"],
    screenshots: [
      "/projects/nextgen-rp/1.webp",
      "/projects/nextgen-rp/2.webp",
    ],
    overview:
      "NextGen RP is a game project focused on creating a multiplayer roleplay experience with custom gameplay systems.",
    features: [
      "Roleplay gameplay concept",
      "Custom game systems",
      "Multiplayer infrastructure",
    ],
    architecture:
      "The project combines game development with server-side systems and supporting infrastructure.",
  },
];


type Language = "ua" | "en" | "pl";

const translations = {
  ua: {
    navProjects: "Проєкти", navTech: "Технології", navContact: "Контакти",
    viewGithub: "Переглянути GitHub",
    projectsTitle: "Проєкти",
    projectsSubtitle: "Вибрані проєкти, застосунки та розробки.",
    platform: "Платформа", developmentStage: "Етап розробки",
    documentation: "Документація проєкту",
    previous: "Попередній скриншот", next: "Наступний скриншот",
    overview: "Огляд", features: "Можливості", technologies: "Технології",
    architecture: "Архітектура", contents: "ЗМІСТ",
    introduction: "01 / ВСТУП", capabilities: "02 / МОЖЛИВОСТІ",
    techStack: "03 / ТЕХНОЛОГІЇ", technicalDetails: "04 / ТЕХНІЧНІ ДЕТАЛІ",
    techTitle: "Технології", contactTitle: "Контакти",
    email: "Електронна пошта", github: "GitHub",
    footer: "Розробник програмного забезпечення",
    stages: {
      "In Development": "У розробці",
      "Development": "Розробка",
      "Early Development": "Рання стадія розробки"
    },
    platforms: { "Windows": "Windows", "Web": "Веб", "Windows / PC": "Windows / ПК", "PC": "ПК" },
    categories: { "Desktop Application": "Десктопний застосунок", "Web Development": "Веброзробка", "Game Development": "Розробка ігор" },
    roles: ["Розробник програмного забезпечення", "Розробник лаунчерів", "Системи та інфраструктура", "Веб і API"],
    projects: {
      "furexa-launcher": {
        description: "Власний ігровий лаунчер із керуванням завантаженнями, автоматичними оновленнями та сучасним інтерфейсом.",
        overview: "Furexa Launcher — десктопний застосунок для централізованого керування і запуску ігор. Основна увага приділяється продуктивності, зручності та сучасному інтерфейсу.",
        features: ["Сучасний десктопний інтерфейс", "Керування завантаженням ігор", "Система автоматичних оновлень", "Налаштування застосунку", "Керування бібліотекою ігор"],
        architecture: "Застосунок створюється на C++ і Qt Quick. QML відповідає за інтерфейс, а C++ — за логіку застосунку та інтеграцію із системою."
      },
      "nextgen-forum": {
        description: "Власна форумна платформа з авторизацією, категоріями, темами та окремим backend API.",
        overview: "NextGen Forum — вебплатформа спільноти з власними frontend і backend. Архітектура передбачає облікові записи користувачів, категорії форуму та обговорення.",
        features: ["Автентифікація користувачів", "Категорії форуму", "Підфоруми та теми", "REST API", "База даних PostgreSQL"],
        architecture: "Frontend використовує Next.js, React і Tailwind CSS. Backend розробляється мовою Go з використанням Gin, а для зберігання даних використовується PostgreSQL."
      },
      "updateprice": {
        description: "Десктопний застосунок для керування товарами та оновлення цін з інтегрованим API-сервісом.",
        overview: "UpdatePrice — десктопний застосунок, створений для спрощення роботи з даними товарів та оновленням цін.",
        features: ["Керування даними товарів", "Інтеграція з API", "Інтерфейс панелі керування", "Фонова обробка даних"],
        architecture: "Застосунок використовує JavaFX для графічного інтерфейсу, а Java — для логіки програми та взаємодії з API."
      },
      "flamex-engine": {
        description: "Амбітний проєкт зі створення власного ігрового рушія та середовища розробки.",
        overview: "FlameX Engine — довгостроковий проєкт зі створення власної екосистеми розробки ігор із редактором, runtime та інтеграцією скриптової мови.",
        features: ["Архітектура власного рушія", "Розробка редактора", "Аудіосистема runtime", "Інтеграція скриптової мови Wren"],
        architecture: "Проєкт зосереджений на розробці модульної архітектури рушія з окремими runtime-системами та інструментами розробки."
      },
      "nextgen-rp": {
        description: "Мультиплеєрний roleplay-проєкт із власними ігровими системами та супровідною інфраструктурою.",
        overview: "NextGen RP — ігровий проєкт, орієнтований на створення мультиплеєрного roleplay-досвіду з власними ігровими системами.",
        features: ["Концепція roleplay-геймплею", "Власні ігрові системи", "Мультиплеєрна інфраструктура"],
        architecture: "Проєкт поєднує розробку гри із серверними системами та супровідною інфраструктурою."
      }
    }
  },
  en: {
    navProjects: "Projects", navTech: "Tech", navContact: "Contact",
    viewGithub: "View GitHub",
    projectsTitle: "Projects",
    projectsSubtitle: "{t.projectsSubtitle}",
    platform: "Platform", developmentStage: "Development stage",
    documentation: "View Documentation",
    previous: "Previous screenshot", next: "Next screenshot",
    overview: "Overview", features: "Features", technologies: "Technologies",
    architecture: "Architecture", contents: "CONTENTS",
    introduction: "{t.introduction}", capabilities: "{t.capabilities}",
    techStack: "{t.techStack}", technicalDetails: "{t.technicalDetails}",
    techTitle: "Tech Stack", contactTitle: "Contact",
    email: "Email", github: "GitHub",
    footer: "Software Developer",
    stages: { "In Development": "In Development", "Development": "Development", "Early Development": "Early Development" },
    platforms: { "Windows": "Windows", "Web": "Web", "Windows / PC": "Windows / PC", "PC": "PC" },
    categories: { "Desktop Application": "Desktop Application", "Web Development": "Web Development", "Game Development": "Game Development" },
    roles: ["Software Developer", "Launcher Developer", "Systems / Infrastructure", "Web & API"],
    projects: {}
  },
  pl: {
    navProjects: "Projekty", navTech: "Technologie", navContact: "Kontakt",
    viewGithub: "Zobacz GitHub",
    projectsTitle: "Projekty",
    projectsSubtitle: "Wybrane projekty, aplikacje i prace programistyczne.",
    platform: "Platforma", developmentStage: "Etap rozwoju",
    documentation: "Zobacz dokumentację",
    previous: "Poprzedni zrzut ekranu", next: "Następny zrzut ekranu",
    overview: "Przegląd", features: "Funkcje", technologies: "Technologie",
    architecture: "Architektura", contents: "SPIS TREŚCI",
    introduction: "01 / WPROWADZENIE", capabilities: "02 / MOŻLIWOŚCI",
    techStack: "03 / TECHNOLOGIE", technicalDetails: "04 / SZCZEGÓŁY TECHNICZNE",
    techTitle: "Technologie", contactTitle: "Kontakt",
    email: "E-mail", github: "GitHub",
    footer: "Programista",
    stages: { "In Development": "W trakcie rozwoju", "Development": "Rozwój", "Early Development": "Wczesny etap rozwoju" },
    platforms: { "Windows": "Windows", "Web": "Sieć", "Windows / PC": "Windows / PC", "PC": "PC" },
    categories: { "Desktop Application": "Aplikacja desktopowa", "Web Development": "Tworzenie stron", "Game Development": "Tworzenie gier" },
    roles: ["Programista", "Twórca launcherów", "Systemy / Infrastruktura", "Web i API"],
    projects: {
      "furexa-launcher": {
        description: "Własny launcher gier z zarządzaniem pobieraniem, automatycznymi aktualizacjami i nowoczesnym interfejsem.",
        overview: "Furexa Launcher to aplikacja desktopowa służąca do centralnego zarządzania grami i ich uruchamiania. Projekt koncentruje się na wydajności, wygodzie i nowoczesnym interfejsie.",
        features: ["Nowoczesny interfejs desktopowy", "Zarządzanie pobieraniem gier", "System automatycznych aktualizacji", "Ustawienia aplikacji", "Zarządzanie biblioteką gier"],
        architecture: "Aplikacja jest tworzona w C++ i Qt Quick. QML obsługuje interfejs, a C++ logikę aplikacji i integrację z systemem."
      },
      "nextgen-forum": {
        description: "Własna platforma forum z uwierzytelnianiem, kategoriami, tematami i dedykowanym backendowym API.",
        overview: "NextGen Forum to internetowa platforma społecznościowa z własnym frontendem i backendem. Architektura obsługuje konta użytkowników, kategorie forum i dyskusje.",
        features: ["Uwierzytelnianie użytkowników", "Kategorie forum", "Podfora i tematy", "REST API", "Baza danych PostgreSQL"],
        architecture: "Frontend wykorzystuje Next.js, React i Tailwind CSS. Backend jest rozwijany w Go z użyciem Gin, a dane przechowuje PostgreSQL."
      },
      "updateprice": {
        description: "Aplikacja desktopowa do zarządzania produktami i aktualizacji cen ze zintegrowaną usługą API.",
        overview: "UpdatePrice to aplikacja desktopowa stworzona w celu uproszczenia pracy z danymi produktów i aktualizacją cen.",
        features: ["Zarządzanie danymi produktów", "Integracja z API", "Interfejs panelu", "Przetwarzanie danych w tle"],
        architecture: "Aplikacja wykorzystuje JavaFX do interfejsu graficznego, a Javę do logiki programu i komunikacji z API."
      },
      "flamex-engine": {
        description: "Ambitny projekt skoncentrowany na stworzeniu własnego silnika gier i środowiska programistycznego.",
        overview: "FlameX Engine to długoterminowy projekt mający na celu stworzenie własnego ekosystemu do tworzenia gier z edytorem, runtime i integracją skryptów.",
        features: ["Architektura własnego silnika", "Tworzenie edytora", "System audio runtime", "Integracja języka skryptowego Wren"],
        architecture: "Projekt koncentruje się na modułowej architekturze silnika z oddzielnymi systemami runtime i narzędziami programistycznymi."
      },
      "nextgen-rp": {
        description: "Wieloosobowy projekt roleplay z własnymi systemami rozgrywki i infrastrukturą.",
        overview: "NextGen RP to projekt gry skupiający się na stworzeniu wieloosobowego doświadczenia roleplay z własnymi systemami rozgrywki.",
        features: ["Koncepcja rozgrywki roleplay", "Własne systemy gry", "Infrastruktura multiplayer"],
        architecture: "Projekt łączy tworzenie gry z systemami serwerowymi i infrastrukturą pomocniczą."
      }
    }
  }
} as const;

const LanguageContext = React.createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageContext.Provider");
  return context;
}

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switcher" aria-label="Select language">
      {(["ua", "en", "pl"] as Language[]).map((code) => (
        <button
          key={code}
          type="button"
          className={`language-option ${language === code ? "active" : ""}`}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function getText(language: Language) {
  return translations[language];
}

function localizeProject(project: Project, language: Language): Project {
  const localized = (translations[language].projects as Record<string, any>)[project.id];
  if (!localized) return project;
  return { ...project, ...localized };
}

const technologies = [
  "C++",
  "C#",
  "Java",
  "WinAPI",
  "CEF",
  "Qt / QML",
  "React",
  "Next.js",
  "Go",
  "PostgreSQL",
  "HTML/CSS/JS",
  "GitHub",
  "JSON/API",
  "Systems",
];

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame: number;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#3b82f6";

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width)
          particle.vx *= -1;

        if (particle.y < 0 || particle.y > canvas.height)
          particle.vy *= -1;

        ctx.fillRect(particle.x, particle.y, 2, 2);
      });

      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg" />;
}

function Navbar() {
  const { language } = useLanguage();
  const t = getText(language);
  return (
    <nav>
      <span className="logo">ElVolodya</span>
      <div className="nav-right">
        <LanguageSwitcher />
        <a href="#projects">{t.navProjects}</a>
        <a href="#tech">{t.navTech}</a>
        <a href="#contact">{t.navContact}</a>
      </div>
    </nav>
  );
}

function Hero() {
  const { language } = useLanguage();
  const t = getText(language);
  const roles = t.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const nextText = currentRole.substring(0, text.length + 1);
          setText(nextText);

          if (nextText === currentRole) setDeleting(true);
        } else {
          const nextText = currentRole.substring(0, text.length - 1);
          setText(nextText);

          if (nextText === "") {
            setDeleting(false);
            setRoleIndex((index) => (index + 1) % roles.length);
          }
        }
      },
      !deleting && text === currentRole ? 1200 : deleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <section className="hero">
      <h1>ElVolodya</h1>
      <div className="typing">{text}</div>
      <a
        className="btn"
        href="https://github.com/EllVolodya"
        target="_blank"
        rel="noreferrer"
      >
        {t.viewGithub}
      </a>
    </section>
  );
}

function ProjectCard({
  project,
  onDocumentation,
}: {
  project: Project;
  onDocumentation: (project: Project) => void;
}) {
  const { language } = useLanguage();
  const t = getText(language);
  const displayProject = localizeProject(project, language);

  const [activeImage, setActiveImage] = useState(0);

  const changeImage = (direction: number) => {
    setActiveImage(
      (current) =>
        (current + direction + project.screenshots.length) %
        project.screenshots.length
    );
  };

  return (
    <article className="project-card">
      <div className="project-gallery">
        <img
          src={project.screenshots[activeImage]}
          alt={`${project.title} screenshot ${activeImage + 1}`}
        />

        {project.screenshots.length > 1 && (
          <>
            <button
              className="gallery-arrow gallery-prev"
              onClick={() => changeImage(-1)}
              aria-label={t.previous}
            >
              ‹
            </button>

            <button
              className="gallery-arrow gallery-next"
              onClick={() => changeImage(1)}
              aria-label={t.next}
            >
              ›
            </button>

            <div className="gallery-pagination">
              {project.screenshots.map((_, index) => (
                <button
                  key={index}
                  className={`gallery-dot ${
                    index === activeImage ? "active" : ""
                  }`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Go to screenshot ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}

        <span className="gallery-counter">
          {String(activeImage + 1).padStart(2, "0")} /{" "}
          {String(project.screenshots.length).padStart(2, "0")}
        </span>
      </div>

      <div className="project-info">
        <div className="project-heading">
          <div>
            <span className="project-category">{t.categories[project.category as keyof typeof t.categories]}</span>
            <h3>{project.title}</h3>
          </div>

          <span className="project-status">{t.stages[project.stage as keyof typeof t.stages]}</span>
        </div>

        <p className="project-description">{displayProject.description}</p>

        <div className="project-details">
          <div>
            <span>{t.platform}</span>
            <strong>{t.platforms[project.platform as keyof typeof t.platforms]}</strong>
          </div>

          <div>
            <span>{t.developmentStage}</span>
            <strong>{t.stages[project.stage as keyof typeof t.stages]}</strong>
          </div>
        </div>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <button
          className="documentation-btn"
          onClick={() => onDocumentation(project)}
        >
          <span>{t.documentation}</span>
          <span>↗</span>
        </button>
      </div>
    </article>
  );
}

function Documentation({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const { language } = useLanguage();
  const t = getText(language);
  const displayProject = localizeProject(project, language);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="docs-overlay" onMouseDown={onClose}>
      <div
        className="docs-window"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="docs-header">
          <div>
            <span className="docs-label">PROJECT DOCUMENTATION</span>
            <h2>{project.title}</h2>
          </div>

          <button className="docs-close" onClick={onClose}>
            ✕
          </button>
        </header>

        <div className="docs-content">
          <aside className="docs-sidebar">
            <span>{t.contents}</span>
            <a href="#docs-overview">{t.overview}</a>
            <a href="#docs-features">{t.features}</a>
            <a href="#docs-technologies">{t.technologies}</a>
            <a href="#docs-architecture">{t.architecture}</a>
          </aside>

          <main className="docs-main">
            <section id="docs-overview">
              <span className="docs-label">{t.introduction}</span>
              <h2>{t.overview}</h2>
              <p>{displayProject.overview}</p>
            </section>

            <section id="docs-features">
              <span className="docs-label">{t.capabilities}</span>
              <h2>{t.features}</h2>
              <ul>
                {displayProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section id="docs-technologies">
              <span className="docs-label">{t.techStack}</span>
              <h2>{t.technologies}</h2>
              <div className="docs-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </section>

            <section id="docs-architecture">
              <span className="docs-label">{t.technicalDetails}</span>
              <h2>{t.architecture}</h2>
              <p>{displayProject.architecture}</p>
            </section>

            <footer className="docs-footer">
              {project.title} — {t.documentation}
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const { language } = useLanguage();
  const t = getText(language);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <section className="section" id="projects">
      <h2>{t.projectsTitle}</h2>
      <p className="section-subtitle">
        {t.projectsSubtitle}
      </p>

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDocumentation={setSelectedProject}
          />
        ))}
      </div>

      {selectedProject && (
        <Documentation
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

function TechStack() {
  const { language } = useLanguage();
  const t = getText(language);
  return (
    <section className="section" id="tech">
      <h2>{t.techTitle}</h2>
      <div className="tech">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const { language } = useLanguage();
  const t = getText(language);
  return (
    <section className="section" id="contact">
      <h2>{t.contactTitle}</h2>

      <p>
        {t.email}: <a href="mailto:vova.elyk@gmail.com">vova.elyk@gmail.com</a>
      </p>

      <p>
        {t.github}:{" "}
        <a
          href="https://github.com/EllVolodya"
          target="_blank"
          rel="noreferrer"
        >
          github.com/ElVolodya
        </a>
      </p>
    </section>
  );
}

function Footer() {
  const { language } = useLanguage();
  const t = getText(language);
  return <footer>© 2026 ElVolodya — {t.footer}</footer>;
}

function App() {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("portfolio-language");
    return saved === "ua" || saved === "en" || saved === "pl" ? saved : "en";
  });

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    localStorage.setItem("portfolio-language", nextLanguage);
    document.documentElement.lang = nextLanguage === "ua" ? "uk" : nextLanguage;
  };

  useEffect(() => {
    document.documentElement.lang = language === "ua" ? "uk" : language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <>
      <ParticleBackground />
      <div className="glow" />
      <div className="glow2" />

      <Navbar />
      <Hero />

      <main className="container">
        <Projects />
        <TechStack />
        <Contact />
      </main>

      <Footer />
      </>
    </LanguageContext.Provider>
  );
}

export default App;