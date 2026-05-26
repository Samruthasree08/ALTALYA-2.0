"use client";

import Link from "next/link";

const courses = [
  {
    title: "AI/ML & Data Science",
    category: "AI & Data",
  },
  {
    title: "Full Stack AI Engineer",
    category: "AI & Data",
  },
  {
    title: "AWS Cloud Practitioner",
    category: "Cloud & DevOps",
  },
  {
    title: "Full Stack DevOps Engineer",
    category: "Cloud & DevOps",
  },
  {
    title: "MERN Stack Developer",
    category: "Full Stack",
  },
  {
    title: "Figma Design Mastery",
    category: "Design",
  },
];

export default function CoursesSection() {
  return (
    <section className="courses-section section-spacing">
      <div className="container-width">
        <div className="courses-wrapper">

          {/* HEADER */}
          <div className="courses-header content-spacing">
            <span className="eyebrow courses-eyebrow">
              COURSES — CHOOSE YOUR PATH
            </span>

            <h2 className="section-heading courses-heading">
              16 courses. One goal — get you hired.
            </h2>

            <p className="body-large courses-subline">
              Pick the path that fits your ambition. Every course is live,
              mentor-led, and built for the job market.
            </p>
          </div>

          {/* HORIZONTAL COURSE SHOWCASE */}

            <div className="courses-scroll-wrapper">

            <div className="courses-scroll-track">

                {courses.map((course) => (
                <div
                    key={course.title}
                    className="glow-card course-scroll-card"
                >
                    <div className="course-scroll-top">
                    <span className="course-category">
                        {course.category}
                    </span>
                    </div>

                    <div className="course-scroll-content">
                    <h3 className="card-heading course-title">
                        {course.title}
                    </h3>

                    <p className="course-description">
                        Live mentor-led training built for real-world hiring and
                        industry-ready skills.
                    </p>
                    </div>
                </div>
                ))}

            </div>

            </div>

          {/* CTA */}
          <div className="courses-cta-wrapper">
            <Link
              href="/courses"
              className="primary-button courses-cta"
            >
              View All Courses →
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}