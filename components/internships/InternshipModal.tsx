"use client";
import "./InternshipModal.css";
type InternshipModalProps = {
  title: string;
  onClose: () => void;
};

export default function InternshipModal({
  title,
  onClose,
}: InternshipModalProps) {
  return (
    <div className="course-popup-overlay">

      <div className="course-popup-container">

        <div className="course-popup-glow" />

        <div className="course-popup-content">

          {/* HEADER */}

          <div className="course-popup-header">

            <div className="course-popup-heading">

              <p className="eyebrow">
                Internship Program
              </p>

              <h2 className="section-heading course-popup-title">
                {title}
              </h2>

              <p className="body-large course-popup-description">
                Gain real-world industry experience through immersive
                mentorship, collaborative projects, and practical
                training designed for future-ready careers.
              </p>

            </div>

            {/* CLOSE BUTTON */}

            <button
              onClick={onClose}
              className="course-popup-close"
            >
              ✕
            </button>

          </div>

          {/* BENEFITS */}

          <div className="course-popup-grid">

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Real-world project experience
              </p>
            </div>

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Dedicated mentor guidance
              </p>
            </div>

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Internship completion certificate
              </p>
            </div>

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Portfolio-ready practical projects
              </p>
            </div>

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Team collaboration exposure
              </p>
            </div>

            <div className="course-popup-card">
              <div className="course-popup-dot" />
              <p className="course-popup-highlight">
                Interview and career preparation
              </p>
            </div>

          </div>

          {/* FOOTER */}

          <div className="course-popup-footer">

            <p className="course-popup-footer-text">
              Build practical experience and strengthen your portfolio
              through industry-oriented internship training.
            </p>

            <button className="primary-button">
              Apply Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}