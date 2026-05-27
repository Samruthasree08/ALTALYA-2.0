"use client";

import "./CourseModal.css";

type CourseModalProps = {
  title: string;
  formLink?: string;
  onClose: () => void;
};

export default function CourseModal({ title, formLink, onClose }: CourseModalProps) {
  const handleRegister = () => {
    if (formLink) {
      window.open(formLink, "_blank");
    }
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

      <div className="section-header section-header-sm section-header-left">

        <p className="eyebrow">
          Internship Program
        </p>

        <h2 className="section-heading">
          {title}
        </h2>

      </div>

      <p className="body-large">
        Gain real-world experience through practical projects,
        mentorship, and career-focused training.
      </p>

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
