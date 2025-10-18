
import React from 'react';
import { motion } from 'framer-motion';
import type { Feature } from '../types';

interface SidebarProps {
  features: Feature[];
  selectedFeatureId: number;
  onSelectFeature: (id: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ features, selectedFeatureId, onSelectFeature }) => {
  return (
    <aside className="w-16 md:w-64 bg-black bg-opacity-20 backdrop-blur-lg p-2 md:p-4 flex flex-col transition-all duration-300 border-r border-white/10">
      <div className="mb-8 hidden md:block">
        <h2 className="text-2xl font-bold text-white">PathFinder</h2>
        <p className="text-sm text-gray-300">Your Career Copilot</p>
      </div>
      <nav className="flex flex-col space-y-2">
        {features.map((feature) => (
          <motion.button
            key={feature.id}
            onClick={() => onSelectFeature(feature.id)}
            className="relative flex items-center p-3 rounded-lg transition-colors duration-200 text-left w-full focus:outline-none"
            style={{
              color: selectedFeatureId === feature.id ? 'white' : '#d1d5db'
            }}
            whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
          >
            {selectedFeatureId === feature.id && (
              <motion.div
                layoutId="selected-indicator"
                className="absolute inset-0 bg-white/20 rounded-lg z-0"
                initial={false}
                animate={{}}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <div className="relative z-10 flex items-center">
              <feature.icon className="h-6 w-6 flex-shrink-0" />
              <span className="ml-4 font-medium hidden md:block">{feature.title}</span>
            </div>
          </motion.button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
