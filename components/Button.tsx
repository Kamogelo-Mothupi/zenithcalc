import React from 'react';
import { Theme } from '../types';

interface ButtonProps {
  label: string | React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'accent' | 'operator' | 'special';
  className?: string;
  theme: Theme;
  double?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'default', 
  className = '', 
  theme,
  double = false
}) => {
  const getThemeClasses = () => {
    switch (variant) {
      case 'accent': return `${theme.colors.accent.default} ${theme.colors.accent.hover} ${theme.colors.accent.text}`;
      case 'operator': return `${theme.colors.operator.default} ${theme.colors.operator.hover} ${theme.colors.operator.text}`;
      case 'special': return `${theme.colors.special.default} ${theme.colors.special.hover} ${theme.colors.special.text}`;
      default: return `${theme.colors.button.default} ${theme.colors.button.hover} ${theme.colors.button.text}`;
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${getThemeClasses()}
        ${double ? 'col-span-2' : ''}
        rounded-2xl
        text-xl font-semibold
        transition-all duration-200
        active:scale-95
        flex items-center justify-center
        h-14 sm:h-16
        shadow-sm
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default Button;