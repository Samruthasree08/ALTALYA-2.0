"use client";

import { motion } from "framer-motion";
import "./ReviewsHero.css";

export default function ReviewsHero() {
  return (
    <section className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          <motion.div
            className="reviews-hero"

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >

            <p className="eyebrow">
              SUCCESS STORIES
            </p>

            <h1 className="display-heading reviews-heading">
              Students building real careers through mentorship and execution
            </h1>

            <p className="body-large reviews-subtext">
              Learners are growing through projects, mentorship,
              community collaboration, and real-world opportunities.
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
}