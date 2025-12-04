import { Theme } from './types';

export const THEME: Theme = {
  name: 'Light',
  id: 'light',
  colors: {
    bg: 'bg-slate-50',
    panel: 'bg-white',
    displayBg: 'bg-slate-100',
    displayText: 'text-slate-900',
    displayLabel: 'text-slate-500',
    keypadBg: 'bg-white',
    button: {
      default: 'bg-white border border-slate-200 shadow-sm',
      hover: 'hover:bg-slate-50',
      text: 'text-slate-700',
    },
    accent: {
      default: 'bg-indigo-600 shadow-md shadow-indigo-200',
      hover: 'hover:bg-indigo-700',
      text: 'text-white',
    },
    operator: {
      default: 'bg-indigo-50 border border-indigo-100',
      hover: 'hover:bg-indigo-100',
      text: 'text-indigo-600',
    },
    special: {
      default: 'bg-rose-50 border border-rose-100',
      hover: 'hover:bg-rose-100',
      text: 'text-rose-600',
    }
  },
};