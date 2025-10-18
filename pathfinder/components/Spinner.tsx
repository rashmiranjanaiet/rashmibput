
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <div className="w-16 h-16">
        <div className="w-full h-full rounded-full border-4 border-t-indigo-400 border-white/20 animate-spin"></div>
      </div>
    </div>
  );
};

export default Spinner;
