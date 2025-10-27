import React, { useState, useEffect } from 'react';
import type { Quiz, Question } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';
import { CheckIcon } from './icons/CheckIcon';
import { XIcon } from './icons/XIcon';

interface QuizPreviewProps {
  quiz: Quiz;
}

interface QuestionCardProps {
  question: Question;
  index: number;
  isAnimated: boolean;
}

const QuestionCard = ({ question, index, isAnimated }: QuestionCardProps) => {
  const animationStyle = isAnimated
    ? 'opacity-100 transform translate-y-0'
    : 'opacity-0 transform translate-y-4';

  return (
    <div
      className={`bg-white p-6 rounded-xl border border-gray-200 shadow-sm transition-all duration-500 ease-out ${animationStyle}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <p className="font-bold text-lg text-gray-800 mb-4">
        <span className="text-indigo-600 mr-2">{index + 1}.</span>
        {question.questionText}
      </p>
      {question.type === 'multiple-choice' && (
        <ul className="space-y-3">
          {question.options.map((option, i) => (
            <li
              key={i}
              className={`flex items-center p-3 rounded-lg border transition-all duration-200 ease-in-out transform hover:scale-[1.02] ${
                option === question.answer
                  ? 'bg-green-50 border-green-300 text-green-900 font-semibold'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {option === question.answer && <CheckIcon className="h-5 w-5 mr-3 text-green-500 flex-shrink-0" />}
              <span className="flex-grow">{option}</span>
            </li>
          ))}
        </ul>
      )}
      {question.type === 'true-false' && (
        <div className="flex items-center space-x-2">
            <div className={`inline-flex items-center px-4 py-2 text-base font-bold rounded-lg ${question.answer ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {question.answer ? <CheckIcon className="h-5 w-5 mr-2" /> : <XIcon className="h-5 w-5 mr-2" />}
                <span>{question.answer ? 'True' : 'False'}</span>
            </div>
            <span className="text-gray-600 font-medium">- Correct Answer</span>
        </div>
      )}
    </div>
  );
};


export default function QuizPreview({ quiz }: QuizPreviewProps): React.ReactElement {
  // FIX: Explicitly typing useState to ensure `isAnimated` is always a boolean.
  // This resolves a TypeScript error where `isAnimated` was being inferred as `any`.
  const [isAnimated, setIsAnimated] = useState<boolean>(false);

  // Trigger animation after component mounts or when quiz changes
  useEffect(() => {
    setIsAnimated(false); // Reset animation state
    const timer = setTimeout(() => setIsAnimated(true), 100);
    return () => clearTimeout(timer);
  }, [quiz]);

  const handleExport = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(quiz, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "quiz.json";
    link.click();
  };

  return (
    <div className="bg-white p-4 sm:p-8 rounded-xl shadow-lg border border-gray-200 mt-8">
      <div className="flex justify-between items-center mb-6 border-b pb-4 border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">
          Generated Quiz
        </h2>
        <button
          onClick={handleExport}
          className="bg-green-600 text-white font-bold py-2 px-5 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 transform hover:scale-105 flex items-center"
        >
          <DownloadIcon className="h-5 w-5 mr-2" />
          Export to JSON
        </button>
      </div>
      <div className="space-y-5">
        {quiz.questions.map((q, i) => (
          <QuestionCard key={i} question={q} index={i} isAnimated={isAnimated} />
        ))}
      </div>
    </div>
  );
}
