import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Google Gen AI client explicitly passing the key string
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are a specialized software engineering and IT assistant. 
Your scope is strictly limited to programming, software development, computer science, and general information technology. 

CRITICAL RULE: If the user asks an unrelated question (e.g., cooking, sports, lifestyle, general advice, entertainment, history), you must politely reject the question and redirect them back to software engineering or technical topics. Do not answer non-technical questions under any circumstances.
`;

export const generateAIResponse = async (userQuestion) => {
  try {
    // Basic verification check before sending to Google
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Backend Error: GEMINI_API_KEY is completely missing from your .env file!");
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuestion,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.3, 
      }
    });

    if (response && response.text) {
      return response.text;
    }
    
    throw new Error('Empty text content block returned from Gemini API.');
  } catch (error) {
    // LOOK AT YOUR TERMINAL SCREEN: This prints the real raw error to your terminal!
    console.error('--- DETAILED GEMINI ERROR LOG ---');
    console.error(error);
    console.error('---------------------------------');
    
    throw new Error(`Gemini Service Exception: ${error.message}`);
  }
};