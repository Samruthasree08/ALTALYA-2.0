"use client";

import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Reveal from "@/components/animations/reveal";

import HeroParticles from "@/components/animations/hero-particles";
import WordReveal from "@/components/animations/word-reveal";

export default function HeroSection() {
  return (
    <section className="hero-section">

      <HeroParticles />

      <div className="container-width">
        <div
          className="hero-wrapper"
          style={{
            position: "relative",
            zIndex: 2,
          }}
        >

          <Reveal>
            <div className="hero-content">

              <WordReveal
                className="hero-heading"
                text="AI is replacing jobs. Be the one who builds AI instead."
              />

              <motion.p
                className="hero-subtext"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 1,
                }}
              >
                Live training by industry experts.
                <br />
                Online · Offline
              </motion.p>

            </div>
          </Reveal>

          <Reveal>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1.3,
              }}
            >

              <button
                className="primary-button"
                onClick={() => window.location.href = "/courses"}
              >
                Explore Courses
              </button>

            </motion.div>
          </Reveal>

          <Reveal>
            <motion.p
              className="hero-trustline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 1.7,
              }}
            >
              DPIIT Recognised · 500+ Trained · Zero Pre-recorded Content
            </motion.p>
          </Reveal>

        </div>
      </div>
    </section>
  );
}