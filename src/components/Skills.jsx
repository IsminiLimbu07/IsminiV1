import { motion } from "framer-motion";

const SKILLS = [
  {
    category: "Languages",
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["React Native", "Node.js", "Jakarta EE", "Expo"],
  },
  {
    category: "Frontend",
    items: ["JSP", "HTML", "CSS", "Tailwind"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Neon DB", "pgAdmin"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "Render", "ngrok", "Figma"],
  },
  {
    category: "Other",
    items: ["REST APIs", "Power BI", "Scrum", "UML"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
};

export default function Skills() {
  return (
    <section
      id="skills"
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
          — What I Work With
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
          Skills <span>&</span> Tools.
        </motion.h2>

        {/* Skill groups */}
        <motion.div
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
            gap: "2.4rem",
          }}
        >
          {SKILLS.map(({ category, items }) => (
            <motion.div
              key={category}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              style={{
                display: "grid",
                gridTemplateColumns: "140px 1fr",
                gap: "1rem",
                alignItems: "start",
              }}
            >
              {/* Category label */}
              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "var(--text-dim)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  paddingTop: "5px",
                }}
              >
                {category}
              </span>

              {/* Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {items.map((item) => (
                  <Badge key={item} label={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Badge({ label }) {
  return (
    <motion.span
      whileHover={{ scale: 1.08 }}
      className="badge"
      style={{ cursor: "default" }}
    >
      {label}
    </motion.span>
  );
}