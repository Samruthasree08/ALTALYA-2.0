"use client";

import { motion } from "framer-motion";
import "./ReviewsCTA.css";

export default function ReviewsCTA() {
  return (
    <section className="section-spacing">

      <div className="container-width">

        <motion.div
          className="reviews-cta-box"

          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}

          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >

          <div className="reviews-cta-text">

            <p className="eyebrow">
              COMMUNITY DRIVEN GROWTH
            </p>

            <h2 className="section-heading">
              Built around consistency, collaboration, and real execution
            </h2>

            <p className="body-large">
              Every learner grows differently — but mentorship,
              community support, and practical learning remain constant.
            </p>

            <p className="reviews-cta-note">
              Real people. Real learning. Real progress.
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}