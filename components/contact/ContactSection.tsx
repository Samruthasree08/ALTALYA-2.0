"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import "./contact.css";

export default function ContactSection() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        alert("Message sent 🚀");
    };

    return (
        <section className="section-spacing contact-section">

            <div className="container-width">

                {/* HERO */}
                <motion.div
                    className="contact-hero"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >

                    <h1 className="contact-animated-title">
                        Let’s Connect & Build Something
                    </h1>

                    <p className="contact-subtext">
                        Start a conversation. Every great journey begins with a simple message.

                    </p>

                </motion.div>

                {/* GRID */}
                <div className="contact-grid">

                    {/* FORM */}
                    <motion.div
                        className="contact-card"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >

                        <input
                            name="name"
                            placeholder="Your Name"
                            onChange={handleChange}
                            className="input-field"
                        />

                        <input
                            name="email"
                            placeholder="Email Address"
                            onChange={handleChange}
                            className="input-field"
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            onChange={handleChange}
                            className="textarea-field"
                        />

                        <motion.button
                            className="primary-button"
                            onClick={handleSubmit}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Send Message
                        </motion.button>

                    </motion.div>

                    {/* INFO */}
                    <motion.div
                        className="contact-info-card"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >

                        <p className="contact-subtext">
                            <strong>Get in touch with us.</strong>
                            <br /><br />
                            We offer a free consultation, so there's no risk in getting in touch. Simply fill out the form and we'll be in touch shortly.
                        </p>

                        <div className="contact-info-list">

                            <div>
                                <p className="contact-label">📞 Have any question?</p>
                                <p className="contact-value">+91 75600 56003</p>
                            </div>

                            <div>
                                <p className="contact-label">📧 Write email</p>
                                <p className="contact-value">systems@altalya.com</p>
                            </div>

                            <div>
                                <p className="contact-label">📍 Visit anytime</p>
                                <p className="contact-value">Refer map for location</p>
                            </div>

                        </div>

                    </motion.div>

                </div>

                {/* MAP */}
                <div className="contact-map-wrapper">
  <iframe
    className="contact-map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.5684782775734!2d77.3695489326301!3d11.070944133570757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9a922694dde27%3A0x95384dde74e677f1!2sAltalya%20Solutions%20Private%20limited!5e0!3m2!1sen!2sin!4v1779887881706!5m2!1sen!2sin"
  />
</div>

            </div>

        </section>
    );
}