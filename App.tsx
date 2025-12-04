import React, { useState, useCallback } from 'react';
import { THEME } from './constants';
import { HistoryItem, CalculatorMode } from './types';
import Display from './components/Display';
import Keypad from './components/Keypad';
import History from './components/History';
import { evaluateExpression } from './utils/calculatorLogic';
import { solveWithAI } from './services/geminiService';
import { Menu, Calculator, FlaskConical } from 'lucide-react';

const App: React.FC = () => {
  const [displayValue, setDisplayValue] = useState<string>('');
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [mode, setMode] = useState<CalculatorMode>(CalculatorMode.STANDARD);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isAIProcessing, setIsAIProcessing] = useState<boolean>(false);

  // Handle Input
  const handleInput = useCallback((val: string) => {
    if (result !== null) {
      // If we have a result and user types an operator, continue with result
      if (['+', '-', '×', '÷', '^', '%'].includes(val)) {
        setDisplayValue(result + val);
      } else {
        // Otherwise start new
        setDisplayValue(val);
      }
      setResult(null);
    } else {
      setDisplayValue(prev => prev + val);
    }
  }, [result]);

  // Clear
  const handleClear = () => {
    setDisplayValue('');
    setResult(null);
  };

  // Delete
  const handleDelete = () => {
    if (result !== null) {
      handleClear();
    } else {
      setDisplayValue(prev => prev.slice(0, -1));
    }
  };

  // Calculate
  const handleEqual = () => {
    if (!displayValue) return;

    const calcResult = evaluateExpression(displayValue);
    setResult(calcResult);

    if (calcResult !== 'Error') {
      addToHistory(displayValue, calcResult);
    }
  };

  // AI Solve
  const handleAISolve = async () => {
    if (!displayValue) return;
    
    setIsAIProcessing(true);
    const aiResult = await solveWithAI(displayValue);
    setIsAIProcessing(false);
    
    setResult(aiResult);
    if (aiResult !== 'Error') {
      addToHistory(displayValue + ' (AI)', aiResult);
    }
  };

  // History Helper
  const addToHistory = (expression: string, resultVal: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      expression,
      result: resultVal,
      timestamp: Date.now()
    };
    setHistory(prev => [newItem, ...prev].slice(0, 50));
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 transition-colors duration-500 ${THEME.colors.bg}`}>
      
      {/* Main Container */}
      <div className={`
        relative w-full max-w-5xl h-[90vh] sm:h-auto sm:min-h-[600px]
        rounded-[2rem] shadow-xl overflow-hidden
        flex flex-col lg:flex-row
        transition-colors duration-300
        ${THEME.colors.panel}
        border border-slate-200
      `}>
        
        {/* History Sidebar (Desktop: Static, Mobile: Absolute Overlay) */}
        <div className={`${isHistoryOpen ? 'block' : 'hidden'} lg:block absolute lg:static z-20 h-full`}>
           <History 
             history={history} 
             theme={THEME} 
             onSelect={(item) => {
               setDisplayValue(item.result);
               setResult(null);
               if (window.innerWidth < 1024) setIsHistoryOpen(false);
             }}
             onClear={() => setHistory([])}
             isOpen={true} // Controlled by parent div visibility
           />
           {/* Mobile Close Overlay */}
           {isHistoryOpen && (
             <div 
               className="lg:hidden fixed inset-0 bg-black/20 z-[-1]"
               onClick={() => setIsHistoryOpen(false)}
             />
           )}
        </div>

        {/* Calculator Main Area */}
        <div className="flex-1 flex flex-col h-full relative z-10">
          
          {/* Header */}
          <header className="flex justify-center items-center p-6 relative">
            <button 
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              className={`lg:hidden absolute left-6 p-2 rounded-full hover:bg-slate-100 ${THEME.colors.displayText}`}
            >
              <Menu size={24} />
            </button>

            <div className="flex gap-2 bg-slate-100 p-1 rounded-full border border-slate-200">
              <button 
                onClick={() => setMode(CalculatorMode.STANDARD)}
                className={`p-2 rounded-full transition-all ${mode === CalculatorMode.STANDARD ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="Standard"
              >
                <Calculator size={18} />
              </button>
              <button 
                onClick={() => setMode(CalculatorMode.SCIENTIFIC)}
                className={`p-2 rounded-full transition-all ${mode === CalculatorMode.SCIENTIFIC ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="Scientific"
              >
                <FlaskConical size={18} />
              </button>
            </div>
          </header>

          {/* Content */}
          <div className="flex-1 p-4 sm:p-8 flex flex-col max-w-md mx-auto w-full">
            <Display 
              value={displayValue} 
              result={result} 
              theme={THEME}
              isAIProcessing={isAIProcessing}
            />
            
            <Keypad 
              onInput={handleInput}
              onClear={handleClear}
              onDelete={handleDelete}
              onEqual={handleEqual}
              onAISolve={handleAISolve}
              theme={THEME}
              mode={mode}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;