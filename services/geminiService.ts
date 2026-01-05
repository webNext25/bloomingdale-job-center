
import { GoogleGenAI, Type } from "@google/genai";

// Always use the process.env.API_KEY directly for initialization as per SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCareerAdvice = async (skills: string[], industry: string) => {
  if (!process.env.API_KEY) return "AI Career advice is currently unavailable.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 3 career tips for a candidate in ${industry} with these skills: ${skills.join(', ')}. Keep it concise and professional.`,
    });
    // Correctly accessing the text property from GenerateContentResponse
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep updating your profile to receive tailored advice.";
  }
};
