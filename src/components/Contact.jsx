import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";

// ─── TODO: Replace these with your real EmailJS credentials ───
const EMAILJS_SERVICE_ID  = "service_0qupnjz";
const EMAILJS_TEMPLATE_ID = "template_qe071ke";
const EMAILJS_PUBLIC_KEY  = "YK_Zy8ynRuKlss2z4";
// ──────────────────────────────────────────────────────────────

const SOCIALS = [
  {
    icon: <FiGithub />,
    label: "GitHub",
    href: "https://github.com/IsminiLimbu07?tab=overview&from=2025-10-01&to=2025-10-31", 
  },
  {
    icon: <FiLinkedin />,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ismini-laksamba-289336330/", 
  },
  {
    icon: <FiMail />,
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=isminilimbu07@gmail.com", 
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
};

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [fields, setFields] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFields({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "7rem 1.5rem",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: "620px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Label */}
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
          — Get In Touch
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="section-heading"
          style={{ marginBottom: "0.8rem" }}
        >
          Let us build <span>something.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          style={{
            fontSize: "0.95rem",
            color: "var(--text-muted)",
            lineHeight: 1.7,
            marginBottom: "3rem",
          }}
        >
          Open to internships, entry-level roles, and cool collaborations.
        </motion.p>

        {/* Form */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            textAlign: "left",
            marginBottom: "2.5rem",
          }}
        >
          {/* Name */}
          <motion.div variants={fadeUp} transition={{ duration: 0.45 }}>
            <label style={labelStyle}>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={fields.name}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--gold)";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
              }}
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={fadeUp} transition={{ duration: 0.45 }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={fields.email}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--gold)";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
              }}
            />
          </motion.div>

          {/* Message */}
          <motion.div variants={fadeUp} transition={{ duration: 0.45 }}>
            <label style={labelStyle}>Message</label>
            <textarea
              name="message"
              placeholder="What would you like to work on?"
              value={fields.message}
              onChange={handleChange}
              required
              rows={5}
              style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--gold)";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
              }}
            />
          </motion.div>

          {/* Submit button */}
          <motion.div variants={fadeUp} transition={{ duration: 0.45 }}>
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
              whileTap={{ scale: status === "sending" ? 1 : 0.97 }}
              style={{
                width: "100%",
                padding: "0.8rem 1.5rem",
                background: status === "sending" ? "var(--gold-dim)" : "var(--gold)",
                color: status === "sending" ? "var(--gold)" : "#000",
                border: "none",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: status === "sending" ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                transition: "background 0.2s ease, color 0.2s ease",
              }}
            >
              <FiSend style={{ fontSize: "0.95rem" }} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>
          </motion.div>

          {/* Status messages */}
          {status === "success" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontSize: "0.85rem",
                color: "#4ade80",
                textAlign: "center",
                padding: "0.6rem",
                borderRadius: "8px",
                background: "rgba(74, 222, 128, 0.08)",
                border: "1px solid rgba(74, 222, 128, 0.2)",
              }}
            >
              Message sent! I will get back to you soon.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontSize: "0.85rem",
                color: "#f87171",
                textAlign: "center",
                padding: "0.6rem",
                borderRadius: "8px",
                background: "rgba(248, 113, 113, 0.08)",
                border: "1px solid rgba(248, 113, 113, 0.2)",
              }}
            >
              Something went wrong. Please try emailing me directly.
            </motion.p>
          )}
        </motion.form>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", letterSpacing: "0.1em" }}>
            OR FIND ME ON
          </span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          {SOCIALS.map(({ icon, label, href }) => (
            <SocialBtn key={label} href={href} label={label}>
              {icon}
            </SocialBtn>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SocialBtn({ href, label, children }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.94 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.4rem",
        padding: "0.55rem 1.1rem",
        borderRadius: "8px",
        border: "1px solid var(--border)",
        color: "var(--text-muted)",
        background: "var(--bg-card)",
        fontSize: "0.85rem",
        fontWeight: 500,
        textDecoration: "none",
        transition: "color 0.2s ease, border-color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--gold)";
        e.currentTarget.style.borderColor = "var(--gold)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--text-muted)";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      {children}
      <span>{label}</span>
    </motion.a>
  );
}

// ─── Shared input styles ───────────────────────────────
const inputStyle = {
  width: "100%",
  padding: "0.7rem 1rem",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "var(--bg-card)",
  color: "var(--text)",
  fontSize: "0.9rem",
  fontFamily: "Inter, sans-serif",
  transition: "border-color 0.2s ease",
};

const labelStyle = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 600,
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  marginBottom: "0.4rem",
};