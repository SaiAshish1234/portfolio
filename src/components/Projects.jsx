import { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "Personal developer portfolio built with React and Tailwind CSS. Dark modern aesthetic with smooth animations, scroll-triggered effects, and fully responsive layout. Deployed on Vercel.",
    tags: ["React", "Tailwind CSS", "Vite", "Vercel"],
    category: "Frontend",
    status: "live",
    github: "https://github.com/SaiAshish1234",
    demo: "#",
    icon: "ti-user",
    color: "#38bdf8",
  },
  {
    id: 2,
    title: "AI Task Manager",
    description:
      "Full-stack SaaS app with Kanban board, user authentication, and AI-powered task breakdowns. Built with React, Node.js, PostgreSQL, and Claude API.",
    tags: ["React", "Supabase", "Gemini AI", "Glassmorphism", "JWT"],
    category: "Full-Stack",
    status: "live",
    github: "https://github.com/SaiAshish1234/ai-task-manager",
    demo: "https://ai-task-manager-flax.vercel.app",
    icon: "ti-layout-kanban",
    color: "#a78bfa",
  },
  {
  id: 3,
  title: "BugSnap",
  description:
    "AI-powered developer tool that explains cryptic error messages in plain English, identifies the root cause, and provides a working code fix. Built with React and Gemini API.",
  tags: ["React", "Gemini AI", "Vite", "localStorage"],
  category: "Developer Tool",
  status: "live",
  github: "https://github.com/SaiAshish1234/bugsnap",
  demo: "https://bugsnap-ten.vercel.app",
  icon: "ti-bug",
  color: "#00ff41",
},
{
  id: 4,
  title: "ResumeX",
  description:
    "AI-powered resume analyzer with job match scoring. Upload a PDF resume, paste a job description, and get an instant score, strengths, weaknesses, and missing keyword analysis. Built with React + FastAPI + Gemini API.",
  tags: ["React", "FastAPI", "Python", "Gemini AI", "REST API"],
  category: "Full-Stack",
  status: "live",
  github: "https://github.com/SaiAshish1234/resumex",
  demo: "https://resumex-eight.vercel.app",
  icon: "ti-file-cv",
  color: "#ffffff",
},
{
  id: 5,
  title: "Ransomware Simulator",
  description:
    "Sandboxed ransomware behavior simulator and real-time blue team detector. Covers the full red team vs blue team loop — AES encryption, C2 beaconing, live file system monitoring, Shannon entropy analysis, and a Flask threat dashboard. MITRE ATT&CK mapped.",
  tags: ["Python", "Flask", "Cybersecurity", "MITRE ATT&CK", "watchdog"],
  category: "Cybersecurity",
  status: "live",
  github: "https://github.com/SaiAshish1234/ransomware-sim",
  demo: "#",
  icon: "ti-shield-lock",
  color: "#f87171",
},
];


const STATUS_CONFIG = {
  live: { label: "Live", color: "#34d399", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.2)" },
  building: { label: "Building", color: "#fbbf24", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.2)" },
  planned: { label: "Planned", color: "#475569", bg: "rgba(71,85,105,0.08)", border: "rgba(71,85,105,0.2)" },
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const status = STATUS_CONFIG[project.status];
  const isFeatured = index === 0;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `${project.color}06`
          : isFeatured
          ? "rgba(56,189,248,0.02)"
          : "rgba(255,255,255,0.015)",
        border: `0.5px solid ${
          hovered
            ? project.color + "44"
            : isFeatured
            ? "rgba(56,189,248,0.12)"
            : "rgba(255,255,255,0.06)"
        }`,
        borderRadius: "10px",
        padding: "1.75rem",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        cursor: project.status === "live" ? "pointer" : "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle top accent line for featured */}
      {isFeatured && (
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, #38bdf8, transparent)",
        }} />
      )}

      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
        {/* Icon */}
        <div style={{
          width: "40px", height: "40px",
          borderRadius: "8px",
          border: `0.5px solid ${project.color}33`,
          background: `${project.color}10`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <i className={`ti ${project.icon}`} style={{ fontSize: "18px", color: project.color }} aria-hidden="true" />
        </div>

        {/* Status badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {project.status === "building" && (
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: status.color,
              boxShadow: `0 0 6px ${status.color}`,
              animation: "pulse 2s infinite",
              display: "inline-block",
            }} />
          )}
          {project.status === "live" && (
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: status.color,
              boxShadow: `0 0 6px ${status.color}`,
              display: "inline-block",
            }} />
          )}
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "3px",
            background: status.bg,
            border: `0.5px solid ${status.border}`,
            color: status.color,
          }}>
            {status.label}
          </span>
        </div>
      </div>

      {/* Title */}
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "1.1rem",
        fontWeight: 700,
        color: hovered ? project.color : "#e8eaf0",
        letterSpacing: "-0.01em",
        marginBottom: "0.6rem",
        transition: "color 0.2s",
      }}>
        {project.title}
      </div>

      {/* Category */}
      {project.category && (
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.65rem",
          color: "#334155",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}>
          {project.category}
        </div>
      )}

      {/* Description */}
      <p style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.78rem",
        color: "#64748b",
        lineHeight: 1.75,
        marginBottom: "1.25rem",
      }}>
        {project.description}
      </p>

      {/* Tags */}
      {project.tags.length > 0 && (
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.62rem",
              color: "#475569",
              padding: "3px 8px",
              border: "0.5px solid rgba(255,255,255,0.07)",
              borderRadius: "3px",
              letterSpacing: "0.04em",
            }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action links */}
      {(project.github || project.demo) && (
        <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#64748b",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#94a3b8"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#64748b"; }}
            >
              <i className="ti ti-brand-github" style={{ fontSize: "14px" }} aria-hidden="true" />
              Code
            </a>
          )}
          {project.demo && project.demo !== "#" && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: project.color,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.75"; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              <i className="ti ti-external-link" style={{ fontSize: "14px" }} aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "6rem 3rem",
        maxWidth: "960px",
      }}
    >
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#38bdf8", letterSpacing: "0.15em" }}>
          02
        </span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#e8eaf0" }}>
          Projects
        </h2>
        <div style={{ flex: 1, height: "0.5px", background: "rgba(255,255,255,0.06)" }} />
      </div>

      <p style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.82rem",
        color: "#475569",
        marginBottom: "3rem",
        lineHeight: 1.8,
        maxWidth: "480px",
      }}>
        Things I've built and things I'm currently building. More on the way.
      </p>

      {/* Projects grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "16px",
      }}>
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Bottom note */}
      <div style={{
        marginTop: "2.5rem",
        paddingTop: "2rem",
        borderTop: "0.5px solid rgba(255,255,255,0.05)",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
      }}>
        <i className="ti ti-brand-github" style={{ fontSize: "16px", color: "#334155" }} aria-hidden="true" />
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.72rem",
          color: "#334155",
          letterSpacing: "0.06em",
        }}>
          More on{" "}
          <a
            href="https://github.com/SaiAshish1234"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#475569", textDecoration: "none", borderBottom: "0.5px solid #334155", transition: "color 0.2s" }}
            onMouseEnter={(e) => { e.target.style.color = "#38bdf8"; e.target.style.borderColor = "#38bdf8"; }}
            onMouseLeave={(e) => { e.target.style.color = "#475569"; e.target.style.borderColor = "#334155"; }}
          >
            github.com/SaiAshish1234
          </a>
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </section>
  );
}
