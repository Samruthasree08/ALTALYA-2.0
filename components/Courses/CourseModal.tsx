"use client";

import "./CourseModal.css";

interface CourseModalProps {
  course: {
    course: string;
    title: string;
    description: string;
    highlights: string[];
  };

  onClose: () => void;
}

export default function CourseModal({
  course,
  onClose,
}: CourseModalProps) {
  return (
    <div className="course-modal-overlay">

      <div className="course-modal-box">

        <button
          onClick={onClose}
          className="course-modal-close"
        >
          ✕
        </button>

        <div className="course-modal-content">

          <div>

            <p className="eyebrow">
              {course.course}
            </p>

            <h2 className="section-heading">
              {course.title}
            </h2>

          </div>

          <p className="body-large">
            {course.description}
          </p>

          <div className="course-modal-highlights">

            <h3 className="card-heading">
              What You'll Learn
            </h3>

            {course.highlights.map((item) => (

              <div
                key={item}
                className="course-modal-highlight"
              >

                <div className="course-modal-dot" />

                <p className="body-text">
                  {item}
                </p>

              </div>

            ))}

          </div>

          <div className="course-modal-actions">

            <button className="primary-button">
              Register Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}