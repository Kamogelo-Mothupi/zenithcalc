export interface Theme {
  name: string;
  id: string;
  colors: {
    bg: string;
    panel: string;
    displayBg: string;
    displayText: string;
    displayLabel: string;
    keypadBg: string;
    button: {
      default: string;
      hover: string;
      text: string;
    };
    accent: {
      default: string;
      hover: string;
      text: string;
    };
    operator: {
      default: string;
      hover: string;
      text: string;
    };
    special: {
      default: string;
      hover: string;
      text: string;
    };
  };
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export enum CalculatorMode {
  STANDARD = 'STANDARD',
  SCIENTIFIC = 'SCIENTIFIC',
  AI = 'AI'
}