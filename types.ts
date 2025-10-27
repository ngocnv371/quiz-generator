
export interface MultipleChoiceQuestion {
  type: 'multiple-choice';
  questionText: string;
  options: string[];
  answer: string;
}

export interface TrueFalseQuestion {
  type: 'true-false';
  questionText: string;
  answer: boolean;
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion;

export interface Quiz {
  questions: Question[];
}
