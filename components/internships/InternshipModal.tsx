"use client";

import "./InternshipModal.css";
import { useAuth } from "@/components/auth/AuthProvider";

type InternshipModalProps = {
  title: string;
  onClose: () => void;
};

export default function InternshipModal({
  title,
  onClose,
}: InternshipModalProps) {

  const { isLoggedIn, setOpenAuth } = useAuth();

  const formLink =
    "https://docs.google.com/forms/d/e/1FAIpQLSdnZu3ZXrgBuPv7m0Y6qqD3v7gi-WJtzMgVpQtiiAb8DJJh-w/viewform?usp=header";

  const handleApply = () => {
    if (!isLoggedIn) {
      setOpenAuth(true);
      return;
    }

    window.open(formLink, "_blank");
  };

  return (
    <div className="course-popup-overlay">
      <div className="course-popup-container">

        <div className="course-popup-content">

          {/* HEADER */}
          <div className="course-popup-header">

            <h2 className="course-popup-title">
              {title}
            </h2>

            <button
              onClick={onClose}
              className="course-popup-close"
            >
              ✕
            </button>

          </div>

          {/* DESCRIPTION */}
          <p className="course-popup-description">
            Gain real-world industry experience through structured training and projects.
          </p>

          {/* CTA */}
          <button
            className="primary-button"
            onClick={handleApply}
          >
            Apply Now
          </button>

        </div>

      </div>
    </div>
  );
}