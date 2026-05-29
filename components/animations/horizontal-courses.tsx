"use client";

import {
  useEffect,
  useRef,
} from "react";

import { motion } from "framer-motion";
import { courses } from "@/data/homecourses";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export default function HorizontalCourses() {

  const sectionRef = useRef<HTMLDivElement>(null);

  const trackRef = useRef<HTMLDivElement>(null);
useEffect(() => {
  const section = sectionRef.current;
  const track = trackRef.current;
  if (!section || !track) return;

  // Wait one tick so Lenis is ready
  const id = requestAnimationFrame(() => {
    const totalScroll = track.scrollWidth - window.innerWidth + 200;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top+=180 top",
          end: `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onKill: () => {
            gsap.set(track, { x: 0, clearProps: "x" });
          },
        },
      });
    }, section); // pass the DOM element directly, not the ref

    // Store ctx on the element so cleanup can reach it
    (section as any).__gsapCtx = ctx;
  });

  return () => {
    cancelAnimationFrame(id);
    const ctx = (section as any).__gsapCtx;
    if (ctx) ctx.revert();
  };
}, []);

  return (
    <section
      ref={sectionRef}
      className="horizontal-courses-section"
    >

      <div className="horizontal-courses-inner">

        {/* HEADER */}
        <motion.div
          className="courses-header content-spacing"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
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

        {/* TRACK */}
        <div
          ref={trackRef}
          className="horizontal-courses-track"
        >

          {courses.map((course) => {

            const Icon = course.icon;

            return (
              <motion.div
                key={course.title}
                className={`horizontal-course-card ${course.gradient}`}
                initial={{
                  opacity: 0,
                  x: 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.7,
                }}
              >

                <div className="course-gradient-strip" />

                <div className="course-icon-wrap">

                  <div className="course-icon-box">
                    <Icon
                      size={34}
                      strokeWidth={2.2}
                    />
                  </div>

                </div>

                <div className="course-card-top">
                  <span className="course-category">
                    {course.category}
                  </span>
                </div>

                <div className="course-card-content">

                  <h3 className="card-heading">
                    {course.title}
                  </h3>

                  <p className="course-description">
                    Live mentor-led training built
                    for real-world hiring and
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