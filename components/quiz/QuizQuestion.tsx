type Option = {
  text: string;
  score: number;
};

type Props = {
  question: string;
  options: Option[];
  onAnswer: (score: number) => void;
};

export default function QuizQuestion({
  question,
  options,
  onAnswer,
}: Props) {
  return (
    <div className="content-spacing">

      <h3 className="card-heading quiz-question">
        {question}
      </h3>

      <div className="quiz-options">

        {options.map((option, index) => (
          <button
            key={index}
            className="quiz-option"
            onClick={() => onAnswer(option.score)}
          >
            {option.text}
          </button>
        ))}

      </div>

    </div>
  );
}