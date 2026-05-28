"use client";

import "./CourseModal.css";

interface CourseModalProps {
  course: {
    course: string;
    title: string;
    description: string;
    highlights: string[];
    formLink?: string;
  };

  onClose: () => void;
}

export default function CourseModal({
  course,
  onClose,
}: CourseModalProps) {

  const handleRegister = () => {

    if (!course?.formLink) {
      alert("Form link missing");
      return;
    }

    window.open(course.formLink, "_blank");
  };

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

          {/* TITLE */}
          <div>

            <p className="eyebrow">
              {course.course}
            </p>

            <h2 className="section-heading">
              {course.title}
            </h2>

          </div>

          {/* DESCRIPTION */}
          <p className="body-large">
            {course.description}
          </p>

          {/* HIGHLIGHTS */}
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

          {/* BUTTONS */}
          <div className="course-modal-actions">

            <button
              className="primary-button"
              onClick={handleRegister}
            >
              Register Now
            </button>

            <button
              className="secondary-button"
              onClick={onClose}
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}