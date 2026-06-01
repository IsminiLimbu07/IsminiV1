import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { label: "About",     href: "#about"     },
  { label: "Skills",    href: "#skills"    },
  { label: "Projects",  href: "#projects"  },
  { label: "Education", href: "#education" },
  { label: "Contact",   href: "#contact"   },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled,   setScrolled]   = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen,   setMenuOpen]   = useState(false);

  // Solid navbar after scrolling 60px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.querySelector(href)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backdropFilter: scrolled ? "blur(14px)" : "none",
          backgroundColor: scrolled ? "var(--bg-nav)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          transition: "background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            whileHover={{ scale: 1.04 }}
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.3rem",
              fontWeight: 700,
              color: "var(--gold)",
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            Ismini.
          </motion.a>

          {/* Desktop links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
            }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <NavLink
                key={href}
                label={label}
                href={href}
                active={activeSection === href}
                onClick={() => handleNavClick(href)}
              />
            ))}

            {/* Dark mode toggle */}
            <DarkToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>

          {/* Mobile: toggle + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div className="show-mobile">
              <DarkToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>
            <button
              className="show-mobile"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text)",
                fontSize: "1.4rem",
                display: "flex",
                alignItems: "center",
              }}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              right: 0,
              zIndex: 49,
              background: "var(--bg-nav)",
              backdropFilter: "blur(14px)",
              borderBottom: "1px solid var(--border)",
              padding: "1.25rem 1.5rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.1rem",
            }}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                style={{
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: activeSection === href ? 600 : 400,
                  color: activeSection === href ? "var(--gold)" : "var(--text)",
                  padding: "0.25rem 0",
                  borderLeft: activeSection === href
                    ? "2px solid var(--gold)"
                    : "2px solid transparent",
                  paddingLeft: "0.75rem",
                  transition: "color 0.2s, border-color 0.2s",
                }}
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive helpers — inline so no extra CSS file needed */}
      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile   { display: none  !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none  !important; }
          .show-mobile   { display: flex  !important; }
        }
      `}</style>
    </>
  );
}

/* ── Sub-components ───────────────────────────────────── */

function NavLink({ label, href, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "0.875rem",
        fontWeight: 500,
        color: active ? "var(--gold)" : "var(--text-muted)",
        position: "relative",
        padding: "4px 0",
        transition: "color 0.2s ease",
        letterSpacing: "0.01em",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.color = "var(--text)";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.color = "var(--text-muted)";
      }}
    >
      {label}
      {/* Animated underline */}
      <motion.span
        layoutId="nav-underline"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1.5px",
          background: "var(--gold)",
          borderRadius: "9999px",
          display: active ? "block" : "none",
        }}
      />
      {/* Hover underline (CSS) */}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1.5px",
          background: "var(--gold)",
          borderRadius: "9999px",
          transform: "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.25s ease",
          display: active ? "none" : "block",
        }}
        className="nav-hover-line"
      />
    </button>
  );
}

function DarkToggle({ darkMode, setDarkMode }) {
  return (
    <motion.button
      onClick={() => setDarkMode(!darkMode)}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
      aria-label="Toggle dark mode"
      style={{
        background: "var(--gold-dim)",
        border: "1px solid var(--gold)",
        borderRadius: "8px",
        padding: "6px 8px",
        cursor: "pointer",
        color: "var(--gold)",
        fontSize: "1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s ease",
      }}
    >
      {darkMode ? <FiSun /> : <FiMoon />}
    </motion.button>
  );
}