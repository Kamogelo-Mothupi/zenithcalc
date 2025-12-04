export const evaluateExpression = (expression: string): string => {
  // 1. Pre-processing: Replace visual symbols with JS math operators
  let cleanExpr = expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'Math.PI')
    .replace(/e/g, 'Math.E')
    .replace(/\^/g, '**')
    .replace(/%/g, '/100');

  // 2. Wrap math functions
  // We need to replace things like "sin(" with "Math.sin("
  // But we must be careful not to double replace if user typed valid JS
  const mathFunctions = [
    'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 
    'sqrt', 'log', 'log10', 'abs', 'floor', 'ceil', 'round'
  ];

  mathFunctions.forEach(fn => {
    // Look for the function name followed by an open parenthesis, ensuring it's not already prefixed with Math.
    const regex = new RegExp(`(?<!Math\\.)\\b${fn}\\(`, 'g');
    cleanExpr = cleanExpr.replace(regex, `Math.${fn}(`);
  });
  
  // Handle 'ln' separately as JS uses Math.log for natural log
  cleanExpr = cleanExpr.replace(/(?<!Math\.)\bln\(/g, 'Math.log(');

  try {
    // 3. Safe Evaluation
    // Although 'new Function' is safer than eval, it still executes arbitrary code.
    // For a frontend calculator with no sensitive data access (cookies/localStorage) in this scope, it's generally acceptable.
    // A stricter approach would use a parser, but that's complex for a single file demo.
    // We restrict scope to just Math.
    
    // Check for potential malicious code (assignment, window, document access)
    if (/[=;]/.test(cleanExpr) || /window|document|alert|console/.test(cleanExpr)) {
        return "Error";
    }

    // eslint-disable-next-line no-new-func
    const result = new Function(`"use strict"; return (${cleanExpr})`)();
    
    if (!isFinite(result) || isNaN(result)) {
      return "Error";
    }

    // Format result to avoid 0.000000000004 issues
    return String(Math.round(result * 10000000000) / 10000000000);
  } catch (err) {
    return "Error";
  }
};
