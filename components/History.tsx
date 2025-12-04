import React from 'react';
import { HistoryItem, Theme } from '../types';
import { Trash2, Clock } from 'lucide-react';

interface HistoryProps {
  history: HistoryItem[];
  theme: Theme;
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  isOpen: boolean;
}

const History: React.FC<HistoryProps> = ({ history, theme, onSelect, onClear, isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className={`
      absolute lg:static top-0 left-0 h-full w-full lg:w-64 z-20
      lg:block transition-all duration-300
      ${theme.colors.panel}
      border-r border-gray-200
      flex flex-col
    `}>
      <div className="p-4 flex justify-between items-center border-b border-gray-200">
        <h3 className={`font-semibold flex items-center gap-2 ${theme.colors.displayText}`}>
          <Clock size={18} /> History
        </h3>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className={`p-2 rounded-full hover:bg-slate-100 ${theme.colors.special.text}`}
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {history.length === 0 ? (
          <div className="text-center opacity-40 mt-10">
            <p className={theme.colors.displayText}>No history yet</p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className={`
                w-full text-left p-3 rounded-xl
                transition-colors duration-200
                hover:bg-slate-50
                group
                border border-transparent hover:border-slate-200
              `}
            >
              <div className={`text-sm opacity-60 mb-1 ${theme.colors.displayText}`}>
                {item.expression} =
              </div>
              <div className={`text-lg font-mono font-semibold ${theme.colors.accent.text.replace('text-white', 'text-indigo-600')}`}>
                 {item.result}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default History;