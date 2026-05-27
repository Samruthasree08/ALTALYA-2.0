import recommendations from "@/data/courseRecommendations.json";
import Link from "next/link";

type Props = {
  score: number;
};

export default function QuizResult({ score }: Props) {

  const result = recommendations.find(
    (item) =>
      score >= item.minScore &&
      score <= item.maxScore
  );

  return (
    <div className="content-spacing">

      <div className="quiz-score">
        {score}/40
      </div>

      <h2 className="section-heading">
        {result?.level}
      </h2>

      <p className="body-large">
        {result?.message}
      </p>

      <div className="quiz-course-list">

        {result?.courses.map((course, index) => (
          <Link
            key={index}
            href="/courses"
            className="quiz-course-pill"
          >
            {course}
          </Link>
        ))}

      </div>

      <button
        className="primary-button"
        onClick={() => window.location.href = "/courses"}
      >
        Explore Courses
        </button>

    </div>
  );
}