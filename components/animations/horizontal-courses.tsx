"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { courses } from "@/data/homecourses";

export default function HorizontalCourses() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="horizontal-courses-section">
      <div className="horizontal-courses-inner">

        {/* HEADER */}
        <motion.div
          className="courses-header content-spacing"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow courses-eyebrow">
            COURSES — CHOOSE YOUR PATH
          </span>
          <h2 className="section-heading courses-heading">
            16 courses. One goal — get you hired.
          </h2>
          <p className="body-large courses-subline">
            Pick the path that fits your ambition.
            Every course is live, mentor-led,
            and built for the real job market.
          </p>
        </motion.div>

        {/* SCROLLABLE TRACK */}
        <div ref={trackRef} className="horizontal-courses-track">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.title}
                className={`horizontal-course-card ${course.gradient}`}
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="course-gradient-strip" />
                <div className="course-icon-wrap">
                  <div className="course-icon-box">
                    <Icon size={34} strokeWidth={2.2} />
                  </div>
                </div>
                <div className="course-card-top">
                  <span className="course-category">{course.category}</span>
                </div>
                <div className="course-card-content">
                  <h3 className="card-heading">{course.title}</h3>
                  <p className="course-description">
                    Live mentor-led training built for real-world hiring and
                    industry-ready skills.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}