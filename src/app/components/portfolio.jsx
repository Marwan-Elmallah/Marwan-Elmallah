"use client";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import emailjs from "@emailjs/browser";

// ─── DATA ─────────────────────────────────────────────────────────────────────
import { DATA } from "../../data/portfolio-data";

// ─── THEME ────────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#080F1D",
    bgAlt: "#0C1526",
    bgCard: "#0F1E35",
    bgCardHover: "#142340",
    border: "rgba(201,168,76,0.18)",
    borderHover: "rgba(201,168,76,0.55)",
    gold: "#C9A84C",
    goldLight: "#E8C76A",
    goldDim: "rgba(201,168,76,0.12)",
    text: "#EDF0F4",
    textMuted: "#8DA9C4",
    textSubtle: "#A1B7CC",
    whatsapp: "#57DF86",
    navBg: "rgba(8,15,29,0.96)",
    inputBg: "#080F1D",
    inputBorder: "#849DB7",
    shadow: "0 12px 40px rgba(0,0,0,0.6)",
    timelineLine: "rgba(201,168,76,0.25)",
  },
  light: {
    bg: "#F7F3EC",
    bgAlt: "#FFFFFF",
    bgCard: "#FFFFFF",
    bgCardHover: "#FDF9F2",
    border: "rgba(140,100,30,0.13)",
    borderHover: "rgba(140,100,30,0.38)",
    gold: "#795516",
    goldLight: "#B8892E",
    goldDim: "rgba(140,100,30,0.08)",
    text: "#16213E",
    textMuted: "#4A5568",
    textSubtle: "#54647A",
    whatsapp: "#116936",
    navBg: "rgba(247,243,236,0.96)",
    inputBg: "#FFFFFF",
    inputBorder: "#8A7F69",
    shadow: "0 8px 32px rgba(0,0,0,0.07)",
    timelineLine: "rgba(140,100,30,0.25)",
  },
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IconSun = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const IconMoon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const IconGithub = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const IconExternal = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const IconWhatsApp = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

const IconDownload = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
const EMAIL_CONFIG = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};
const hasContactForm = Object.values(EMAIL_CONFIG).every(Boolean);
const darkPreference = "(prefers-color-scheme: dark)";
const themeEvent = "portfolio-theme-change";
function subscribeToTheme(notify) {
  const preference = window.matchMedia(darkPreference);
  preference.addEventListener("change", notify);
  window.addEventListener(themeEvent, notify);
  return () => {
    preference.removeEventListener("change", notify);
    window.removeEventListener(themeEvent, notify);
  };
}
let selectedTheme;
function themeSnapshot() {
  return selectedTheme ?? window.matchMedia(darkPreference).matches;
}
function toggleTheme() {
  selectedTheme = !themeSnapshot();
  window.dispatchEvent(new Event(themeEvent));
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const isDark = useSyncExternalStore(subscribeToTheme, themeSnapshot, () => true);
  const [activeSection, setActiveSection] = useState("hero");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formStatus, setFormStatus] = useState(null);
  const menuRef = useRef(null);

  const t = isDark ? THEMES.dark : THEMES.light;

  useEffect(() => {
    const sections = ["hero", "about", "services", "skills", "experience", "projects", "education", "contact"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.25 });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };
  const handleMenuKeys = (event) => {
    if (event.key !== "Escape" || !menuRef.current?.open) return;
    closeMenu();
    menuRef.current.querySelector("summary")?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    try {
      await emailjs.send(EMAIL_CONFIG.service, EMAIL_CONFIG.template, {
        from_name: formData.name, from_email: formData.email,
        subject: formData.subject, message: formData.message,
      }, EMAIL_CONFIG.key);
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch { setFormStatus("error"); }
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const s = {
    root: { fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "background 0.3s, color 0.3s" },
    nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: t.navBg, backdropFilter: "blur(14px)", borderBottom: `1px solid ${t.border}`, padding: "0 clamp(1rem, 4vw, 2rem)", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px", transition: "background 0.3s" },
    logo: { fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.18em", color: t.gold, textTransform: "uppercase", cursor: "pointer", fontFamily: "var(--font-portfolio-display), Georgia, serif" },
    navLink: (id) => ({ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: activeSection === id ? t.gold : t.textMuted, cursor: "pointer", transition: "color 0.2s", fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontWeight: 600, border: "none", background: "none", padding: "4px 0", borderBottom: activeSection === id ? `1px solid ${t.gold}` : "1px solid transparent" }),
    themeBtn: { background: "none", border: `1px solid ${t.border}`, borderRadius: "50%", width: "44px", height: "44px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: t.gold },
    section: { padding: "clamp(3.5rem, 8vw, 6.25rem) clamp(1rem, 4vw, 2rem) clamp(3.25rem, 7vw, 5rem)", maxWidth: "1100px", margin: "0 auto" },
    eyebrow: { fontSize: "0.68rem", letterSpacing: "0.32em", textTransform: "uppercase", color: t.gold, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontWeight: 700, marginBottom: "0.4rem" },
    h2: { fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontFamily: "var(--font-portfolio-display), Georgia, serif", fontWeight: 700, color: t.text, marginBottom: "0.8rem", lineHeight: 1.15 },
    rule: { width: "52px", height: "2px", background: `linear-gradient(90deg, ${t.gold}, transparent)`, marginBottom: "2.8rem" },
    card: { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: "2px", padding: "1.5rem 2rem", transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s" },
  };

  return (
    <>
      <style>{`
        .portfolio-root { --portfolio-focus: ${t.gold}; color-scheme: ${isDark ? "dark" : "light"}; }
        .card-hover:hover { border-color: ${t.borderHover} !important; transform: translateY(-3px); box-shadow: ${t.shadow}; }
        .projects-grid > * { min-width: 0; }
        .nav-link:hover { color: ${t.gold} !important; }
        .tag { display: inline-block; font-size: 0.65rem; letter-spacing: 0.09em; text-transform: uppercase; padding: 3px 9px; border-radius: 1px; font-family: var(--font-portfolio-body), system-ui, sans-serif; font-weight: 600; }
        .btn-gold { background: ${isDark ? `linear-gradient(135deg, ${t.gold}, ${t.goldLight})` : t.gold}; color: ${isDark ? "#080F1D" : "#FFFFFF"}; border: none; padding: 11px 28px; font-family: var(--font-portfolio-body), system-ui, sans-serif; font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; font-weight: 700; cursor: pointer; border-radius: 1px; transition: opacity 0.2s, transform 0.2s; }
        .btn-gold:hover { opacity: 0.88; transform: translateY(-1px); }
        .btn-gold:disabled { opacity: 0.55; cursor: not-allowed; }
        .btn-outline { background: none; border: 1px solid ${t.gold}; color: ${t.gold}; padding: 9px 20px; font-family: var(--font-portfolio-body), system-ui, sans-serif; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; font-weight: 600; cursor: pointer; border-radius: 1px; transition: background 0.2s; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; }
        .btn-outline:hover { background: ${t.gold}18; }
        input, textarea { width: 100%; background: ${t.inputBg}; border: 1px solid ${t.inputBorder}; color: ${t.text}; padding: 11px 14px; font-family: var(--font-portfolio-body), system-ui, sans-serif; font-size: 1rem; border-radius: 1px; transition: border-color 0.2s; }
        input:focus, textarea:focus { border-color: ${t.gold}; }
        input::placeholder, textarea::placeholder { color: ${t.textSubtle}; opacity: 1; }
        textarea { resize: vertical; min-height: 130px; }
        label { display: block; font-family: var(--font-portfolio-body), system-ui, sans-serif; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: ${t.textMuted}; margin-bottom: 5px; font-weight: 600; }
        .timeline-dot { width: 11px; height: 11px; border-radius: 50%; border: 2px solid ${t.gold}; background: ${t.bg}; position: absolute; left: -5.5px; top: 6px; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${t.bg}; }
        ::-webkit-scrollbar-thumb { background: ${t.gold}55; border-radius: 3px; }
      `}</style>

      <noscript><style>{".theme-toggle, .contact-form { display: none !important; }"}</style></noscript>
      <div className="portfolio-root" style={s.root}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <nav style={s.nav} aria-label="Main navigation">
          <a href="#hero" style={s.logo}>M.Elmallah</a>
          <div className="nav-desktop">
            {navItems.map(({ id, label }) => (
              <a key={id} className="nav-link" href={`#${id}`} style={s.navLink(id)} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
            ))}
          </div>
          <div className="nav-controls">
            <button type="button" aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} className="theme-toggle" style={s.themeBtn} onClick={toggleTheme}>
              {isDark ? <IconSun /> : <IconMoon />}
            </button>
            <details ref={menuRef} className="nav-mobile" onKeyDown={handleMenuKeys}>
              <summary className="menu-toggle">Menu</summary>
              <div className="mobile-menu" style={{ background: t.bg, borderBottom: `1px solid ${t.border}` }}>
                {navItems.map(({ id, label }) => (
                  <a key={id} className="nav-link" href={`#${id}`} style={s.navLink(id)} onClick={closeMenu} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
                ))}
              </div>
            </details>
          </div>
        </nav>
        <main id="main-content" tabIndex={-1}>

        {/* ── HERO ── */}
        <section id="hero" style={{ minHeight: "100svh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: "64px" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(ellipse 70% 60% at 65% 45%, ${t.gold}07 0%, transparent 65%), linear-gradient(160deg, transparent 50%, ${t.gold}04 100%)`, pointerEvents: "none" }} />
          {/* Decorative grid */}
          <div style={{ position: "absolute", right: "6%", top: "18%", width: "260px", height: "260px", backgroundImage: `repeating-linear-gradient(0deg, ${t.gold}0D 0px, ${t.gold}0D 1px, transparent 1px, transparent 36px), repeating-linear-gradient(90deg, ${t.gold}0D 0px, ${t.gold}0D 1px, transparent 1px, transparent 36px)`, opacity: 0.7, pointerEvents: "none" }} />
          {/* Accent line */}
          <div style={{ position: "absolute", left: 0, top: "30%", width: "3px", height: "200px", background: `linear-gradient(180deg, transparent, ${t.gold}, transparent)`, opacity: 0.5 }} />

          <div className="hero-content" style={{ ...s.section, width: "100%" }}>
            <div>
              <p style={{ ...s.eyebrow, fontSize: "0.72rem" }}>Portfolio · 2026 — Dubai, UAE</p>
            </div>
            <div>
              <h1 className="hero-title" style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "clamp(2.5rem, 8vw, 6rem)", fontWeight: 900, lineHeight: 1.0, marginBottom: "1.2rem", letterSpacing: "-0.025em" }}>
                Marwan<br />
                <span style={{ WebkitTextStroke: `2px ${t.gold}`, color: "transparent" }}>Elmallah</span>
              </h1>
            </div>
            <div>
              <p style={{ fontSize: "clamp(0.82rem, 1.5vw, 1rem)", color: t.gold, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "0.6rem", fontWeight: 400 }}>
                {DATA.title} · Backend Engineer
              </p>
              <p style={{ fontSize: "clamp(0.78rem, 1.2vw, 0.89rem)", color: t.textSubtle, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1.8rem" }}>
                Healthcare SaaS · Fintech · Moodle LMS · IoT · Networking
              </p>
            </div>
            <div>
              <p style={{ maxWidth: "500px", color: t.textMuted, fontSize: "1.05rem", lineHeight: 1.85, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontWeight: 300, marginBottom: "2.5rem" }}>
                {DATA.tagline}
              </p>
            </div>
            <div>
              <div className="hero-cta" style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap", alignItems: "center" }}>
                <a href="#contact" className="btn-gold">Get In Touch</a>
                <a href="#projects" className="btn-outline">View Projects</a>
                <a href={DATA.cvUrl} download="Marwan_Elmallah_CV.pdf" className="btn-outline" style={{ color: t.gold, borderColor: t.gold }}>
                  <IconDownload /> Download CV
                </a>
                <a href={DATA.whatsapp} target="_blank" rel="noreferrer" className="btn-outline" style={{ color: t.whatsapp, borderColor: t.whatsapp }}>
                  <IconWhatsApp /> WhatsApp
                </a>
              </div>
            </div>
            <div>
              <div style={{ display: "flex", gap: "1.5rem", marginTop: "3rem", flexWrap: "wrap" }}>
                {[{ label: "LinkedIn", href: DATA.linkedin }, { label: "GitHub", href: DATA.github }, { label: "Kasbio", href: "https://kasbio.com/" }, { label: "Email", href: `mailto:${DATA.email}` }].map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                    style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: t.textSubtle, textDecoration: "none", transition: "color 0.2s", fontWeight: 600 }}
                    onMouseEnter={(e) => (e.target.style.color = t.gold)}
                    onMouseLeave={(e) => (e.target.style.color = t.textSubtle)}>{l.label}</a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" style={{ background: t.bgAlt, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Background</p>
              <h2 style={s.h2}>About Me</h2>
              <div style={s.rule} />
            </div>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "3.5rem", alignItems: "start" }}>
              <div>
                {DATA.about.map((para, i) => (
                  <p key={i} style={{ color: t.textMuted, lineHeight: 1.9, fontSize: "1rem", fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontWeight: 300, marginBottom: i < DATA.about.length - 1 ? "1.1rem" : 0 }}>{para}</p>
                ))}

                {/* Certification badge */}
                <div style={{ marginTop: "2rem", display: "inline-flex", alignItems: "center", gap: "0.75rem", background: t.goldDim, border: `1px solid ${t.border}`, borderRadius: "2px", padding: "0.75rem 1.2rem" }}>
                  <span style={{ fontSize: "1.2rem" }}>🏛️</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: t.gold, fontWeight: 700 }}>GRA Accredited</p>
                    <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.82rem", color: t.textMuted }}>UAE Vehicle Tracking · General Regulatory Authority</p>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {[
                    { label: "Location", value: DATA.location },
                    { label: "Email", value: DATA.email },
                    { label: "Phone", value: DATA.phone },
                    { label: "Languages", value: "Arabic (Native) · English (Proficient)" },
                    { label: "Education", value: "B.Sc. Electronics & Communications — AIET (2020)" },
                    { label: "Certification", value: "GRA Vehicle Tracking Accreditation · UAE" },
                  ].map((item) => (
                    <div key={item.label} style={{ display: "flex", gap: "1rem", borderBottom: `1px solid ${t.border}`, paddingBottom: "0.7rem" }}>
                      <span style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: t.gold, fontWeight: 700, minWidth: "95px", paddingTop: "2px" }}>{item.label}</span>
                      <span style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.88rem", lineHeight: 1.5 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div>
              <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", marginTop: "3rem", background: t.border }}>
                {DATA.stats.map((stat) => (
                  <div key={stat.label} style={{ background: t.bg, padding: "1.4rem 1.5rem", textAlign: "center" }}>
                    <div style={{ fontSize: "2rem", fontFamily: "var(--font-portfolio-display), Georgia, serif", fontWeight: 700, color: t.gold }}>{stat.value}</div>
                    <div style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", marginTop: "0.25rem" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* ── SERVICES ── */}
        <section id="services">
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>What I Do</p>
              <h2 style={s.h2}>Services</h2>
              <div style={s.rule} />
            </div>
            <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
              {DATA.services.map((service) => (
                <div key={service.title}>
                  <div className="card-hover" style={{ ...s.card, height: "100%" }}>
                    <h3 style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "1.05rem", color: t.text, marginBottom: "0.7rem", fontWeight: 700 }}>{service.title}</h3>
                    <p style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.9rem", lineHeight: 1.75 }}>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills">
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Expertise</p>
              <h2 style={s.h2}>Technical Skills</h2>
              <div style={s.rule} />
            </div>
            <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
              {DATA.skills.map((skill) => (
                <div key={skill.category}>
                  <div className="card-hover" style={{ ...s.card, height: "100%" }}>
                    <div style={{ fontSize: "1.6rem", marginBottom: "0.6rem" }}>{skill.icon}</div>
                    <h3 style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "1rem", color: t.text, marginBottom: "0.9rem", fontWeight: 700 }}>{skill.category}</h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                      {skill.items.map((item) => (
                        <span key={item} className="tag" style={{ background: `${t.gold}13`, color: t.gold, border: `1px solid ${t.gold}28` }}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" style={{ background: t.bgAlt, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Career History</p>
              <h2 style={s.h2}>Experience</h2>
              <div style={s.rule} />
            </div>
            <div style={{ position: "relative", paddingLeft: "2rem" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "1px", background: t.timelineLine }} />
              {DATA.experience.map((exp, i) => (
                <div key={i}>
                  <div style={{ position: "relative", marginBottom: "2.5rem" }}>
                    <div className="timeline-dot" />
                    <div className="card-hover" style={{ ...s.card, background: t.bg }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.4rem" }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                            <h3 style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: t.text }}>{exp.role}</h3>
                            {exp.badge && (
                              <span className="tag" style={{ background: `${t.gold}22`, color: t.gold, border: `1px solid ${t.gold}45`, fontSize: "0.6rem" }}>↑ {exp.badge}</span>
                            )}
                          </div>
                          <p style={{ color: t.gold, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.82rem", fontWeight: 600, marginTop: "2px" }}>{exp.company} · {exp.location}</p>
                        </div>
                        <span className="tag" style={{ background: `${exp.color}13`, color: t.gold, border: `1px solid ${exp.color}30`, whiteSpace: "nowrap" }}>{exp.period}</span>
                      </div>
                      <ul style={{ marginTop: "0.9rem", paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                        {exp.bullets.map((b, j) => (
                          <li key={j} style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.88rem", lineHeight: 1.72 }}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements strip */}
            <div>
              <div style={{ marginTop: "1rem" }}>
                <p style={{ ...s.eyebrow, marginBottom: "1.2rem" }}>Key Achievements</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(240px, 100%), 1fr))", gap: "1px", background: t.border }}>
                  {DATA.achievements.map((a) => (
                    <div key={a.metric} style={{ background: t.bg, padding: "1rem 1.2rem", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                      <span style={{ fontSize: "1.1rem", marginTop: "1px" }}>{a.icon}</span>
                      <div>
                        <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.82rem", fontWeight: 700, color: t.gold }}>{a.metric}</p>
                        <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.78rem", color: t.textMuted, marginTop: "1px" }}>{a.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects">
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Portfolio</p>
              <h2 style={s.h2}>Projects</h2>
              <div style={s.rule} />
            </div>
            <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.25rem" }}>
              {DATA.projects.map((proj) => (
                <div key={proj.title}>
                  <div className="card-hover" style={{ ...s.card, display: "flex", flexDirection: "column", height: "100%" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.6rem" }}>
                      <h3 style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: t.text }}>
                        <span aria-hidden="true" style={{ marginRight: "0.4rem" }}>{proj.emoji}</span>{proj.title}
                      </h3>
                      {proj.highlight && (
                        <span className="tag" style={{ background: `${t.gold}13`, color: t.gold, border: `1px solid ${t.gold}28`, whiteSpace: "nowrap", fontSize: "0.6rem" }}>{proj.highlight}</span>
                      )}
                    </div>
                    <p style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.88rem", lineHeight: 1.72, flex: 1, marginBottom: "1.1rem" }}>{proj.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "1.1rem" }}>
                      {proj.tags.map((tag) => (
                        <span key={tag} className="tag" style={{ background: `${t.gold}0C`, color: t.textMuted, border: `1px solid ${t.border}` }}>{tag}</span>
                      ))}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "auto" }}>
                      {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" className="btn-outline"><IconGithub /> Code</a>}
                      {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" className="btn-outline"><IconExternal /> Demo</a>}
                      {proj.website && <a href={proj.website} target="_blank" rel="noreferrer" className="btn-outline"><IconExternal /> Visit {proj.title}</a>}
                      {!proj.github && !proj.demo && !proj.website && <span style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.72rem", color: t.textSubtle, letterSpacing: "0.1em", fontStyle: "italic" }}>{proj.linkNote ?? "Private · Internal"}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ── EDUCATION ── */}
        <section id="education">
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Credentials</p>
              <h2 style={s.h2}>Education &amp; Certifications</h2>
              <div style={s.rule} />
            </div>
            <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
              {DATA.education.map((item) => (
                <div key={item.credential}>
                  <div className="card-hover" style={{ ...s.card, height: "100%" }}>
                    <span className="tag" style={{ background: `${t.gold}13`, color: t.gold, border: `1px solid ${t.gold}28` }}>{item.year}</span>
                    <h3 style={{ fontFamily: "var(--font-portfolio-display), Georgia, serif", fontSize: "1.02rem", color: t.text, margin: "0.8rem 0 0.4rem", fontWeight: 700 }}>{item.credential}</h3>
                    <p style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.88rem", lineHeight: 1.7 }}>{item.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" style={{ background: t.bgAlt, borderTop: `1px solid ${t.border}` }}>
          <div style={s.section}>
            <div>
              <p style={s.eyebrow}>Get In Touch</p>
              <h2 style={s.h2}>Contact</h2>
              <div style={s.rule} />
            </div>
            <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "3rem" }}>
              <div>
                <p style={{ color: t.textMuted, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.95rem", lineHeight: 1.85, marginBottom: "2rem" }}>
                  Open to backend engineering roles, Moodle development, technical consulting, and SaaS collaboration. I respond within 24 hours.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", marginBottom: "2rem" }}>
                  {[
                    { label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
                    { label: "Phone", value: DATA.phone, href: `tel:${DATA.phone.replace(/\s/g, "")}` },
                    { label: "Location", value: DATA.location, href: null },
                  ].map((c) => (
                    <div key={c.label}>
                      <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: t.gold, fontWeight: 700, marginBottom: "3px" }}>{c.label}</p>
                      {c.href ? <a href={c.href} style={{ color: t.text, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", textDecoration: "none", fontSize: "0.92rem" }}>{c.value}</a>
                        : <span style={{ color: t.text, fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.92rem" }}>{c.value}</span>}
                    </div>
                  ))}
                </div>
                <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: t.gold, fontWeight: 700, marginBottom: "0.9rem" }}>Quick Connect</p>
                <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                  <a href={DATA.cvUrl} download="Marwan_Elmallah_CV.pdf" className="btn-gold" style={{ display: "inline-flex", alignItems: "center", gap: "5px", textDecoration: "none" }}>
                    <IconDownload /> Download CV
                  </a>
                  <a href={DATA.whatsapp} target="_blank" rel="noreferrer" className="btn-outline" style={{ color: t.whatsapp, borderColor: t.whatsapp }}><IconWhatsApp /> WhatsApp</a>
                  <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="btn-outline">LinkedIn</a>
                  <a href={DATA.github} target="_blank" rel="noreferrer" className="btn-outline"><IconGithub /> GitHub</a>
                </div>
              </div>

              <div>
                {hasContactForm ? (
                  <>
                    <noscript><p>Email is available if JavaScript is turned off.</p></noscript>
                    <form className="contact-form" onSubmit={handleSubmit} aria-label="Send a message" aria-busy={formStatus === "sending"}>
                      <div className="form-name-email">
                        <div><label htmlFor="contact-name">Name</label><input name="name" id="contact-name" type="text" autoComplete="name" placeholder="Your name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                        <div><label htmlFor="contact-email">Email</label><input name="email" id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
                      </div>
                      <div><label htmlFor="contact-subject">Subject</label><input name="subject" id="contact-subject" type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} /></div>
                      <div><label htmlFor="contact-message">Message</label><textarea name="message" id="contact-message" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /></div>
                      <p className="form-status" role="status" style={{ color: t.text }}>
                        {formStatus === "success" && "Message sent."}
                        {formStatus === "error" && <>Message not sent. <a href={`mailto:${DATA.email}`}>Email me</a> or try WhatsApp instead.</>}
                      </p>
                      <button className="btn-gold" type="submit" disabled={formStatus === "sending"}>{formStatus === "sending" ? "Sending..." : "Send Message"}</button>
                    </form>
                  </>
                ) : (
                  <div className="contact-fallback" style={s.card}>
                    <p>For project inquiries or job opportunities, email me directly.</p>
                    <a href={`mailto:${DATA.email}`} className="btn-outline">Email me</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        </main>

        {/* ── FOOTER ── */}
        <footer style={{ borderTop: `1px solid ${t.border}`, padding: "1.8rem 2rem", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-portfolio-body), system-ui, sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", color: t.textSubtle, textTransform: "uppercase" }}>
            © 2026 Marwan Elmallah · Customer Delivery & IT Coordination Specialist · Backend Engineer · Dubai, UAE
          </p>
        </footer>

      </div>
    </>
  );
}
