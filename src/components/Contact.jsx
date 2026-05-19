import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE  = "service_64skjhn";
const EMAILJS_TEMPLATE = "template_97zxk81";
const EMAILJS_KEY      = "LjjHC4qq7Asryf-Jv";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "saiashish236@gmail.com",
    href: "mailto:saiashish236@gmail.com",
    icon: "ti-mail",
    color: "#38bdf8",
    badge: "rgba(56,189,248,0.08)",
  },
  {
    label: "GitHub",
    value: "github.com/SaiAshish1234",
    href: "https://github.com/SaiAshish1234",
    icon: "ti-brand-github",
    color: "#a78bfa",
    badge: "rgba(167,139,250,0.08)",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sai-ashish",
    href: "https://www.linkedin.com/in/sai-ashish-a496a3273",
    icon: "ti-brand-linkedin",
    color: "#34d399",
    badge: "rgba(52,211,153,0.08)",
  },
];

function ContactCard({ item, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <a
      href={item.href}
      target={item.href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1.25rem 1.5rem",
        background: hovered ? item.badge : "rgba(255,255,255,0.02)",
        border: `0.5px solid ${hovered ? item.color + "44" : "rgba(255,255,255,0.07)"}`,
        borderRadius: "8px",
        textDecoration: "none",
        transition: "all 0.2s ease",
        transform: hovered ? "translateX(4px)" : "translateX(0)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${index * 0.1}s`,
        cursor: "pointer",
      }}
    >
      {/* Icon */}
      <div style={{
        width: "42px", height: "42px",
        borderRadius: "8px",
        border: `0.5px solid ${item.color}33`,
        background: `${item.color}0f`,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
        transition: "background 0.2s",
      }}>
        <i className={`ti ${item.icon}`} style={{ fontSize: "18px", color: item.color }} aria-hidden="true" />
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.68rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#475569",
          marginBottom: "3px",
        }}>
          {item.label}
        </div>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.82rem",
          color: hovered ? item.color : "#94a3b8",
          transition: "color 0.2s",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {item.value}
        </div>
      </div>

      {/* Copy button (email only) */}
      {item.label === "Email" && (
        <button
          onClick={handleCopy}
          title="Copy email"
          style={{
            background: "transparent",
            border: `0.5px solid ${copied ? item.color + "66" : "rgba(255,255,255,0.08)"}`,
            borderRadius: "4px",
            padding: "4px 8px",
            cursor: "pointer",
            color: copied ? item.color : "#475569",
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.06em",
            transition: "all 0.2s",
            flexShrink: 0,
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      )}

      {/* Arrow */}
      <i
        className="ti ti-arrow-right"
        style={{
          fontSize: "16px",
          color: hovered ? item.color : "#334155",
          transform: hovered ? "translateX(2px)" : "translateX(0)",
          transition: "all 0.2s",
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
    </a>
  );
}

export default function Contact() {
  const [visible] = useState(true);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const formRef = useRef(null);

  const handleSubmit = async () => {
    if (!formState.name || !formState.email || !formState.message) return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          name: formState.name,
          email: formState.email,
          message: formState.message,
          title: `Portfolio message from ${formState.name}`,
        },
        EMAILJS_KEY
      );
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "6rem 3rem",
        maxWidth: "960px",
      }}
    >
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#38bdf8", letterSpacing: "0.15em" }}>
          04
        </span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#e8eaf0" }}>
          Contact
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
        Open to internships, freelance work, and full-time roles after graduation.
        Feel free to reach out — I usually reply within 24 hours.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2.5rem",
        alignItems: "start",
      }}>
        {/* Left — contact links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {CONTACT_LINKS.map((item, i) => (
            <ContactCard key={item.label} item={item} index={i} visible={visible} />
          ))}

          {/* Availability badge */}
          <div style={{
            marginTop: "0.5rem",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "0.75rem 1rem",
            background: "rgba(52,211,153,0.05)",
            border: "0.5px solid rgba(52,211,153,0.15)",
            borderRadius: "6px",
          }}>
            <span style={{
              width: "7px", height: "7px",
              borderRadius: "50%",
              background: "#34d399",
              boxShadow: "0 0 6px #34d399",
              flexShrink: 0,
              animation: "pulse 2s infinite",
            }} />
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              color: "#34d399",
              letterSpacing: "0.06em",
            }}>
              Available for opportunities
            </span>
          </div>
        </div>

        {/* Right — quick message form */}
        <div style={{
          background: "rgba(255,255,255,0.02)",
          border: "0.5px solid rgba(255,255,255,0.07)",
          borderRadius: "10px",
          padding: "1.5rem",
        }}>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1rem",
            fontWeight: 700,
            color: "#cbd5e1",
            marginBottom: "1.25rem",
          }}>
            Send a message
          </div>

          {[
            { id: "name", placeholder: "Your name", type: "text" },
            { id: "email", placeholder: "Your email", type: "email" },
          ].map(({ id, placeholder, type }) => (
            <input
              key={id}
              type={type}
              placeholder={placeholder}
              value={formState[id]}
              onChange={(e) => setFormState((s) => ({ ...s, [id]: e.target.value }))}
              style={{
                width: "100%",
                marginBottom: "10px",
                background: "rgba(255,255,255,0.03)",
                border: "0.5px solid rgba(255,255,255,0.09)",
                borderRadius: "6px",
                padding: "0.65rem 0.85rem",
                color: "#e8eaf0",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.8rem",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(56,189,248,0.35)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; }}
            />
          ))}

          <textarea
            placeholder="Your message..."
            rows={4}
            value={formState.message}
            onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
            style={{
              width: "100%",
              marginBottom: "12px",
              background: "rgba(255,255,255,0.03)",
              border: "0.5px solid rgba(255,255,255,0.09)",
              borderRadius: "6px",
              padding: "0.65rem 0.85rem",
              color: "#e8eaf0",
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.8rem",
              outline: "none",
              resize: "vertical",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.target.style.borderColor = "rgba(56,189,248,0.35)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; }}
          />

          <button
            onClick={handleSubmit}
            disabled={status === "sending"}
            style={{
              width: "100%",
              padding: "0.7rem",
              background:
                status === "success" ? "rgba(52,211,153,0.15)" :
                status === "error"   ? "rgba(239,68,68,0.15)"  :
                status === "sending" ? "rgba(56,189,248,0.5)"  :
                "#38bdf8",
              color:
                status === "success" ? "#34d399" :
                status === "error"   ? "#f87171" :
                "#080b0f",
              border:
                status === "success" ? "0.5px solid rgba(52,211,153,0.4)"  :
                status === "error"   ? "0.5px solid rgba(239,68,68,0.4)"   :
                "none",
              borderRadius: "6px",
              fontFamily: "'Syne', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 700,
              cursor: status === "sending" ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.02em",
            }}
          >
            {status === "sending" ? "Sending..." :
             status === "success" ? "✓ Message sent!" :
             status === "error"   ? "✗ Failed — try again" :
             "Send Message"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @media (max-width: 640px) {
          #contact > div:last-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
