import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Shrink navbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section on scroll
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: scrolled ? "0.85rem 3rem" : "1.25rem 3rem",
          background: scrolled
            ? "rgba(8,11,15,0.95)"
            : "rgba(8,11,15,0.6)",
          backdropFilter: "blur(20px)",
          borderBottom: `0.5px solid ${scrolled ? "rgba(56,189,248,0.12)" : "transparent"}`,
          zIndex: 1000,
          transition: "padding 0.3s ease, background 0.3s ease, border-color 0.3s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1rem",
            fontWeight: 800,
            color: "#38bdf8",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          GSA<span style={{ color: "#475569" }}>.dev</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === href.replace("#", "");
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: isActive ? "#38bdf8" : "#64748b",
                  textDecoration: "none",
                  position: "relative",
                  paddingBottom: "2px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { if (!isActive) e.target.style.color = "#94a3b8"; }}
                onMouseLeave={(e) => { if (!isActive) e.target.style.color = "#64748b"; }}
              >
                {label}
                {/* Active underline */}
                <span style={{
                  position: "absolute",
                  bottom: 0, left: 0,
                  width: isActive ? "100%" : "0%",
                  height: "1px",
                  background: "#38bdf8",
                  transition: "width 0.3s ease",
                }} />
              </a>
            );
          })}

          {/* Hire me CTA */}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "0.45rem 1.1rem",
              border: "0.5px solid rgba(56,189,248,0.35)",
              borderRadius: "4px",
              color: "#38bdf8",
              textDecoration: "none",
              transition: "background 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(56,189,248,0.08)";
              e.currentTarget.style.borderColor = "#38bdf8";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(56,189,248,0.35)";
            }}
          >
            Hire Me
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#64748b",
              fontSize: "20px",
              padding: "4px",
            }}
            className="hamburger"
          >
            <i className={`ti ${menuOpen ? "ti-x" : "ti-menu-2"}`} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(8,11,15,0.98)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "2.5rem",
          }}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "2rem",
                fontWeight: 800,
                color: "#e8eaf0",
                textDecoration: "none",
                letterSpacing: "-0.02em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => { e.target.style.color = "#38bdf8"; }}
              onMouseLeave={(e) => { e.target.style.color = "#e8eaf0"; }}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.8rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "0.65rem 2rem",
              border: "0.5px solid rgba(56,189,248,0.4)",
              borderRadius: "4px",
              color: "#38bdf8",
              textDecoration: "none",
              marginTop: "1rem",
            }}
          >
            Hire Me
          </a>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .hamburger { display: block !important; }
          nav > div > a:not(:last-child),
          nav > div > a[href="#contact"] { display: none !important; }
        }
      `}</style>
    </>
  );
}
