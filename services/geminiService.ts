
import { GoogleGenAI, Type } from "@google/genai";
import type { Quiz, Question, TrueFalseQuestion } from '../types';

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
  trueFalseRatio: number
): Promise<Quiz> {
  const multipleChoiceRatio = 100 - trueFalseRatio;

  const prompt = `
    Based on the following source text, generate a quiz.

    **Instructions:**
    1.  Create exactly ${numQuestions} questions.
    2.  The question types should be approximately ${trueFalseRatio}% True/False and ${multipleChoiceRatio}% Multiple Choice.
    3.  For Multiple Choice questions, provide exactly 4 distinct options.
    4.  The answer for True/False questions must be a string 'true' or 'false'.
    5.  The answer for Multiple Choice questions must exactly match one of the provided options.
    6.  Ensure the questions are relevant to the provided text and test understanding.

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
  const processedQuestions = parsedResponse.questions.map((q: any): Question => {
    if (q.type === 'true-false') {
      return {
        ...q,
        answer: q.answer.toLowerCase() === 'true',
      } as TrueFalseQuestion;
    }
    return q;
  });

  return { questions: processedQuestions };
}
