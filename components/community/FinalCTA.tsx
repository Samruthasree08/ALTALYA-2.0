"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import "./FinalCTA.css";

export default function FinalCTA() {
    const router = useRouter();

    return (

        <section className="section-spacing final-cta-section">

            <div className="container-width">

                <motion.div
                    className="final-cta-box"

                    initial={{ opacity: 0, y: 40, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}

                    transition={{
                        duration: 0.7,
                        ease: "easeOut",
                    }}
                >

                    {/* TEXT AREA */}
                    <motion.div
                        className="final-cta-text"

                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}

                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                        }}
                    >

                        <p className="eyebrow">
                            JOIN THE MOVEMENT
                        </p>

                        <h2 className="section-heading">
                            Your journey doesn’t end here — it starts with the community
                        </h2>

                        <p className="body-large">
                            Connect with mentors, alumni, and builders who are actively shaping
                            their careers through real-world learning and collaboration.
                        </p>

                    </motion.div>

                    {/* BUTTONS */}
                    <motion.div
                        className="final-cta-buttons"

                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}

                        transition={{
                            delay: 0.35,
                            duration: 0.6,
                        }}
                    >

                        <button
                            className="primary-button"
                            onClick={() => router.push("/login")}
                        >
                            Join Community
                        </button>

                        <button
                            className="secondary-button"
                            onClick={() => {
                                document
                                    .getElementById("referrals")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            Explore Opportunities
                        </button>

                    </motion.div>

                    {/* NOTE */}
                    <motion.p
                        className="final-note"

                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}

                        transition={{
                            delay: 0.5,
                            duration: 0.6,
                        }}
                    >
                        No fake promises. Just real connections and real growth.
                    </motion.p>

                </motion.div>

            </div>

        </section >
    );
}