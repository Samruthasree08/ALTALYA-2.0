"use client";

import { useState } from "react";

import QuizModal from "@/components/quiz/QuizModal";

export default function WhyAltalyaSection() {

  const [showQuiz, setShowQuiz] = useState(false);
  return (
    <section
      id="why-altalya"
      className="why-altalya-section"
    >
      <div className="container-width">

        <div className="why-altalya-content">

          {/* Eyebrow */}
          <div className="eyebrow">
            WHY ALTALYA?
          </div>

          {/* Heading */}
          <div className="content-spacing">

            <h2 className="section-heading why-altalya-heading">
              You know you need to learn.
              <br />
              <span>
                We make sure you actually do.
              </span>
            </h2>

            <p className="why-altalya-subline">
              Live learning. Real mentors. Career-focused training.
            </p>

          </div>

          {/* Differentiators */}
          <div className="why-altalya-grid">

            {/* Card 1 */}
            <div className="why-card">

              <h3 className="why-card-title">
                Live. Not Recorded.
              </h3>

              <p className="why-card-text">
                Learn live with real interaction.
              </p>

            </div>

            {/* Card 2 */}
            <div className="why-card">

              <h3 className="why-card-title">
                Mentors, Not Teachers.
              </h3>

              <p className="why-card-text">
               Learn from professionals building real products.
              </p>

            </div>

            {/* Card 3 */}
            <div className="why-card">

              <h3 className="why-card-title">
                Placed, Not Just Certified.
              </h3>

              <p className="why-card-text">
                Training focused on actual placements.
              </p>

            </div>

          </div>

          {/* Stats */}
          <div className="why-stats-grid">

            <div className="why-stat-card">
              <h3>500+</h3>
              <p>Students Trained</p>
            </div>

            <div className="why-stat-card">
              <h3>40+</h3>
              <p>Placed in Jobs</p>
            </div>

            <div className="why-stat-card">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>

            <div className="why-stat-card">
              <h3>DPIIT</h3>
              <p>Recognised</p>
            </div>

          </div>
          {/* Quiz CTA */}

          <div className="why-altalya-quiz-cta">

            <button
              className="primary-button"
              onClick={() => setShowQuiz(true)}
            >
              Not Sure Which Course To Choose?
            </button>

          </div>
          <QuizModal
            isOpen={showQuiz}
            onClose={() => setShowQuiz(false)}
          />
        </div>
      </div>
    </section>
  );
}