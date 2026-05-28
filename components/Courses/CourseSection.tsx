"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { featuredCourses } from "@/data/courses";
import CourseModal from "./CourseModal";
import CourseRegisterButton from "@/components/actions/CourseRegisterButton";

export default function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState<
    (typeof featuredCourses)[number] | null
  >(null);

  return (
    <main>
      {/* HERO */}
      <section className="section-spacing">
        <div className="container-width">
          <div className="content-spacing flex flex-col items-center text-center">
            <div className="max-w-4xl">
              <p className="eyebrow">Future-ready programs</p>

              <h1 className="display-heading">
                Learn Skills That Build The Future
              </h1>

              <p className="body-large">
                Industry-focused training programs crafted to help students
                master AI, development, cloud, and design through immersive
                hands-on learning experiences.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#featured-programs" className="primary-button">
                Explore Programs
              </a>

              <a href="#learning-paths" className="secondary-button">
                View Learning Paths
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="featured-programs" className="section-spacing">
        <div className="container-width">
          <div className="content-spacing">
            <div className="max-w-3xl">
              <p className="eyebrow">Featured Programs</p>

              <h2 className="section-heading">
                Designed For The Next Generation Of Innovators
              </h2>

              <p className="body-large">
                Explore immersive learning programs crafted for future-focused
                careers and real-world industry demands.
              </p>
            </div>

            <div className="card-grid">
              {featuredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: course.id * 0.05,
                  }}
                  viewport={{ once: true }}
                  className="glow-card relative overflow-hidden"
                >
                  <div className="course-image-wrapper">
                    <img
                      src={course.image}
                      alt={course.course}
                      className="course-image"
                    />
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3">
                      <h3 className="card-heading">{course.course}</h3>

                      <p className="body-text">{course.title}</p>

                      <p className="body-text">{course.hook}</p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="primary-button"
                      >
                        {course.cta}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>


      </section>

      {/* LEARNING PATHS */}
      <section id="learning-paths" className="section-spacing">
        <div className="container-width">
          <div className="content-spacing flex flex-col items-center text-center">
            <div className="max-w-3xl">
              <p className="eyebrow">Learning Paths</p>

              <h2 className="section-heading">
                Structured Career-Focused Learning
              </h2>

              <p className="body-large">
                Choose your path and build industry-ready skills step by step
                through immersive practical training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedCourse && (
        <CourseModal
          title={selectedCourse.course}
          formLink={selectedCourse.formLink}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </main>
  );
}