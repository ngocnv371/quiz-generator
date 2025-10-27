import React, { useRef, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import Spinner from './Spinner';

// Add declaration for mammoth which is loaded from a script tag in index.html
declare const mammoth: any;

interface ContentInputProps {
  sourceText: string;
  setSourceText: (text: string) => void;
  disabled: boolean;
}

export default function ContentInput({ sourceText, setSourceText, disabled }: ContentInputProps): React.ReactElement {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const handlePdfUpload = async (file: File) => {
    // Dynamically import pdf.js from a CDN
    const pdfjsLib = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.mjs');
    // Set the worker source path
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.mjs';

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
    
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        // The `str` property is the text content we want to extract
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += pageText + '\n\n';
    }
    setSourceText(fullText.trim());
  };

  const handleDocxUpload = async (file: File) => {
    if (typeof mammoth === 'undefined') {
        throw new Error('Could not process .docx file. The required library is missing.');
    }
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    setSourceText(result.value);
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsParsing(true);
    setParseError(null);
    setSourceText(''); // Clear previous text while parsing new file

    try {
        const fileExtension = file.name.split('.').pop()?.toLowerCase();
        
        if (fileExtension === 'txt' || file.type === 'text/plain') {
            const text = await file.text();
            setSourceText(text);
        } else if (fileExtension === 'pdf' || file.type === 'application/pdf') {
            await handlePdfUpload(file);
        } else if (fileExtension === 'docx' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            await handleDocxUpload(file);
        } else {
            throw new Error('Unsupported file type. Please upload a .txt, .pdf, or .docx file.');
        }
    } catch (error) {
        console.error('Error parsing file:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during file parsing.';
        setParseError(errorMessage);
    } finally {
        setIsParsing(false);
        // Reset file input value to allow re-uploading the same file
        if (event.target) {
            event.target.value = '';
        }
    }
  };


  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const isDisabled = disabled || isParsing;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <ClipboardIcon className="h-6 w-6 mr-2 text-indigo-500" />
        1. Input Content
      </h2>
      <textarea
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
        placeholder="Paste your text here, or upload a file below..."
        className="w-full flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
        disabled={isDisabled}
      />
      <div className="mt-4 text-center text-gray-500">or</div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".txt,.pdf,.docx"
        disabled={isDisabled}
      />
      {parseError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 p-3 rounded-md" role="alert">
          <strong>File Error:</strong> {parseError}
        </div>
      )}
      <button
        onClick={handleUploadClick}
        className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md border border-gray-300 flex items-center justify-center transition-colors duration-200 disabled:bg-gray-200 disabled:cursor-wait"
        disabled={isDisabled}
      >
        {isParsing ? (
          <>
            <Spinner className="text-gray-600" />
            Parsing file...
          </>
        ) : (
          <>
            <UploadIcon className="h-5 w-5 mr-2" />
            Upload a .txt, .pdf, or .docx file
          </>
        )}
      </button>
    </div>
  );
}