import React, { useEffect, useRef } from 'react';
import { Theme } from '../types';

interface DisplayProps {
  value: string;
  result: string | null;
  theme: Theme;
  isAIProcessing: boolean;
}

const Display: React.FC<DisplayProps> = ({ value, result, theme, isAIProcessing }) => {
  const displayRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
      // Auto-scroll to end when value changes
      if (displayRef.current) {
          displayRef.current.scrollLeft = displayRef.current.scrollWidth;
      }
  }, [value]);

  return (
    <div className={`w-full p-6 rounded-3xl mb-4 flex flex-col items-end justify-end h-32 sm:h-40 transition-colors duration-300 ${theme.colors.displayBg} shadow-inner`}>
      <div className={`text-sm sm:text-base mb-1 h-6 transition-colors duration-300 ${theme.colors.displayLabel} font-medium`}>
        {isAIProcessing ? 'Asking Gemini...' : (result !== null ? value : '')}
      </div>
      
      <div className={`w-full flex justify-end overflow-hidden`}>
         <input 
            ref={displayRef}
            readOnly
            value={result !== null ? result : (value || '0')}
            className={`
                w-full bg-transparent text-right outline-none
                text-4xl sm:text-5xl font-mono font-bold
                transition-colors duration-300
                ${theme.colors.displayText}
                ${isAIProcessing ? 'animate-pulse' : ''}
            `}
         />
      </div>
    </div>
  );
};

export default Display;