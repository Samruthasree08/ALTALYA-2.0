"use client";

import "./GrowthJourney.css";
import { motion } from "framer-motion";
const steps = [
    {
        title: "Foundation",
        desc: "Learn core programming and problem solving.",
    },
    {
        title: "Execution",
        desc: "Build real-world applications and systems.",
    },
    {
        title: "Mentorship",
        desc: "Get feedback and improve through guidance.",
    },
    {
        title: "Industry Entry",
        desc: "Enter real opportunities and referrals.",
    },
];

export default function GrowthJourney() {
    return (
        <section className="pipeline-section">
            <div className="container-width">

                {/* HEADER */}
                <motion.div
                    className="growth-header"

                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}

                    transition={{
                        duration: 0.7,
                        ease: "easeOut",
                    }}
                >
                    <p className="eyebrow">GROWTH JOURNEY</p>

                    <h2 className="section-heading">
                        Career Growth Engine
                    </h2>

                    <p className="body-large">
                        A structured journey inspired by how real-world systems are built
                    </p>
                </motion.div>

                {/* PIPELINE */}
                <div className="pipeline-wrapper">

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="pipeline-item"

                            initial={{ opacity: 0, y: 30, scale: 0.95 }}

                            whileInView={{ opacity: 1, y: 0, scale: 1 }}

                            viewport={{ once: true }}

                            transition={{
                                duration: 0.6,
                                delay: i * 0.15,
                                ease: "easeOut",
                            }}

                            whileHover={{
                                scale: 1.03,
                                y: -5,
                            }}
                        >

                            <motion.div
                                className="pipeline-card glow-card"

                                initial={{ opacity: 0, y: 20 }}

                                whileInView={{ opacity: 1, y: 0 }}

                                viewport={{ once: true }}

                                transition={{
                                    duration: 0.5,
                                }}
                            >

                                <span className="step-badge">Step {i + 1}</span>

                                <h3 className="card-heading">{step.title}</h3>

                                <p className="body-text">{step.desc}</p>

                            </motion.div>

                            {/* ARROW */}
                            {i !== steps.length - 1 && (
                                <motion.div
                                    className="pipeline-arrow"

                                    initial={{ opacity: 0 }}

                                    whileInView={{ opacity: 1 }}

                                    viewport={{ once: true }}

                                    transition={{
                                        delay: i * 0.2,
                                    }}
                                >
                                    ››   
                                </motion.div>
                            )}

                        </motion.div>
                    ))}

                </div>

            </div>
        </section >
    );
}