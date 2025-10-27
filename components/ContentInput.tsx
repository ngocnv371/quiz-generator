
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface ContentInputProps {
  sourceText: string;
  setSourceText: (text: string) => void;
  disabled: boolean;
}

export default function ContentInput({ sourceText, setSourceText, disabled }: ContentInputProps): React.ReactElement {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setSourceText(text);
      };
      reader.readAsText(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <ClipboardIcon className="h-6 w-6 mr-2 text-indigo-500" />
        1. Input Content
      </h2>
      <textarea
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
        placeholder="Paste your text here..."
        className="w-full flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
        disabled={disabled}
      />
      <div className="mt-4 text-center text-gray-500">or</div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".txt"
        disabled={disabled}
      />
      <button
        onClick={handleUploadClick}
        className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md border border-gray-300 flex items-center justify-center transition-colors duration-200"
        disabled={disabled}
      >
        <UploadIcon className="h-5 w-5 mr-2" />
        Upload a .txt file
      </button>
    </div>
  );
}
