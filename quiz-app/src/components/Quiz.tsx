// src/components/Quiz.tsx
'use client';

import React, { useState } from 'react';
import Question from './Question';
import Options from './Options';

const quizData = [
  {
    question: 'What is the capital of France?',
    options: ['London', 'Paris', 'Berlin', 'Madrid'],
    correctAnswer: 'Paris',
  },
  {
    question: 'What is 2 + 2?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '4',
  },
];

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = () => {
    if (selectedOption === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setSelectedOption(null);
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz finished
      alert(`Quiz finished! Your score is: ${score}`);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-4 border rounded-lg shadow-lg">
      <Question question={quizData[currentQuestion].question} />
      <Options
        options={quizData[currentQuestion].options}
        selectedOption={selectedOption}
        onSelectOption={handleSelectOption}
      />
      <button
        onClick={handleNextQuestion}
        disabled={!selectedOption}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-400"
      >
        Next
      </button>
    </div>
  );
};

export default Quiz;
