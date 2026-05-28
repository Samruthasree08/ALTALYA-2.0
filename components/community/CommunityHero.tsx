"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import "./CommunityHero.css";

export default function CommunityHero() {
    const router = useRouter();

    return (
        <section className="section-spacing">

            <div className="container-width">

                <motion.div
                    className="community-hero-center"

                    initial={{ opacity: 0, y: 40 }}

                    animate={{ opacity: 1, y: 0 }}

                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                >

                    <p className="eyebrow community-eyebrow-spacer">
                        &nbsp;
                    </p>

                    <h1 className="display-heading community-main-heading">
                        Connect with mentors, alumni, and developers building real-world careers
                    </h1>

                    <p className="body-large community-subtext">
                        Learn publicly, collaborate on projects, connect with alumni,
                        and grow inside a real developer ecosystem.
                    </p>

                    <motion.div
                        className="community-hero-buttons"

                        initial={{ opacity: 0, y: 20 }}

                        animate={{ opacity: 1, y: 0 }}

                        transition={{
                            delay: 0.4,
                            duration: 0.7,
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
                            Explore Referrals
                        </button>

                    </motion.div>

                </motion.div>

            </div>

        </section>
    );
}