
import { useEffect, useRef, useState } from "react";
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
  return (
    <nav>
      <span className="logo">ElVolodya</span>
      <div>
        <a href="#projects">Projects</a>
        <a href="#tech">Tech</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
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
        View GitHub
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
              aria-label="Previous screenshot"
            >
              ‹
            </button>

            <button
              className="gallery-arrow gallery-next"
              onClick={() => changeImage(1)}
              aria-label="Next screenshot"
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
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
          </div>

          <span className="project-status">{project.stage}</span>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-details">
          <div>
            <span>Platform</span>
            <strong>{project.platform}</strong>
          </div>

          <div>
            <span>Development stage</span>
            <strong>{project.stage}</strong>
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
          <span>View Documentation</span>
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
            <span>CONTENTS</span>
            <a href="#docs-overview">Overview</a>
            <a href="#docs-features">Features</a>
            <a href="#docs-technologies">Technologies</a>
            <a href="#docs-architecture">Architecture</a>
          </aside>

          <main className="docs-main">
            <section id="docs-overview">
              <span className="docs-label">01 / INTRODUCTION</span>
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </section>

            <section id="docs-features">
              <span className="docs-label">02 / CAPABILITIES</span>
              <h2>Features</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section id="docs-technologies">
              <span className="docs-label">03 / TECH STACK</span>
              <h2>Technologies</h2>
              <div className="docs-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </section>

            <section id="docs-architecture">
              <span className="docs-label">04 / TECHNICAL DETAILS</span>
              <h2>Architecture</h2>
              <p>{project.architecture}</p>
            </section>

            <footer className="docs-footer">
              {project.title} — Project Documentation
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <section className="section" id="projects">
      <h2>Projects</h2>
      <p className="section-subtitle">
        Selected projects, applications and development work.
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
  return (
    <section className="section" id="tech">
      <h2>Tech Stack</h2>
      <div className="tech">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <h2>Contact</h2>

      <p>
        Email: <a href="mailto:vova.elyk@gmail.com">vova.elyk@gmail.com</a>
      </p>

      <p>
        GitHub:{" "}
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
  return <footer>© 2026 ElVolodya — Software Developer</footer>;
}

function App() {
  return (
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
  );
}

export default App;