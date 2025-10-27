import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromoBannerProps {
  onStart: () => void;
}

export default function PromoBanner({ onStart }: PromoBannerProps): React.ReactElement {
  return (
    <div className="relative bg-gradient-to-br from-indigo-700 to-purple-600 rounded-2xl shadow-2xl overflow-hidden text-white animate-fade-in border border-indigo-500/50">
      <div className="absolute inset-0 opacity-10 mix-blend-soft-light">
        {/* Background pattern */}
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                    <circle id="pattern-circle" cx="20" cy="20" r="2" fill="currentColor"></circle>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern-circles)"></rect>
        </svg>
      </div>
      <div className="relative grid md:grid-cols-2 items-center gap-8 p-8 md:p-12">
        <div className="space-y-6 z-10">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm text-sm font-semibold py-1 px-3 rounded-full">
            <SparklesIcon className="h-4 w-4 mr-2 text-yellow-300" />
            Powered by Gemini
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
            Unlock Knowledge, Instantly.
          </h2>
          <p className="text-lg text-indigo-100 max-w-md">
            Leverage the power of AI to generate engaging quizzes from any text in seconds. Your ultimate tool for smarter learning.
          </p>
          <button
            onClick={onStart}
            className="bg-white text-indigo-700 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-indigo-100 transition-all duration-300 transform hover:scale-105"
          >
            Create Your Quiz Now
          </button>
        </div>
        <div className="hidden md:block relative h-full">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-purple-400 rounded-full opacity-30 mix-blend-lighten filter blur-3xl animate-blob"></div>
          <div className="absolute -right-4 top-24 w-48 h-48 bg-indigo-300 rounded-full opacity-30 mix-blend-lighten filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute right-20 -bottom-8 w-56 h-56 bg-pink-400 rounded-full opacity-30 mix-blend-lighten filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </div>
    </div>
  );
}
