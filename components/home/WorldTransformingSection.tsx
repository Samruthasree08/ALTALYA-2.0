"use client";

import { motion } from "framer-motion";

import Reveal from "@/components/animations/reveal";
import LineReveal from "@/components/animations/line-reveal";
import WorldLine from "@/components/animations/world-line";

import { Cpu, Monitor, Cog } from "lucide-react";

export default function WorldTransformingSection() {
  return (
    <section className="future-strip-section">

      <div className="container-width">

        <div className="future-strip-content">

          {/* Eyebrow */}
          <Reveal>
            <div className="eyebrow">
              IDENTITY SHIFT
            </div>
          </Reveal>

          {/* Headline */}
          <div className="future-heading-wrapper">

            <motion.div
              initial={{
                opacity: 0,
                x: -60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h2 className="section-heading future-heading">
                Your grandfather learned one skill for life.
              </h2>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h2 className="section-heading future-heading">
                You'll need three.
              </h2>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: -80,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
                delay: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h2 className="section-heading future-heading future-highlight">
                Start with AI.
              </h2>
            </motion.div>

          </div>

          {/* Timeline */}
          <div className="timeline-wrapper">

            <WorldLine />

            {/* Card 1 */}
            <motion.div
              className="timeline-card"
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <Cog className="timeline-icon industrial-icon" />

              <div className="timeline-era">
                1900s
              </div>

              <h3 className="timeline-title">
                Industrial
              </h3>

              <p className="timeline-text">
                Machines replaced muscle.
              </p>

            </motion.div>

            {/* Card 2 */}
            <motion.div
              className="timeline-card"
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <Monitor className="timeline-icon digital-icon" />

              <div className="timeline-era">
                2000s
              </div>

              <h3 className="timeline-title">
                Digital
              </h3>

              <p className="timeline-text">
                Software replaced paperwork.
              </p>

            </motion.div>

            {/* Card 3 */}
            <motion.div
              className="timeline-card timeline-card-active"
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <Cpu className="timeline-icon ai-icon" />

              <div className="timeline-era">
                NOW
              </div>

              <h3 className="timeline-title">
                AI →
              </h3>

              <p className="timeline-text">
                AI is replacing thinking.
                What's your move?
              </p>

            </motion.div>

          </div>

          {/* Closing */}
          <div className="future-closing">

            <LineReveal delay={0}>
              <div>
                The people who adapt early shape the future.
              </div>
            </LineReveal>

            <LineReveal delay={0.3}>
              <div>
                <span>Be the one.</span>
              </div>
            </LineReveal>

          </div>

        </div>

      </div>

    </section>
  );
}