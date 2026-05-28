"use client";

import { motion } from "framer-motion";
import "./TestimonialsSection.css";
import testimonials from "./testimonials.json";
import { useState, useEffect } from "react";

export default function TestimonialsSection() {

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (

    <section className="section-spacing">

      <div className="container-width">

        <div className="content-spacing">

          {/* HEADER */}
          <motion.div
            className="testimonials-header"

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{ duration: 0.7 }}
          >

            <p className="eyebrow">
              TESTIMONIALS
            </p>

            <h2 className="section-heading">
              What learners say about their journey
            </h2>

            <p className="body-large">
              Real feedback from students who transformed their skills through mentorship,
              projects, and community support.
            </p>

          </motion.div>

          {/* TESTIMONIAL GRID */}
          <div className="testimonial-marquee">
            <div className="testimonial-track">

              {testimonials.concat(testimonials).map((item, index) => (

                <motion.div
                  key={index}
                  className="glow-card testimonial-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % testimonials.length) * 0.15,
                  }}
                >

                  <h3 className="card-heading">{item.name}</h3>

                  <p className="testimonial-role">
                    {item.role} • {item.company}
                  </p>

                  <p className="testimonial-message">
                    “{item.message}”
                  </p>

                </motion.div>

              ))}

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}