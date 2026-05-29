import recommendations from "@/data/courseRecommendations.json";
import { useRouter } from "next/navigation";

type Props = {
  score: number;
  onClose?: () => void;
};

export default function QuizResult({ score, onClose }: Props) {
  const router = useRouter();
  const result = recommendations.find(
    (item) =>
      score >= item.minScore &&
      score <= item.maxScore
  );
    const goToCourses = () => {
    onClose?.();   // close modal first → triggers GSAP cleanup
    setTimeout(() => router.push("/courses"), 50); // then navigate
  };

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
          <button
            key={index}
            onClick={goToCourses}
            className="quiz-course-pill"
          >
            {course}
          </button>
        ))}
      </div>

      <button className="primary-button" onClick={goToCourses}>
        Explore Courses
      </button>
    </div>
  );
}