"use client";

import { useState } from "react";

import questions from "@/data/quizQuestions.json";

import QuizQuestion from "./QuizQuestion";
import QuizResult from "./QuizResult";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function QuizModal({
  isOpen,
  onClose,
}: Props) {

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [score, setScore] = useState(0);

  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const handleAnswer = (value: number) => {

    const updatedScore = score + value;

    setScore(updatedScore);

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setCompleted(true);
    }
  };

  return (
    <div className="quiz-overlay">

      <div className="quiz-modal glow-card">

        <button
          className="quiz-close"
          onClick={onClose}
        >
          ✕
        </button>

        {!completed ? (
          <>
            <div className="quiz-progress">
              Question {currentQuestion + 1} / {questions.length}
            </div>

            <QuizQuestion
              question={questions[currentQuestion].question}
              options={questions[currentQuestion].options}
              onAnswer={handleAnswer}
            />
          </>
        ) : (
          <QuizResult score={score} onClose={onClose} />
        )}

      </div>

    </div>
  );
}