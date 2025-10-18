
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Spinner from './Spinner';
import { SparklesIcon } from './icons';

interface OutputDisplayProps {
  output: string;
  isLoading: boolean;
  error: string | null;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ output, isLoading, error }) => {
  return (
    <div className="glass-card p-6 rounded-2xl shadow-2xl h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
        <SparklesIcon className="w-6 h-6 mr-2 text-indigo-300" />
        Your Results
      </h3>
      <div className="flex-grow bg-black/20 rounded-lg p-4 overflow-y-auto prose prose-sm dark:prose-invert max-w-none text-gray-200">
        {isLoading && !output && <Spinner />}
        {error && <div className="text-red-400 p-4 rounded-md bg-red-900/30"><strong>Error:</strong> {error}</div>}
        
        {(!isLoading || output) && !error && (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {output}
            </ReactMarkdown>
        )}

        {isLoading && output && (
            <div className="flex justify-center mt-2">
                <div className="w-2 h-2 bg-indigo-300 rounded-full animate-pulse mx-1"></div>
                <div className="w-2 h-2 bg-indigo-300 rounded-full animate-pulse mx-1" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-indigo-300 rounded-full animate-pulse mx-1" style={{animationDelay: '0.4s'}}></div>
            </div>
        )}

        {!isLoading && !error && !output && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
            <SparklesIcon className="w-16 h-16 mb-4 text-gray-500" />
            <p className="font-medium text-gray-300">Your personalized insights will appear here.</p>
            <p className="text-sm">Fill out the form and click "Generate Insights" to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputDisplay;
