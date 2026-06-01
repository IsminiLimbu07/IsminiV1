import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiX, FiPlay } from "react-icons/fi";

const PROJECTS = [
  {
    name: "AshaSetu",
    desc: "Production health app for Nepal — campaigns, volunteers, and Khalti payments serving real communities.",
    tags: ["React Native", "Node.js", "PostgreSQL", "Expo", "REST API"],
    role: "Backend & API Integration",
    highlights: [
      "Push notifications",
      "Khalti payment gateway",
      "Admin dashboard",
      "Volunteer approval",
      "Community chat",
      "Event management with image upload",
    ],
    team: "Team of 4",
    github: "https://github.com/IsminiLimbu07/SYP",
    demo: "#",
    featured: true,
    caseStudy: {
      problem:
        "Rural communities in Nepal lacked a unified digital platform to coordinate health campaigns, recruit volunteers, and collect donations — causing fragmented outreach and low participation.",
      solution:
        "AshaSetu (Bridge of Hope) is a React Native app that connects health workers, volunteers, and donors in one platform. Built a full REST API with Node.js and PostgreSQL, integrated Khalti (Nepal's leading payment gateway), and added real-time push notifications for campaign alerts.",
      role:
        "As backend lead, I designed the entire API architecture, wrote all 20+ endpoints, set up the PostgreSQL schema on Neon DB, integrated Khalti's payment API, and configured Expo push notifications. Also built the admin dashboard for campaign and volunteer management.",
      challenge:
        "Khalti's sandbox environment had undocumented edge cases that caused silent payment failures. I debugged the issue by intercepting raw HTTP responses, found a missing header requirement in their docs, and fixed it — saving the team 2 days of blocked work.",
      outcome:
        "Deployed and demonstrated to 30+ students and faculty at Itahari International College. Received direct feedback from community health workers on usability. Currently preparing for public release.",
    },
  },
  {
    name: "KHOJ",
    desc: "Property rental platform built with Java EE — find and list rooms with ease.",
    tags: ["Java EE", "JSP/Servlets", "Jakarta EE", "DAO Pattern"],
    role: "Frontend & UI Design",
    highlights: [
      "9 DAO classes",
      "Room listings",
      "Authentication",
      "Warm UI design",
    ],
    team: "Team of 2",
    github: "https://github.com/nitesh-afk/KHOJ",
    demo: "#",
    featured: false,
    caseStudy: null,
  },
{
  name: "Library Management System",
  desc: "Full-stack MERN application with JWT authentication and role-based access for students, librarians, and admins.",
  tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
  role: "Full-Stack Developer",
  highlights: [
    "Built 12+ REST API endpoints for books, members, and loans",
    "Implemented JWT authentication with 3 user roles",
    "Optimized MongoDB schema with indexed search for faster queries",
    "Deployed frontend on Netlify with CI/CD integration"
  ],
  team: "Solo",
  github: "https://github.com/IsminiLimbu07/Library-Management-System",
  demo: "https://isminibooksphere.netlify.app/",
  featured: true,
  caseStudy: null,
},
{
name: "Finance Tracker",
desc: "Personal finance management app — track expenses, incomes, and budgets easily.",
tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "Chart.js"],
role: "Frontend & UI Design",
highlights: [
"Expense CRUD with categories and tags",
"Auth with JWT and protected routes",
"Interactive charts and analytics",
"Responsive, minimal UI with focus on clarity"
],
team: "Solo / Team of 2",
github: "https://github.com/IsminiLimbu07/Finance-Tracker.git",
demo: "#",
featured: false,
caseStudy: null
},

];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0  },
};

export default function Projects() {
  const [activeCase, setActiveCase] = useState(null);

  return (
    <>
      <section
        id="projects"
        style={{
          padding: "7rem 1.5rem",
          borderTop: "1px solid var(--border)",
        }}
      >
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
            — What I Have Built
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="section-heading"
            style={{ marginBottom: "3.5rem" }}
          >
            Projects<span>.</span>
          </motion.h2>

          {/* Featured project — AshaSetu full width */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: "1.25rem" }}
          >
            <FeaturedCard
              project={PROJECTS[0]}
              onCaseStudy={() => setActiveCase(PROJECTS[0])}
            />
          </motion.div>

          {/* Rest of projects grid */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } },
            }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {PROJECTS.slice(1).map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case study modal */}
      <AnimatePresence>
        {activeCase && (
          <CaseStudyModal
            project={activeCase}
            onClose={() => setActiveCase(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Featured card (AshaSetu) ─────────────────────────── */
function FeaturedCard({ project, onCaseStudy }) {
  const { emoji, name, desc, tags, role, highlights, team, github, demo } = project;

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderTop: "3px solid var(--gold)",
        borderRadius: "12px",
        padding: "2rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "2rem",
        position: "relative",
        transition: "box-shadow 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(245,166,35,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Featured label was absolute — moved inline next to title below */}

      {/* Left */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
          <span style={{ fontSize: "1.6rem" }}>{emoji}</span>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
            {name}
          </h3>
          <span aria-hidden="true" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gold)", background: "rgba(245,166,35,0.08)", padding: "4px 8px", borderRadius: "9999px", border: "1px solid rgba(245,166,35,0.12)", marginLeft: "8px" }}>
            Featured
          </span>
        </div>
        <p style={{ fontSize: "0.92rem", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "1.2rem" }}>
          {desc}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.2rem" }}>
          {tags.map((tag) => (
            <span key={tag} className="badge">{tag}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <a href={github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: "0.8rem", padding: "0.5rem 1rem" }}>
            <FiGithub /> GitHub
          </a>
          <a href={demo} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.8rem", padding: "0.5rem 1rem" }}>
            <FiPlay /> Live Demo
          </a>
          <button
            onClick={onCaseStudy}
            style={{
              background: "transparent",
              border: "1.5px solid var(--border)",
              color: "var(--text-muted)",
              fontSize: "0.8rem",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--gold)";
              e.currentTarget.style.color = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-muted)";
            }}
          >
            Read Case Study
          </button>
        </div>
      </div>

      {/* Right — highlights + meta */}
      <div>
        {/* Video placeholder */}
        <div
          style={{
            width: "100%",
            aspectRatio: "16/9",
            borderRadius: "10px",
            background: "var(--gold-dim)",
            border: "1px dashed rgba(245,166,35,0.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            marginBottom: "1.2rem",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: "0.75rem", color: "var(--gold)", fontWeight: 600 }}>
          </span>
          <span style={{ fontSize: "0.65rem", color: "var(--text-dim)" }}>
            
            <iframe
              src="https://www.loom.com/embed/e9c752ab3fbe4126a16373ba39bc7b00"
              style={{
                width: "100%",
                height: "400px",
                border: "none",
                borderRadius: "12px",
              }}
              allowFullScreen
            />
            
          </span>
        </div>

        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          {highlights.map((h) => (
            <li key={h} style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span style={{ color: "var(--gold)", fontSize: "0.6rem" }}>◆</span>
              {h}
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--gold)", background: "var(--gold-dim)", padding: "3px 10px", borderRadius: "9999px" }}>
            {role}
          </span>
          <span style={{ fontSize: "0.72rem", color: "var(--text-dim)", fontWeight: 500, padding: "3px 10px" }}>
            {team}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Regular project card ─────────────────────────────── */
function ProjectCard({ project }) {
  const { emoji, name, desc, tags, role, highlights, team, github, demo } = project;

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      whileHover="hovered"
      initial="rest"
      animate="rest"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "1.6rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(245,166,35,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <motion.div
        variants={{ rest: { scaleX: 0, originX: 0 }, hovered: { scaleX: 1, originX: 0 } }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "2px",
          background: "var(--gold)",
          borderRadius: "12px 12px 0 0",
        }}
      />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontSize: "1.4rem" }}>{emoji}</span>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.2 }}>
            {name}
          </h3>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
          <IconBtn href={github} label="GitHub"><FiGithub /></IconBtn>
          {demo && <IconBtn href={demo} label="Live Demo"><FiExternalLink /></IconBtn>}
        </div>
      </div>

      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
        {desc}
      </p>

      {highlights.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          {highlights.map((h) => (
            <li key={h} style={{ fontSize: "0.78rem", color: "var(--text-dim)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span style={{ color: "var(--gold)", fontSize: "0.6rem" }}>◆</span>
              {h}
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: "auto", paddingTop: "0.8rem", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
        <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--gold)", background: "var(--gold-dim)", padding: "3px 10px", borderRadius: "9999px" }}>
          {role}
        </span>
        <span style={{ fontSize: "0.72rem", color: "var(--text-dim)", fontWeight: 500 }}>
          {team}
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {tags.map((tag) => (
          <span key={tag} style={{ fontSize: "0.7rem", padding: "3px 9px", borderRadius: "9999px", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Case study modal ─────────────────────────────────── */
function CaseStudyModal({ project, onClose }) {
  const { emoji, name, caseStudy } = project;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(6px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderTop: "3px solid var(--gold)",
          borderRadius: "16px",
          padding: "2.5rem",
          maxWidth: "680px",
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.2rem",
            right: "1.2rem",
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "6px 8px",
            cursor: "pointer",
            color: "var(--text-muted)",
            fontSize: "1rem",
            display: "flex",
            alignItems: "center",
          }}
        >
          <FiX />
        </button>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "2rem" }}>
          <span style={{ fontSize: "1.8rem" }}>{emoji}</span>
          <div>
            <p style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Case Study
            </p>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--text)" }}>{name}</h3>
          </div>
        </div>

        {/* Sections */}
        {[
          { label: "The Problem",    content: caseStudy.problem   },
          { label: "The Solution",   content: caseStudy.solution  },
          { label: "My Role",        content: caseStudy.role      },
          { label: "Key Challenge",  content: caseStudy.challenge },
          { label: "Outcome",        content: caseStudy.outcome   },
        ].map(({ label, content }) => (
          <div key={label} style={{ marginBottom: "1.6rem" }}>
            <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              {label}
            </p>
            <p style={{ fontSize: "0.92rem", color: "var(--text-muted)", lineHeight: 1.8 }}>
              {content}
            </p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ── Icon button ──────────────────────────────────────── */
function IconBtn({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "32px",
        height: "32px",
        borderRadius: "8px",
        border: "1px solid var(--border)",
        color: "var(--text-muted)",
        fontSize: "0.95rem",
        textDecoration: "none",
        transition: "color 0.2s, border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--gold)";
        e.currentTarget.style.borderColor = "var(--gold)";
        e.currentTarget.style.background = "var(--gold-dim)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--text-muted)";
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.background = "transparent";
      }}
    >
      {children}
    </a>
  );
}