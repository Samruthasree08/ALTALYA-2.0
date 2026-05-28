"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import "./ReferralSection.css";

const referralData = [
  {
    company: "Zoho",
    role: "Frontend Developer Referral",
    type: "Product Company",
    content:
      "Shared by alumni working inside Zoho. Looking for React developers with strong UI project experience.",
    details:
      "Zoho is a global SaaS company. Alumni from our community working there are referring candidates for frontend roles focused on React, UI systems, and product engineering."
  },

  {
    company: "Freshworks",
    role: "Backend Engineer Referral",
    type: "Referral Opportunity",
    content:
      "Internal referral support for students skilled in APIs, databases, and scalable backend systems.",
    details:
      "Freshworks engineering teams are hiring backend developers with strong API design, database handling, and scalable system knowledge."
  },

  {
    company: "Amazon",
    role: "AI Systems Referral",
    type: "Alumni Shared",
    content:
      "Alumni network sharing AI engineering opportunities for students working on real-world GenAI projects.",
    details:
      "Amazon AI teams are focusing on GenAI systems, LLM-based applications, and scalable AI infrastructure roles."
  },
];

export default function ReferralSection() {
  const router = useRouter();
  const [selectedReferral, setSelectedReferral] = useState<any>(null);

  return (
    <section id="referrals" className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          {/* HEADER */}
          <motion.div
            className="referral-header"

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >

            <p className="eyebrow">
              REFERRAL NETWORK
            </p>

            <h2 className="section-heading referral-title">
              Real career opportunities shared through the community network
            </h2>

            <p className="body-large referral-subtext">
              Alumni regularly share internal openings, referrals,
              and career opportunities directly with students.
            </p>

          </motion.div>

          {/* CARDS */}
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

            {referralData.map((item, index) => (
              <motion.div
                className="glow-card referral-card"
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

                <div className="referral-top">

                  <div className="referral-company">
                    {item.company}
                  </div>

                  <h3 className="card-heading referral-role">
                    {item.role}
                  </h3>

                  <p className="referral-type">
                    {item.type}
                  </p>

                </div>

                <p className="body-text referral-content">
                  {item.content}
                </p>

                <motion.div
                  className="referral-buttons"

                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}

                  transition={{
                    delay: 0.2,
                  }}
                >

                  {/* APPLY → LOGIN */}
                  <button
                    className="primary-button referral-btn"
                    onClick={() => router.push("/login")}
                  >
                    Apply
                  </button>

                  {/* VIEW DETAILS → MODAL */}
                  <button
                    className="secondary-button referral-btn"
                    onClick={() => setSelectedReferral(item)}
                  >
                    View Details
                  </button>

                </motion.div>

              </motion.div>
            ))}

          </motion.div>

        </div>

      </div>

      {/* MODAL */}
      {
        selectedReferral && (
          <div
            className="mentor-modal-overlay"
            onClick={() => setSelectedReferral(null)}
          >
            <div
              className="mentor-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <h3 className="mentor-modal-name">
                {selectedReferral.company}
              </h3>

              <p className="mentor-modal-role">
                {selectedReferral.role}
              </p>

              <p className="mentor-modal-description">
                {selectedReferral.details}
              </p>

              <button
                className="secondary-button"
                onClick={() => setSelectedReferral(null)}
              >
                Close
              </button>

            </div>
          </div>
        )
      }

    </section >
  );
}