"use client";

import "./AlumniNetwork.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
const alumniData = [
  {
    name: "Priya Sharma",
    role: "Frontend Developer",
    company: "Zoho",
    content:
      "Built scalable frontend systems and now mentoring students preparing for product companies.",
  },

  {
    name: "Arjun Kumar",
    role: "Backend Engineer",
    company: "Freshworks",
    content:
      "Actively helping students with referrals, backend architecture, and interview preparation.",
  },

  {
    name: "Nithya Raman",
    role: "AI Engineer",
    company: "Amazon",
    content:
      "Worked on real-world AI deployment systems and now guiding learners in GenAI projects.",
  },
];


export default function AlumniNetwork() {
  const router = useRouter();

  const [showSuccess, setShowSuccess] = useState(false);

  /* TEMP LOGIN STATE */
  const isLoggedIn = false;
  return (
    <section className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          <motion.div
            className="alumni-header"

            initial={{ opacity: 0, y: 40 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >

            <p className="eyebrow">
              ALUMNI NETWORK
            </p>

            <h2 className="section-heading alumni-title">
              Learn from developers building real-world careers in tech companies            </h2>

            <p className="body-large alumni-subtext">
              Students can directly interact with alumni, ask career questions,
              get guidance, and understand real placement journeys.
            </p>

          </motion.div>

          <motion.div
            className="card-grid"

            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}

            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >

            {alumniData.map((alumni, index) => (

              <motion.div
                className="glow-card alumni-card"
                key={index}

                variants={{
                  hidden: {
                    opacity: 0,
                    y: 40,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}

                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}

                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
              >

                <div className="alumni-top">

                  <div className="alumni-badge">
                    {alumni.company}
                  </div>

                  <h3 className="card-heading alumni-name">
                    {alumni.name}
                  </h3>

                  <p className="alumni-role">
                    {alumni.role}
                  </p>

                </div>

                <p className="body-text alumni-content">
                  {alumni.content}
                </p>

                <motion.div
                  className="alumni-buttons"

                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}

                  transition={{
                    delay: 0.2,
                  }}
                >

                  <button
                    className="primary-button"
                    onClick={() => {

                      /* IF NOT LOGGED IN */
                      if (!isLoggedIn) {
                        router.push("/login");

                      } else {

                        /* SHOW SUCCESS POPUP */
                        setShowSuccess(true);

                        setTimeout(() => {
                          setShowSuccess(false);
                        }, 3000);
                      }

                    }}
                  >
                    Connect
                  </button>

                  <button className="secondary-button alumni-btn">
                    View Details
                  </button>

                </motion.div>

              </motion.div>

            ))}

          </motion.div>

        </div>

      </div>
      {/* SUCCESS POPUP */}

      {
        showSuccess && (
          <div className="success-popup">
            Connection request sent successfully
          </div>
        )
      }

    </section >
  );
}