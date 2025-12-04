import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const solveWithAI = async (expression: string): Promise<string> => {
  if (!genAI) {
    throw new Error("API Key not configured");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Use 2.5 flash for speed

    const prompt = `
      You are a calculator assistant. The user provides a mathematical expression or a natural language math question.
      Your task is to return ONLY the result.
      
      Rules:
      1. If the input is a math expression (e.g., "5 + 5", "sqrt(144)"), evaluate it and return just the number.
      2. If the input is a question (e.g., "distance to the moon in km", "15% of 85"), answer with just the numerical value or a very short unit string (e.g. "384,400 km").
      3. Do not add markdown, explanations, or "Here is the answer". Just the result.
      4. If the input is nonsensical or not math-related, return "Error".
      
      Input: "${expression}"
    `;

    const response = await model.generateContent(prompt);
    const text = response.response.text();
    return text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error";
  }
};

// We use the 2.5-flash model as recommended for basic text tasks.
// Note: The system instruction in the prompt helps enforce strict output format.
