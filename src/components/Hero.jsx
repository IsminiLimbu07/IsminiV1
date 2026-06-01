import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

const ROLES = [
  "Backend Developer",
  "Full-Stack Builder",
  "React Native Developer",
  "CS Student in Nepal",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="dot-pattern"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "80px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, var(--bg) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-60%, -55%)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
        initial="hidden"
        animate="show"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "780px",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          style={{
            fontSize: "0.82rem",
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: "1.1rem",
          }}
        >
          Portfolio 2026
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(3rem, 9vw, 6.5rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "1.4rem",
          }}
        >
          {"Hi, I'm "}
          <span style={{ color: "var(--gold)" }}>Ismini.</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: "1.2rem", minHeight: "2.4rem" }}
        >
          <Typewriter words={ROLES} />
        </motion.div>

        {/* NEW: stronger tagline */}
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          style={{
            fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
            color: "var(--text-muted)",
            lineHeight: 1.7,
            maxWidth: "560px",
            margin: "0 auto 1.2rem",
          }}
        >
          Second-year Computing student from Nepal, building things that actually matter.
        </motion.p>

        {/* NEW: availability badge */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "2.2rem" }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--gold)",
              background: "var(--gold-dim)",
              border: "1px solid rgba(245,166,35,0.3)",
              padding: "5px 14px",
              borderRadius: "9999px",
              letterSpacing: "0.04em",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "var(--gold)",
                display: "inline-block",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            Available for internships and remote roles
          </span>
          <style>{`
            @keyframes pulse {
              0%, 100% { opacity: 1; transform: scale(1); }
              50%       { opacity: 0.4; transform: scale(0.8); }
            }
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50%       { opacity: 0; }
            }
          `}</style>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            View My Work
          </a>
          <a
            href="/Ismini_Limbu_CV.pdf"
            download
            className="btn-outline"
          >
            Download CV
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "4rem" }}
        >
          <ScrollHint />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Typewriter({ words, speed = 70, pause = 1800, deleteSpeed = 40 }) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx > 0) {
      const t = setTimeout(() => setCharIdx((c) => c - 1), deleteSpeed);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
  }, [charIdx, deleting, wordIdx, words, speed, pause, deleteSpeed]);

  useEffect(() => {
    setDisplay(words[wordIdx].slice(0, charIdx));
  }, [charIdx, wordIdx, words]);

  return (
    <p
      style={{
        fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
        fontWeight: 500,
        color: "var(--text)",
        letterSpacing: "-0.01em",
      }}
    >
      {display}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          height: "1.2em",
          background: "var(--gold)",
          marginLeft: "3px",
          verticalAlign: "middle",
          borderRadius: "1px",
          animation: "blink 1s step-end infinite",
        }}
      />
    </p>
  );
}

function ScrollHint() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        opacity: 0.4,
      }}
    >
      <span
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "var(--text-muted)",
          textTransform: "uppercase",
        }}
      >
        scroll
      </span>
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
      >
        <FiArrowDown style={{ color: "var(--text-muted)", fontSize: "1rem" }} />
      </motion.div>
    </div>
  );
}