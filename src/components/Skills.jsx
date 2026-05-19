import { useEffect, useRef, useState } from "react";

const SKILLS = [
  { name: "HTML", level: 95, category: "Frontend" },
  { name: "CSS", level: 82, category: "Frontend" },
  { name: "JavaScript", level: 82, category: "Frontend" },
  { name: "React", level: 78, category: "Frontend" },
  { name: "Backend / APIs", level: 78, category: "Backend" },
  { name: "Node.js", level: 60, category: "Backend" },
  { name: "MongoDB", level: 62, category: "Backend" },
  { name: "Python", level: 65, category: "Other" },
  { name: "Git", level: 68, category: "Other" },
];

const CATEGORIES = ["All", "Frontend", "Backend", "Other"];

const CATEGORY_COLORS = {
  Frontend: { dot: "#38bdf8", badge: "rgba(56,189,248,0.1)", text: "#38bdf8" },
  Backend:  { dot: "#a78bfa", badge: "rgba(167,139,250,0.1)", text: "#a78bfa" },
  Other:    { dot: "#34d399", badge: "rgba(52,211,153,0.1)",  text: "#34d399" },
};

function SkillCard({ skill, animate }) {
  const col = CATEGORY_COLORS[skill.category];
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "0.5px solid rgba(255,255,255,0.07)",
        borderRadius: "8px",
        padding: "1.25rem",
        transition: "border-color 0.2s, background 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = col.dot + "55";
        e.currentTarget.style.background = col.dot + "08";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.background = "rgba(255,255,255,0.02)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "#cbd5e1" }}>
          {skill.name}
        </div>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.62rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "2px 8px",
          borderRadius: "3px",
          background: col.badge,
          color: col.text,
        }}>
          {skill.category}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ flex: 1, height: "3px", background: "rgba(255,255,255,0.07)", borderRadius: "2px", overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: animate ? `${skill.level}%` : "0%",
            background: `linear-gradient(90deg, ${col.dot}99, ${col.dot})`,
            borderRadius: "2px",
            transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)",
          }} />
        </div>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.7rem",
          color: col.text,
          minWidth: "32px",
          textAlign: "right",
        }}>
          {skill.level}%
        </span>
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [animate, setAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setAnimate(true), 200);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Re-trigger bar animation on filter change
  const handleFilter = (cat) => {
    setAnimate(false);
    setActiveCategory(cat);
    setTimeout(() => setAnimate(true), 50);
  };

  const filtered = activeCategory === "All"
    ? SKILLS
    : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="skills"
      style={{
        padding: "6rem 3rem",
        maxWidth: "960px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#38bdf8", letterSpacing: "0.15em" }}>
          01
        </span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#e8eaf0" }}>
          Skills
        </h2>
        <div style={{ flex: 1, height: "0.5px", background: "rgba(255,255,255,0.06)" }} />
      </div>

      {/* Subtitle */}
      <p style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.8rem",
        color: "#475569",
        marginBottom: "2rem",
        lineHeight: 1.7,
        maxWidth: "480px",
      }}>
        Technologies I work with — from building interfaces to wiring up backends.
      </p>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "2rem", flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          const col = cat === "All" ? "#38bdf8" : CATEGORY_COLORS[cat].dot;
          return (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "0.4rem 1rem",
                borderRadius: "4px",
                border: active ? `0.5px solid ${col}` : "0.5px solid rgba(255,255,255,0.08)",
                background: active ? `${col}15` : "transparent",
                color: active ? col : "#475569",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Skills grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "12px",
      }}>
        {filtered.map((skill) => (
          <SkillCard key={skill.name} skill={skill} animate={animate} />
        ))}
      </div>

      {/* Legend */}
      <div style={{
        display: "flex", gap: "1.5rem", marginTop: "2rem",
        paddingTop: "1.5rem",
        borderTop: "0.5px solid rgba(255,255,255,0.05)",
        flexWrap: "wrap",
      }}>
        {Object.entries(CATEGORY_COLORS).map(([cat, col]) => (
          <div key={cat} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: col.dot }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "#475569", letterSpacing: "0.06em" }}>
              {cat}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
