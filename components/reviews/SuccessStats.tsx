"use client";

import { motion } from "framer-motion";
import "./SuccessStats.css";

const stats = [
  {
    number: "2,400+",
    title: "Active Learners",
    description:
      "Students learning, collaborating, and growing through the ecosystem.",
  },

  {
    number: "150+",
    title: "Career Transitions",
    description:
      "Learners successfully moving into tech-focused roles and opportunities.",
  },

  {
    number: "95%",
    title: "Community Satisfaction",
    description:
      "Students consistently appreciating mentorship and project guidance.",
  },

  {
    number: "80+",
    title: "Project Collaborations",
    description:
      "Builders working together on real-world applications and systems.",
  },
];

export default function SuccessStats() {
  return (
    <section className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          {/* HEADER */}
          <motion.div
            className="stats-header"

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >

            <p className="eyebrow">
              COMMUNITY IMPACT
            </p>

            <h2 className="section-heading stats-heading">
              Real growth backed by outcomes and collaboration
            </h2>

            <p className="body-large stats-subtext">
              Students are building skills, collaborating on projects,
              and moving toward meaningful career opportunities.
            </p>

          </motion.div>

          {/* STATS GRID */}
          <div className="card-grid">

            {stats.map((item, index) => (

              <motion.div
                key={index}
                className="glow-card stats-card"

                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}

                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
              >

                <h3 className="stats-number">
                  {item.number}
                </h3>

                <h4 className="card-heading">
                  {item.title}
                </h4>

                <p className="body-text stats-description">
                  {item.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}