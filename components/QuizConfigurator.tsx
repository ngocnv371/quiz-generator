
import React from 'react';

interface QuizConfiguratorProps {
  numQuestions: number;
  setNumQuestions: (num: number) => void;
  questionTypeRatio: number;
  setQuestionTypeRatio: (ratio: number) => void;
  disabled: boolean;
}

const Slider = ({ label, value, min, max, onChange, disabled, displayValue }: {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
    displayValue: string;
}) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-gray-700">{label}</label>
            <span className="text-indigo-600 font-semibold bg-indigo-100 px-2 py-1 rounded-md text-sm">{displayValue}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:accent-gray-400"
        />
    </div>
);


export default function QuizConfigurator({
  numQuestions,
  setNumQuestions,
  questionTypeRatio,
  setQuestionTypeRatio,
  disabled
}: QuizConfiguratorProps): React.ReactElement {
  
  const multipleChoiceRatio = 100 - questionTypeRatio;
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 16v-2m0-8v-2m0 16V4m6 12v2m-6-8v2m-6 8v2m6-16V4m-6 4h2m16 0h-2m-8 8h2m-16 0h2m8 8h2m-8-8h2m8-8h2m-8 8h2" />
        </svg>
        2. Configure Quiz
      </h2>
      <div className="space-y-6">
        <Slider
            label="Number of Questions"
            value={numQuestions}
            min={10}
            max={20}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            disabled={disabled}
            displayValue={`${numQuestions}`}
        />
        <div>
            <Slider
                label="Question Type Ratio"
                value={questionTypeRatio}
                min={0}
                max={100}
                onChange={(e) => setQuestionTypeRatio(Number(e.target.value))}
                disabled={disabled}
                displayValue={`${questionTypeRatio}% T/F, ${multipleChoiceRatio}% MC`}
            />
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 overflow-hidden">
                <div className="bg-green-500 h-2.5" style={{ width: `${questionTypeRatio}%`, transition: 'width 0.2s' }}></div>
            </div>
             <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>True/False</span>
                <span>Multiple Choice</span>
            </div>
        </div>
      </div>
    </div>
  );
}
