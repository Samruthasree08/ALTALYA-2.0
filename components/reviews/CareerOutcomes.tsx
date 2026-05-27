"use client";

import { motion } from "framer-motion";
import "./CareerOutcomes.css";

const outcomes = [
  {
    title: "Product Companies",
    desc: "Learners placed in companies like Zoho, Freshworks, and similar tech product teams.",
  },
  {
    title: "AI & GenAI Roles",
    desc: "Students working on real-world AI systems, LLM apps, and automation pipelines.",
  },
  {
    title: "Internships",
    desc: "Hands-on internship opportunities through referrals and community connections.",
  },
  {
    title: "Freelancing",
    desc: "Students earning by building real projects for clients and startups.",
  },
  {
    title: "Startup Roles",
    desc: "Learners joining early-stage startups and contributing to live products.",
  },
  {
    title: "Career Switch",
    desc: "Non-tech background students successfully transitioning into software roles.",
  },
];

export default function CareerOutcomes() {
  return (
    <section className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          {/* HEADER */}
          <motion.div
            className="career-header"

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{ duration: 0.7 }}
          >

            <p className="eyebrow">
              CAREER OUTCOMES
            </p>

            <h2 className="section-heading">
              Where our learners are heading
            </h2>

            <p className="body-large">
              From internships to product companies, learners are progressing
              through real-world opportunities and structured learning.
            </p>

          </motion.div>

          {/* OUTCOME GRID */}
          <div className="card-grid">

            {outcomes.map((item, index) => (

              <motion.div
                key={index}
                className="glow-card career-card"

                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}

                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >

                <h3 className="card-heading">
                  {item.title}
                </h3>

                <p className="body-text career-desc">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}