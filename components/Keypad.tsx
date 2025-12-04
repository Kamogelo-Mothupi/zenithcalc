import React from 'react';
import { Theme, CalculatorMode } from '../types';
import Button from './Button';
import { Delete, Sparkles, Sigma, RotateCcw } from 'lucide-react';

interface KeypadProps {
  onInput: (val: string) => void;
  onClear: () => void;
  onDelete: () => void;
  onEqual: () => void;
  onAISolve: () => void;
  theme: Theme;
  mode: CalculatorMode;
}

const Keypad: React.FC<KeypadProps> = ({ 
  onInput, onClear, onDelete, onEqual, onAISolve, theme, mode 
}) => {
  
  const renderStandardKeys = () => (
    <>
      <Button label="C" onClick={onClear} theme={theme} variant="special" />
      <Button label={<Delete size={24} />} onClick={onDelete} theme={theme} variant="operator" />
      <Button label="%" onClick={() => onInput('%')} theme={theme} variant="operator" />
      <Button label="÷" onClick={() => onInput('÷')} theme={theme} variant="operator" />

      <Button label="7" onClick={() => onInput('7')} theme={theme} />
      <Button label="8" onClick={() => onInput('8')} theme={theme} />
      <Button label="9" onClick={() => onInput('9')} theme={theme} />
      <Button label="×" onClick={() => onInput('×')} theme={theme} variant="operator" />

      <Button label="4" onClick={() => onInput('4')} theme={theme} />
      <Button label="5" onClick={() => onInput('5')} theme={theme} />
      <Button label="6" onClick={() => onInput('6')} theme={theme} />
      <Button label="-" onClick={() => onInput('-')} theme={theme} variant="operator" />

      <Button label="1" onClick={() => onInput('1')} theme={theme} />
      <Button label="2" onClick={() => onInput('2')} theme={theme} />
      <Button label="3" onClick={() => onInput('3')} theme={theme} />
      <Button label="+" onClick={() => onInput('+')} theme={theme} variant="operator" />

      <Button label={<Sparkles size={20} />} onClick={onAISolve} theme={theme} variant="special" />
      <Button label="0" onClick={() => onInput('0')} theme={theme} />
      <Button label="." onClick={() => onInput('.')} theme={theme} />
      <Button label="=" onClick={onEqual} theme={theme} variant="accent" />
    </>
  );

  const renderScientificKeys = () => (
    <>
      {/* Row 1 */}
      <Button label="sin" onClick={() => onInput('sin(')} theme={theme} className="text-sm" />
      <Button label="cos" onClick={() => onInput('cos(')} theme={theme} className="text-sm" />
      <Button label="tan" onClick={() => onInput('tan(')} theme={theme} className="text-sm" />
      <Button label="deg" onClick={() => {}} theme={theme} className="text-sm opacity-50 cursor-not-allowed" /> {/* Placeholder for complexity */}
      
      {/* Row 2 */}
      <Button label="ln" onClick={() => onInput('ln(')} theme={theme} className="text-sm" />
      <Button label="log" onClick={() => onInput('log(')} theme={theme} className="text-sm" />
      <Button label="1/x" onClick={() => onInput('^(-1)')} theme={theme} className="text-sm" />
      <Button label="e" onClick={() => onInput('e')} theme={theme} className="text-sm" />
      
      {/* Row 3 */}
      <Button label="(" onClick={() => onInput('(')} theme={theme} />
      <Button label=")" onClick={() => onInput(')')} theme={theme} />
      <Button label="√" onClick={() => onInput('sqrt(')} theme={theme} />
      <Button label="π" onClick={() => onInput('π')} theme={theme} />
      
       {/* Row 4 */}
      <Button label="x²" onClick={() => onInput('^2')} theme={theme} className="text-sm" />
      <Button label="xʸ" onClick={() => onInput('^')} theme={theme} className="text-sm" />
      <Button label="|x|" onClick={() => onInput('abs(')} theme={theme} className="text-sm" />
      <Button label="!" onClick={() => onInput('!')} theme={theme} className="text-sm opacity-50 cursor-not-allowed" /> {/* Requires factorial logic implementation */}
    </>
  );

  return (
    <div className="w-full">
      {mode === CalculatorMode.SCIENTIFIC && (
         <div className="grid grid-cols-4 gap-3 mb-3 pb-3 border-b border-slate-200">
            {renderScientificKeys()}
         </div>
      )}
      <div className="grid grid-cols-4 gap-3">
        {renderStandardKeys()}
      </div>
    </div>
  );
};

export default Keypad;