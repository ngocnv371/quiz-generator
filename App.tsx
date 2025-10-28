import React, { useState, useCallback } from 'react';
import type { Quiz } from './types';
import { generateQuiz } from './services/geminiService';
import Header from './components/Header';
import ContentInput from './components/ContentInput';
import QuizConfigurator from './components/QuizConfigurator';
import QuizPreview from './components/QuizPreview';
import Spinner from './components/Spinner';
import PromoBanner from './components/PromoBanner';

export default function App(): React.ReactElement {
  const [sourceText, setSourceText] = useState<string>('');
  const [numQuestions, setNumQuestions] = useState<number>(10);
  const [questionTypeRatio, setQuestionTypeRatio] = useState<number>(50); // % of True/False
  const [language, setLanguage] = useState<string>('English');
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);

  const handleGenerateQuiz = useCallback(async () => {
    if (!sourceText.trim()) {
      setError('Please provide some source text to generate the quiz from.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setQuiz(null);

    try {
      const generatedQuiz = await generateQuiz(sourceText, numQuestions, questionTypeRatio, language);
      setQuiz(generatedQuiz);
    } catch (e) {
      console.error(e);
      setError('Failed to generate quiz. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, numQuestions, questionTypeRatio, language]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {!showForm && (
            <PromoBanner onStart={() => setShowForm(true)} />
          )}

          {showForm && (
            <div className="space-y-8 animate-slide-up">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ContentInput sourceText={sourceText} setSourceText={setSourceText} disabled={isLoading} />
                <QuizConfigurator
                  numQuestions={numQuestions}
                  setNumQuestions={setNumQuestions}
                  questionTypeRatio={questionTypeRatio}
                  setQuestionTypeRatio={setQuestionTypeRatio}
                  language={language}
                  setLanguage={setLanguage}
                  disabled={isLoading}
                />
              </div>

              <div className="text-center">
                <button
                  onClick={handleGenerateQuiz}
                  disabled={isLoading || !sourceText.trim()}
                  className="w-full md:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
                >
                  {isLoading ? (
                    <>
                      <Spinner className="text-white" />
                      Generating...
                    </>
                  ) : (
                    'Generate Quiz'
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {quiz && <QuizPreview quiz={quiz} />}
        </div>
      </main>
    </div>
  );
}