// src/components/Question.tsx
import React from 'react';

interface QuestionProps {
  question: string;
}

const Question: React.FC<QuestionProps> = ({ question }) => {
  return (
    <h2 className="text-2xl font-bold mb-4">{question}</h2>
  );
};

export default Question;
