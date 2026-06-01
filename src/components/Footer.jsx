import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "2.5rem 1.5rem" }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Email — visible and clickable */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=isminilimbu07@gmail.com" // TODO: replace
          style={{
            fontSize: "0.88rem",
            color: "var(--text-muted)",
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-muted)"}
        >
          isminilimbu07@gmail@email.com 
        </a>

        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
          <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1rem", fontWeight: 700, color: "var(--gold)" }}>
            Ismini.
          </span>
          <span style={{ color: "var(--text-dim)", fontSize: "0.82rem" }}>
            · Designed and built with
          </span>
          <FiHeart style={{ color: "var(--gold)", fontSize: "0.8rem" }} />
          <span style={{ color: "var(--text-dim)", fontSize: "0.82rem" }}>
            in Dharan, Nepal 🇳🇵
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
            © {year} Ismini. All rights reserved.
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.72rem",
              fontWeight: 600,
              color: "var(--gold)",
              background: "var(--gold-dim)",
              border: "1px solid rgba(245,166,35,0.3)",
              padding: "3px 10px",
              borderRadius: "9999px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--gold)",
                display: "inline-block",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            Open to opportunities
          </span>
        </div>
      </motion.div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.85); }
        }
      `}</style>
    </footer>
  );
}