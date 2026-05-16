import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const getAIResponse = async (prompt: string): Promise<string> => {
  if (!genAI) {
    return "Gemini API key is not configured. Please add your API key to the environment variables to use the AI assistant.";
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are 'FitBot', an energetic and motivational fitness assistant for IronForge Fitness. You provide concise, helpful advice on workouts, supplements, and nutrition. You are encouraging but direct.",
      }
    });
    
    return response.text || "I'm having trouble thinking right now. Ask me again later!";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I encountered a connection error. Please try again.";
  }
};