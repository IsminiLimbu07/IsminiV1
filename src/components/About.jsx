import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import DotPhoto from "./DotPhoto";
import { FiMapPin } from "react-icons/fi";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0  },
};

const TERMINAL_LINES = [
  { text: "$ whoami",                         type: "cmd" },
  { text: "> ismini limbu — full-stack dev",  type: "out" },
  { text: "$ location",                       type: "cmd" },
  { text: "> dharan, nepal 🇳🇵",              type: "out" },
  { text: "$ degree",                         type: "cmd" },
  { text: "> bsc (hons) computing — yr 2/3",  type: "out" },
  { text: "$ experience",                     type: "cmd" },
  { text: "> it support intern @ iic",        type: "out" },
  { text: "$ stack",                          type: "cmd" },
  { text: "> react native · node · java ee",  type: "out" },
  { text: "> postgresql · mongodb · express", type: "out" },
  { text: "$ status",                         type: "cmd" },
  { text: "> open to remote internships ✓",   type: "out" },
];

const CHAR_SPEED = 30;
const LINE_PAUSE = 180;

function Terminal() {
  const containerRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [done, setDone]   = useState(false);

  useEffect(() => {
    let cancelled = false;

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    async function run() {
      // reset in case of strict-mode double fire
      setLines([]);
      setDone(false);

      for (let i = 0; i < TERMINAL_LINES.length; i++) {
        if (cancelled) return;
        const full = TERMINAL_LINES[i].text;

        // push empty slot for this line
        setLines((prev) => {
          const next = [...prev];
          next[i] = "";
          return next;
        });

        for (let c = 1; c <= full.length; c++) {
          if (cancelled) return;
          await sleep(CHAR_SPEED);
          setLines((prev) => {
            const next = [...prev];
            next[i] = full.slice(0, c);
            return next;
          });
        }

        await sleep(LINE_PAUSE);
      }

      if (!cancelled) setDone(true);
    }

    run();

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div style={{
      background: "var(--bg-card)",
      border: "1px solid var(--border)",
      borderRadius: "10px",
      overflow: "hidden",
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
      fontSize: "0.82rem",
    }}>
      {/* title bar */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "10px 14px",
        borderBottom: "1px solid var(--border)",
        background: "rgba(255,255,255,0.03)",
      }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
        <span style={{ marginLeft: "auto", fontSize: "0.7rem", color: "var(--text-dim)", letterSpacing: "0.05em" }}>
          ismini@portfolio ~ zsh
        </span>
      </div>

      {/* body */}
      <div ref={containerRef} style={{
        padding: "1.2rem 1.4rem",
        minHeight: "280px",
        maxHeight: "320px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "0.35rem",
      }}>
        {lines.map((text, i) => {
          const lineType = TERMINAL_LINES[i]?.type;
          const isLast   = i === lines.length - 1;
          const isTyping = isLast && !done;
          return (
            <div key={i} style={{
              color: lineType === "cmd" ? "var(--gold)" : "var(--text-muted)",
              lineHeight: 1.7,
              whiteSpace: "pre",
            }}>
              {text}
              {isTyping && (
                <span style={{
                  display: "inline-block",
                  width: "7px",
                  height: "13px",
                  background: lineType === "cmd" ? "var(--gold)" : "var(--text-muted)",
                  marginLeft: "2px",
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }} />
              )}
            </div>
          );
        })}

        {done && (
          <div style={{ color: "var(--gold)" }}>
            ${" "}
            <span style={{
              display: "inline-block",
              width: "7px",
              height: "13px",
              background: "var(--gold)",
              marginLeft: "2px",
              verticalAlign: "middle",
              animation: "blink 1s step-end infinite",
            }} />
          </div>
        )}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* Social proof strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "1.1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.6rem",
          flexWrap: "wrap",
        }}
      >
        {[
          "Itahari International College",
          "London Metropolitan University",
          "Dharan, Nepal",
          "BSc (Hons) Computing",
        ].map((item, i, arr) => (
          <span key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{
              fontSize: "0.78rem",
              fontWeight: 500,
              color: "var(--text-muted)",
              letterSpacing: "0.04em",
            }}>
              {item}
            </span>
            {i < arr.length - 1 && (
              <span style={{ color: "var(--text-dim)", fontSize: "0.7rem" }}>·</span>
            )}
          </span>
        ))}
      </motion.div>

      {/* About section */}
      <section id="about" style={{ padding: "7rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: "0.78rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: "0.6rem",
            }}
          >
            — About Me
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="section-heading"
            style={{ marginBottom: "3.5rem" }}
          >
            Who I <span>am.</span>
          </motion.h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3.5rem",
            alignItems: "start",
          }}>
            {/* Left */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.12 } },
              }}
            >
              <motion.div variants={fadeUp} transition={{ duration: 0.7 }} style={{ marginBottom: "1.8rem" }}>
                <DotPhoto src="/photo.jpg" />
              </motion.div>

              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.55 }}
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.85,
                  color: "var(--text-muted)",
                  marginBottom: "2rem",
                }}
              >
                My stack spans{" "}
                <Highlight>React Native</Highlight>,{" "}
                <Highlight>Node.js</Highlight>,{" "}
                <Highlight>Java EE</Highlight>, and{" "}
                <Highlight>PostgreSQL</Highlight>. I care deeply about building
                for communities that are often overlooked by mainstream tech.
              </motion.p>

              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
              >
                <span style={pillStyle}>
                  <FiMapPin style={{ color: "var(--gold)", fontSize: "0.9rem" }} />
                  <span> Dharan, Nepal</span>
                </span>
                <span style={pillStyle}>
                  <FaGraduationCap style={{ color: "var(--gold)", fontSize: "0.9rem" }} />
                  <span> Graduating June 2027</span>
                </span>
                <span style={pillStyle}>
                  <FaBriefcase style={{ color: "var(--gold)", fontSize: "0.9rem" }} />
                  <span> Open to remote roles</span>
                </span>
              </motion.div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.55 }}
                className="card"
                style={{
                  padding: "1.2rem 1.4rem",
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                }}
              >
                I am a second-year computing student at{" "}
                <Highlight>London Metropolitan University</Highlight>, studying through{" "}
                <Highlight>Itahari International College</Highlight> in Dharan, Nepal. I build
                full-stack apps focused on real-world impact — from community health platforms
                to property rental systems.
              </motion.div>

              <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
                <Terminal />
              </motion.div>

              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="card"
                style={{
                  padding: "1.6rem 1.4rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                }}
              >
                <span style={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "var(--text-dim)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>
                  Reach me directly
                </span>
                
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=isminilimbu07@gmail.com"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "var(--gold)",
                    textDecoration: "none",
                    letterSpacing: "-0.01em",
                  }}
                >
                  isminilimbu07@gmail.com
                </a>
                <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                  Replies within 24 hours
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function Highlight({ children }) {
  return (
    <span style={{ color: "var(--text)", fontWeight: 500 }}>{children}</span>
  );
}

const pillStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.4rem",
  padding: "0.35rem 0.9rem",
  borderRadius: "9999px",
  border: "1px solid var(--border)",
  fontSize: "0.78rem",
  color: "var(--text-muted)",
  background: "var(--bg-card)",
};