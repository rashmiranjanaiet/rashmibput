
import React from 'react';
import { motion } from 'framer-motion';
import type { Feature, Inputs } from '../types';

interface FeatureCardProps {
  feature: Feature;
  inputs: Inputs;
  onInputChange: (name: string, value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, inputs, onInputChange, onSubmit, isLoading }) => {
  return (
    <div className="glass-card p-6 rounded-2xl shadow-2xl h-full flex flex-col">
      <div className="flex items-center mb-4">
        <feature.icon className="h-8 w-8 text-indigo-300 mr-3" />
        <div>
          <h3 className="text-xl font-bold text-white">{feature.title}</h3>
          <p className="text-sm text-gray-300">{feature.description}</p>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-4">
        {feature.inputFields.map((field, i) => (
          <motion.div 
            key={field.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <label htmlFor={field.name} className="block text-sm font-medium text-gray-200 capitalize mb-1">
              {field.name.replace(/_/g, ' ')}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={field.name}
                name={field.name}
                rows={field.rows || 3}
                className="w-full p-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-200"
                placeholder={field.placeholder}
                value={inputs[field.name] || ''}
                onChange={(e) => onInputChange(field.name, e.target.value)}
              />
            ) : (
              <input
                type="text"
                id={field.name}
                name={field.name}
                className="w-full p-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-200"
                placeholder={field.placeholder}
                value={inputs[field.name] || ''}
                onChange={(e) => onInputChange(field.name, e.target.value)}
              />
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-6">
        <motion.button
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg disabled:bg-indigo-400/50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center shadow-lg"
          whileHover={{ scale: isLoading ? 1 : 1.05, y: isLoading ? 0 : -2, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
          whileTap={{ scale: isLoading ? 1 : 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            'Generate Insights'
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default FeatureCard;
