"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import Tilt from "react-parallax-tilt";

import CountUp from "react-countup";

import QuizModal from "@/components/quiz/QuizModal";
import LiveLearningVisual from "@/components/animations/live-learning-visual";

export default function WhyAltalyaSection() {

  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <section
      id="why-altalya"
      className="why-altalya-section"
    >
      <div className="container-width">

        <div className="why-altalya-top">

          {/* LEFT CONTENT */}
          <div className="why-altalya-content">

            {/* Eyebrow */}
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
              }}
            >
              WHY ALTALYA?
            </motion.div>

            {/* Heading */}
            <div className="content-spacing">

              <div className="why-altalya-heading">

                <motion.div
                  initial={{
                    opacity: 0,
                    x: -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                  }}
                  className="why-heading-line"
                >
                  You know you need to learn.
                </motion.div>

                <motion.span
                  className="why-heading-highlight"
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 40,
                    },
                    show: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2,
                  }}
                >
                  We make sure you actually do.
                </motion.span>

              </div>

              <motion.p
                className="why-altalya-subline"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                }}
              >
                Live learning. Real mentors. Career-focused training.
              </motion.p>
            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="why-altalya-visual">
            <LiveLearningVisual />
          </div>

        </div>

        {/* DIFFERENTIATOR CARDS */}
        <motion.div
          className="why-altalya-grid"
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >

          {/* Card 1 */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.2}
              scale={1.02}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              className="why-card"
            >
              <h3 className="why-card-title">
                Live. Not Recorded.
              </h3>

              <p className="why-card-text">
                Learn live with real interaction.
              </p>
            </Tilt>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.2}
              scale={1.02}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              className="why-card"
            >
              <h3 className="why-card-title">
                Mentors, Not Teachers.
              </h3>

              <p className="why-card-text">
                Learn from professionals building real products.
              </p>
            </Tilt>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 40,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.2}
              scale={1.02}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              className="why-card"
            >
              <h3 className="why-card-title">
                Placed, Not Just Certified.
              </h3>

              <p className="why-card-text">
                Training focused on actual placements.
              </p>
            </Tilt>
          </motion.div>

        </motion.div>

        {/* STATS */}
        <motion.div
          className="why-stats-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >

          <motion.div
            className="why-stat-card"
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <h3>
              <CountUp
                end={500}
                suffix="+"
                duration={1.5}
                enableScrollSpy
                scrollSpyOnce
              />
            </h3>

            <p>Students Trained</p>
          </motion.div>

          <motion.div
            className="why-stat-card"
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <h3>
              <CountUp
                end={40}
                suffix="+"
                duration={1.5}
                enableScrollSpy
                scrollSpyOnce
              />
            </h3>

            <p>Placed in Jobs</p>
          </motion.div>

          <motion.div
            className="why-stat-card"
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <h3>
              <CountUp
                end={10}
                suffix="+"
                duration={1.5}
                enableScrollSpy
                scrollSpyOnce
              />
            </h3>

            <p>Years Experience</p>
          </motion.div>

          <motion.div
            className="why-stat-card dpiit-card"
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              show: {
                opacity: 1,
                y: 0,
              },
            }}
          >
            <h3>DPIIT</h3>

            <p>Recognised</p>
          </motion.div>

        </motion.div>

        {/* QUIZ CTA */}
        <motion.div
          className="why-altalya-quiz-cta"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
        >

          <button
            className="primary-button"
            onClick={() => setShowQuiz(true)}
          >
            Not Sure Which Course To Choose?
          </button>

        </motion.div>

        <QuizModal
          isOpen={showQuiz}
          onClose={() => setShowQuiz(false)}
        />

      </div>
    </section>
  );
}