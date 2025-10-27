
import React from 'react';

export default function Header(): React.ReactElement {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 md:px-8">
        <h1 className="text-3xl font-bold text-indigo-600">
          AI Quiz Generator
        </h1>
        <p className="text-gray-500 mt-1">
          Create engaging quizzes from your course material in seconds.
        </p>
      </div>
    </header>
  );
}
