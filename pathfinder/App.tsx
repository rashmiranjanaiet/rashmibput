import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import FeatureCard from './components/FeatureCard';
import OutputDisplay from './components/OutputDisplay';
import { FEATURES } from './constants';
import type { Inputs, Feature } from './types';
import { runPromptStream } from './services/geminiService';
import { GithubIcon } from './components/icons';

const App: React.FC = () => {
  const [selectedFeatureId, setSelectedFeatureId] = useState<number>(1);
  const [inputs, setInputs] = useState<Inputs>({});
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const selectedFeature = useMemo(
    () => FEATURES.find((f) => f.id === selectedFeatureId) as Feature,
    [selectedFeatureId]
  );

  const handleSelectFeature = useCallback((id: number) => {
    setSelectedFeatureId(id);
    setInputs({});
    setOutput('');
    setError(null);
  }, []);

  const handleInputChange = useCallback((name: string, value: string) => {
    setInputs((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setOutput('');

    let finalPrompt = selectedFeature.promptTemplate;
    for (const key in inputs) {
      finalPrompt = finalPrompt.replace(`{${key}}`, inputs[key]);
    }

    try {
      for await (const chunk of runPromptStream(finalPrompt)) {
        setOutput((prev) => prev + chunk);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedFeature, inputs]);

  return (
    <div className="flex h-screen font-sans overflow-hidden">
      <Sidebar
        features={FEATURES}
        selectedFeatureId={selectedFeatureId}
        onSelectFeature={handleSelectFeature}
      />
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-between items-center mb-6"
        >
           <h1 className="text-3xl font-bold text-white">PathFinder</h1>
           <a href="https://github.com/google/labs-prototypes/tree/main/frame/pathfinder-ai" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition-colors">
              <GithubIcon className="w-8 h-8"/>
           </a>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 h-[calc(100%-4.5rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFeatureId}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="h-full flex flex-col"
            >
              <FeatureCard
                feature={selectedFeature}
                inputs={inputs}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </motion.div>
          </AnimatePresence>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut", delay: 0.2 }}
            className="h-full flex flex-col mt-8 lg:mt-0"
           >
            <OutputDisplay output={output} isLoading={isLoading} error={error} />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default App;
