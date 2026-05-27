"use client";
import "@/components/home/home.css";

interface QuizPopupProps {
  onStart: () => void;
  onClose: () => void;
}

export default function QuizPopup({
  onStart,
  onClose,
}: QuizPopupProps) {
  return (
    <div className="quiz-popup-wrapper">

      <div className="quiz-popup-card">

        <div className="quiz-popup-content">

          <span className="quiz-popup-tag">
            CAREER QUIZ
          </span>

          <h3 className="quiz-popup-title">
            Confused about
            <br />
            what course to choose?
          </h3>

          <p className="quiz-popup-text">
            Take a quick AI-powered quiz and discover
            the right learning path for your skill level.
          </p>

        </div>

        <div className="quiz-popup-actions">

          <button
            className="primary-button"
            onClick={onStart}
          >
            Take Quiz
          </button>

          <button
            className="quiz-popup-close"
            onClick={onClose}
          >
            Maybe Later
          </button>

        </div>

      </div>

    </div>
  );
}