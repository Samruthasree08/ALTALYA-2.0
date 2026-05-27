import "./course-popup.css";

type Course = {
  id: number;
  course: string;
  title: string;
  hook: string;
  description: string;
  highlights: string[];
  cta: string;
};

type Props = {
  selectedCourse: Course | null;
  closePopup: () => void;
};

export default function CoursePopup({
  selectedCourse,
  closePopup,
}: Props) {
  if (!selectedCourse) return null;

  return (
    <div className="course-popup-overlay">

      <div className="course-popup-container">

        <div className="course-popup-glow" />

        <div className="course-popup-content">

          {/* HEADER */}

          <div className="course-popup-header">

            <div className="course-popup-heading">

              <p className="eyebrow">
                {selectedCourse.course}
              </p>

              <h2 className="section-heading course-popup-title">
                {selectedCourse.title}
              </h2>

              <p className="body-large course-popup-description">
                {selectedCourse.description}
              </p>

            </div>

            <button
              onClick={closePopup}
              className="course-popup-close"
            >
              ✕
            </button>

          </div>

          {/* HIGHLIGHTS */}

          <div className="course-popup-grid">

            {selectedCourse.highlights.map((item) => (

              <div
                key={item}
                className="course-popup-card"
              >

                <div className="course-popup-dot" />

                <h4 className="card-heading course-popup-highlight">
                  {item}
                </h4>

              </div>

            ))}

          </div>

          {/* FOOTER */}

          <div className="course-popup-footer">

            <p className="body-text course-popup-footer-text">
              Learn through immersive projects,
              mentorship, and industry-focused workflows.
            </p>

            <button className="primary-button">
              Register Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}