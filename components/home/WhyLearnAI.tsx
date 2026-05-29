"use client";

import { motion } from "framer-motion";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import WEFGlobe from "@/components/animations/wef-globe";
import Reveal from "@/components/animations/reveal";
import CountUp from "react-countup";
import LineReveal from "@/components/animations/line-reveal";

export default function WhyLearnAI() {
  return (
    <Section>
      <Container>

        <div className="content-spacing why-ai-compact">

          {/* Eyebrow */}
          <Reveal>
            <div className="eyebrow">
              The world's biggest report just told you something.
            </div>
          </Reveal>

          {/* Main Headline */}
          <Reveal>
            <div className="content-spacing why-ai-compact">

              <motion.div
                className="massive-stat"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <CountUp
                  end={65}
                  suffix="%"
                  duration={1.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </motion.div>

              <motion.h2
                className="section-heading why-ai-heading"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                of today's jobs won't exist in 10 years.
              </motion.h2>

              <motion.p
                className="body-large why-ai-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                But AI engineers, cloud architects, and full-stack developers?
                The demand is exploding.
              </motion.p>

            </div>
          </Reveal>
         <div className="wef-globe-wrapper">
          <Reveal delay={0.2}>
            <WEFGlobe />
          </Reveal>
        </div>
          {/* Stats Grid */}
          <div className="mini-stats-grid">

            {/* Card 1 */}
            
            <Reveal delay={0.1}>
              <motion.div
                className="mini-stat-card"
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <div className="stat-card-number">
                  <CountUp
                    end={97}
                    suffix="M+"
                    duration={1.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </div>

                <p className="stat-card-label">
                  New tech roles emerging by 2025 — WEF Future of Jobs Report
                </p>
              </motion.div>
            </Reveal>

            {/* Card 2 */}
            <Reveal delay={0.2}>
              <motion.div
                className="mini-stat-card"
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <div className="stat-card-number">
                  #1
                </div>

                <p className="stat-card-label">
                  AI & ML Specialist is the fastest growing job globally — LinkedIn 2024
                </p>
              </motion.div>
            </Reveal>                

            {/* Card 3 */}
           <Reveal delay={0.3}>
            <motion.div
              className="mini-stat-card"
              whileHover={{
                y: -6,
              }}
              transition={{
                duration: 0.3,
              }}
            >
              <div className="stat-card-number">
                <CountUp
                  end={30}
                  prefix="₹"
                  suffix="L+"
                  duration={1.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </div>
    
              <p className="stat-card-label">
                Average salary range for AI/ML roles in India — AmbitionBox 2024
              </p>
            </motion.div>
          </Reveal>

            {/* Card 4 */}
            <Reveal delay={0.4}>
              <motion.div
                className="mini-stat-card"
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <div className="stat-card-number">
                  <CountUp
                    end={3.5}
                    decimals={1}
                    suffix="M"
                    duration={1.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </div>

                <p className="stat-card-label">
                  Unfilled cybersecurity jobs worldwide — ISC² 2023
                </p>
              </motion.div>
            </Reveal>
          </div>
          {/* Closing Punchline */}
          <div className="closing-punchline section-heading why-ai-heading">

            <LineReveal delay={0}>
              <div>The question isn't whether to learn tech.</div>
            </LineReveal>

            <LineReveal delay={0.3}>
              <div>It's whether you can afford not to.</div>
            </LineReveal>

          </div>

        </div>

      </Container>
    </Section>
  );
}