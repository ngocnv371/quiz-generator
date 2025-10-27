import React from 'react';
import type { Quiz, Question } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface QuizPreviewProps {
  quiz: Quiz;
}

// Fix: Moved QuestionCard outside of the QuizPreview component and defined a clear props interface.
// This resolves a TypeScript error related to the `key` prop and follows React best practices
// by preventing the component from being redefined on every render.
interface QuestionCardProps {
  question: Question;
  index: number;
}

const QuestionCard = ({ question, index }: QuestionCardProps) => {
  return (
    <div className="bg-white p-5 rounded-lg border border-gray-200">
      <p className="font-semibold text-gray-800 mb-3">
        {index + 1}. {question.questionText}
      </p>
      {question.type === 'multiple-choice' && (
        <ul className="space-y-2">
          {question.options.map((option, i) => (
            <li
              key={i}
              className={`p-2 rounded-md border ${
                option === question.answer
                  ? 'bg-green-100 border-green-300 text-green-800 font-bold'
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
      {question.type === 'true-false' && (
        <div className="flex items-center space-x-4">
            <span className={`px-3 py-1 text-sm font-bold rounded-full ${question.answer ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                Correct Answer: {question.answer.toString().charAt(0).toUpperCase() + question.answer.toString().slice(1)}
            </span>
        </div>
      )}
    </div>
  );
};


export default function QuizPreview({ quiz }: QuizPreviewProps): React.ReactElement {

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
    <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow-inner border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Quiz Preview</h2>
        <button
          onClick={handleExport}
          className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 flex items-center"
        >
          <DownloadIcon className="h-5 w-5 mr-2" />
          Export to JSON
        </button>
      </div>
      <div className="space-y-4">
        {quiz.questions.map((q, i) => (
          <QuestionCard key={i} question={q} index={i} />
        ))}
      </div>
    </div>
  );
}
