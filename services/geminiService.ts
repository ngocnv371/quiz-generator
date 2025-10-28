import { GoogleGenAI, Type } from "@google/genai";
import type { Quiz, Question, TrueFalseQuestion, MultipleChoiceQuestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: "An array of quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "The type of question, either 'multiple-choice' or 'true-false'.",
          },
          questionText: {
            type: Type.STRING,
            description: "The text of the quiz question.",
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 possible answers for multiple-choice questions. Should be null or empty for true-false questions.",
            items: { type: Type.STRING }
          },
          answer: {
            type: Type.STRING,
            description: "The correct answer. For true-false questions, this must be 'true' or 'false'. For multiple-choice questions, this must be one of the strings from the 'options' array.",
          }
        },
        required: ["type", "questionText", "answer"]
      }
    }
  },
  required: ["questions"]
};

export async function generateQuiz(
  sourceText: string,
  numQuestions: number,
  trueFalseRatio: number,
  language: string,
): Promise<Quiz> {
  const multipleChoiceRatio = 100 - trueFalseRatio;

  const prompt = `
    Based on the following source text, generate a quiz.

    **Instructions:**
    1.  Generate the entire quiz (questions, options, and answers) in ${language}.
    2.  Create exactly ${numQuestions} questions.
    3.  The question types should be approximately ${trueFalseRatio}% True/False and ${multipleChoiceRatio}% Multiple Choice.
    4.  For Multiple Choice questions, provide exactly 4 distinct options.
    5.  The answer for True/False questions must be a string 'true' or 'false'.
    6.  The answer for Multiple Choice questions must exactly match one of the provided options.
    7.  Ensure the questions are relevant to the provided text and test understanding.

    **Source Text:**
    ---
    ${sourceText}
    ---
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.7,
    },
  });
  
  const rawJson = response.text;
  const parsedResponse = JSON.parse(rawJson);

  // Post-process to conform to stricter types (e.g., boolean for True/False answer)
  // FIX: Safely parse and construct question objects to ensure they match the defined types.
  // This prevents type mismatches that can cause errors in other components.
  const processedQuestions = parsedResponse.questions.map((q: any): Question => {
    if (q.type === 'true-false') {
      const question: TrueFalseQuestion = {
        type: 'true-false',
        questionText: q.questionText,
        answer: q.answer.toLowerCase() === 'true',
      };
      return question;
    }
    
    // Assume multiple-choice for any other type
    const question: MultipleChoiceQuestion = {
      type: 'multiple-choice',
      questionText: q.questionText,
      options: q.options || [], // Ensure options is always an array
      answer: q.answer,
    };
    return question;
  });

  return { questions: processedQuestions };
}