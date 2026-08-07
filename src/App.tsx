import { useEffect, useRef, useState } from "react";
import "./App.css";

const roles = [
  "Software Developer",
  "Launcher Developer",
  "Systems / Infrastructure",
  "Web & API",
];

const projects = [
  {
    title: "NextGen Launcher",
    description:
      "Game launcher with auto-update, GitHub Releases integration, CEF UI, and News API.",
  },
  {
    title: "Launcher Infrastructure",
    description:
      "Updater, patch system, version control and release management.",
  },
  {
    title: "Web / API",
    description:
      "Frontend & backend infrastructure for launcher ecosystem.",
  },
];

const technologies = [
  "C++",
  "C#",
  "WinAPI",
  "CEF",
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

        if (particle.x < 0 || particle.x > canvas.width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
          particle.vy *= -1;
        }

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

          if (nextText === currentRole) {
            setDeleting(true);
          }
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

function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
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
        Email:{" "}
        <a href="mailto:vova.elyk@gmail.com">
          vova.elyk@gmail.com
        </a>
      </p>

      <p>
        GitHub:{" "}
        <a
          href="https://github.com/ElVolodya"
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