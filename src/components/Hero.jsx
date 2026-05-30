import { useEffect, useState } from "react";

const ROLES = ["Full-Stack Developer", "Frontend Engineer", "Backend Builder", "Problem Solver"];
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Staggered entrance
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 3rem 4rem",
        maxWidth: "960px",
        position: "relative",
        zIndex: 1,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      {/* Availability tag */}
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.75rem",
          color: "#38bdf8",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.1s",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#38bdf8",
            boxShadow: "0 0 8px #38bdf8",
            animation: "pulse 2s infinite",
          }}
        />
        Open to internships, freelance &amp; full-time roles
      </div>

      {/* Name */}
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.85rem",
          color: "#64748b",
          letterSpacing: "0.1em",
          marginBottom: "0.75rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.2s",
        }}
      >
        G Sai Ashish
      </div>

      {/* Main headline */}
      <h1
  style={{
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(3rem, 6vw, 5.5rem)",
    fontWeight: 800,
    lineHeight: 1.0,
    letterSpacing: "-0.03em",
    marginBottom: "0.25rem",
    opacity: visible ? 1 : 0,
    transition: "opacity 0.8s ease 0.3s",
    background: "linear-gradient(105deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.1) 25%, rgba(56,189,248,0.8) 50%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.9) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    filter: "drop-shadow(0 0 20px rgba(56,189,248,0.4))",
  }}
>
  Full-Stack
  <br />
  <span style={{
    background: "linear-gradient(105deg, rgba(255,255,255,0.9) 0%, rgba(56,189,248,0.3) 40%, rgba(255,255,255,0.05) 70%, rgba(56,189,248,0.9) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }}>
    Developer
  </span>
  <br />
  &amp; Builder
</h1>

      {/* Rotating role tag */}
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.8rem",
          color: "#475569",
          letterSpacing: "0.06em",
          marginTop: "1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.4s",
        }}
      >
        <span style={{ color: "#334155" }}>currently:</span>
        <span
          key={roleIndex}
          style={{
            color: "#94a3b8",
            animation: "fadeSlideIn 0.4s ease",
          }}
        >
          {ROLES[roleIndex]}
        </span>
      </div>

      {/* Subheading */}
      <p
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.9rem",
          color: "#64748b",
          margin: "2rem 0 2.5rem",
          maxWidth: "480px",
          lineHeight: 1.8,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.5s",
        }}
      >
        IT student crafting clean, performant web apps —
        from pixel-perfect frontends to robust backend systems.
        I build things that are as solid under the hood as they look on the surface.
      </p>

      {/* CTA Buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.6s",
        }}
      >
        <a
          href="#projects"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.04em",
            padding: "0.75rem 1.75rem",
            background: "#38bdf8",
            color: "#080b0f",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            textDecoration: "none",
            display: "inline-block",
            transition: "opacity 0.2s, transform 0.15s",
          }}
          onMouseEnter={(e) => {
            e.target.style.opacity = "0.88";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
          }}
        >
          View My Work
        </a>
<button
  style={{
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "0.75rem 1.75rem",
    background: "transparent",
    color: "#334155",
    border: "0.5px solid rgba(255,255,255,0.06)",
    borderRadius: "4px",
    cursor: "not-allowed",
  }}
  title="Coming soon"
  disabled
>
  CV Coming Soon
</button>

      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: "3rem",
          marginTop: "4rem",
          paddingTop: "2.5rem",
          borderTop: "0.5px solid rgba(255,255,255,0.06)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.7s",
        }}
      >
        {[
          { num: "2+", label: "Years coding" },
          { num: "10+", label: "Projects built" },
          { num: "5+", label: "Tech stacks" },
        ].map(({ num, label }) => (
          <div key={label}>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "2rem",
                fontWeight: 800,
                color: "#e8eaf0",
                letterSpacing: "-0.03em",
              }}
            >
              {num.replace("+", "")}
              <span style={{ color: "#38bdf8" }}>+</span>
            </div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.7rem",
                color: "#475569",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "0.25rem",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
