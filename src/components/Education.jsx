import { motion } from "framer-motion";

const TIMELINE = [
  {
    period: "2024 – 2027 (Expected)",
    institution: "London Metropolitan University",
    via: "via Itahari International College",
    location: "Dharan, Nepal",
    degree: "BSc (Hons) Computing",
    modules: [
      "Advanced Programming",
      "Software Engineering",
      "Professional & Ethical Issues",
      "Smart Data Discovery",
      "Cloud & IoT",
    ],
    highlight: null,
  },
  {
    period: "2022 - 2024 ",
    institution: "Bishnu Memorial Secondary School",
    via: null,
    location: null,
    degree: "Higher Secondary Education (Science)",
    modules: [],
  },
  {
    period: "2022",
    institution: "Bishnu Memorial Secondary School",
    via: null,
    location: null,
    degree: "School Leaving Certificate",
    modules: [],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
};

export default function Education() {
  return (
    <section
      id="education"
      style={{
        padding: "7rem 1.5rem",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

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
          — Background
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="section-heading"
          style={{ marginBottom: "3.5rem" }}
        >
          Education<span>.</span>
        </motion.h2>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.18 } },
          }}
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "0",
          }}
        >
          {/* Vertical gold line */}
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: "11px",
              top: "8px",
              bottom: "8px",
              width: "2px",
              background: "linear-gradient(to bottom, var(--gold), transparent)",
              borderRadius: "9999px",
            }}
          />

          {TIMELINE.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const { period, institution, via, location, degree, modules, highlight } = item;

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      style={{
        display: "flex",
        gap: "1.8rem",
        paddingBottom: "3rem",
        position: "relative",
      }}
    >
      {/* Dot */}
      <div style={{ flexShrink: 0, paddingTop: "4px" }}>
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.15 }}
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            border: "2px solid var(--gold)",
            background: "var(--bg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--gold)",
            }}
          />
        </motion.div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingTop: "2px" }}>

        {/* Period */}
        <span
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--gold)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "0.5rem",
          }}
        >
          {period}
        </span>

        {/* Degree / title */}
        <h3
          style={{
            fontSize: "1.15rem",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: "0.25rem",
            lineHeight: 1.3,
          }}
        >
          {degree}
        </h3>

        {/* Institution */}
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--text-muted)",
            fontWeight: 500,
            marginBottom: via || location ? "0.2rem" : "0.8rem",
          }}
        >
          {institution}
        </p>

        {/* Via + location */}
        {(via || location) && (
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--text-dim)",
              marginBottom: "1rem",
            }}
          >
            {via && <span>{via}</span>}
            {via && location && <span> · </span>}
            {location && <span>{location}</span>}
          </p>
        )}

        {/* Modules */}
        {modules.length > 0 && (
          <div style={{ marginBottom: "0" }}>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--text-dim)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.5rem",
              }}
            >
              Key Modules
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {modules.map((mod) => (
                <span
                  key={mod}
                  style={{
                    fontSize: "0.75rem",
                    padding: "3px 10px",
                    borderRadius: "9999px",
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                    background: "var(--bg-card)",
                  }}
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Project highlight */}
        {highlight && (
          <div
            style={{
              marginTop: "0.2rem",
              padding: "1rem 1.2rem",
              borderRadius: "10px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderLeft: "3px solid var(--gold)",
            }}
          >
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-muted)",
                lineHeight: 1.75,
              }}
            >
              {highlight}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}