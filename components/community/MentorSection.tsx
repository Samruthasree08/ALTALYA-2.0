"use client";

import { useState } from "react";
import "./MentorSection.css";
import { motion } from "framer-motion";
const mentors = [
    {
        name: "Ramya Ganesh",
        role: "CEO & Trainer",
        image: "/images/ramya.png",
        description:
            "Leading Altalya Solutions Private Limited while mentoring students in full-stack and AI-focused career growth.",
    },
    {
        name: "Vel Eswaran",
        role: "Trainer",
        image: "/images/vel.png",
        description:
            "Helping students build real-world development skills with practical project guidance and mentorship.",
    },
];

export default function MentorSection() {
    const [selectedMentor, setSelectedMentor] = useState<any>(null);

    return (
        <section className="section-spacing">
            <div className="container-width">
                <div className="content-spacing">

                    {/* HEADER */}
                    <motion.div
                        className="mentor-header"

                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}

                        transition={{
                            duration: 0.7,
                            ease: "easeOut",
                        }}
                    >
                        <p className="eyebrow">COMMUNITY LEADERS</p>

                        <h2 className="section-heading mentor-title">
                            Mentors guiding students and builders
                        </h2>

                        <p className="body-large mentor-subtext">
                            Learn directly from experienced mentors helping students grow
                            through projects, guidance, and real industry exposure.
                        </p>
                    </motion.div>

                    {/* GRID */}
                    <motion.div
                        className="mentor-grid"

                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}

                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.25,
                                },
                            },
                        }}
                    >
                        {mentors.map((mentor, index) => (
                            <motion.div
                                className="glow-card mentor-card"
                                key={index}

                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 40,
                                        scale: 0.95,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                    },
                                }}

                                transition={{
                                    duration: 0.6,
                                    ease: "easeOut",
                                }}

                                whileHover={{
                                    y: -10,
                                    scale: 1.03,
                                }}
                            >
                                <div>
                                    <h3 className="card-heading">{mentor.name}</h3>

                                    <p className="mentor-role">{mentor.role}</p>

                                    <p className="body-text mentor-description">
                                        {mentor.description}
                                    </p>
                                </div>

                                <button
                                    className="primary-button mentor-button"
                                    onClick={() => setSelectedMentor(mentor)}
                                >
                                    View Profile
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* MODAL */}
            {
                selectedMentor && (
                    <div
                        className="mentor-modal-overlay"
                        onClick={() => setSelectedMentor(null)}
                    >
                        <div
                            className="mentor-modal"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedMentor.image}
                                alt={selectedMentor.name}
                                className="mentor-modal-image"
                            />

                            <h3 className="mentor-modal-name">
                                {selectedMentor.name}
                            </h3>

                            <p className="mentor-modal-role">
                                {selectedMentor.role}
                            </p>

                            <p className="mentor-company">
                                Altalya Solutions Private Limited
                            </p>

                            <p className="mentor-location">
                                Tiruppur, Tamil Nadu
                            </p>

                            <p className="mentor-modal-description">
                                {selectedMentor.description}
                            </p>

                            <button
                                className="secondary-button"
                                onClick={() => setSelectedMentor(null)}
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