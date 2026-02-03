
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CHROME_STRATEGY_PROMPT } from "../constants";

export const analyzeChart = async (base64Image: string, mimeType: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Using gemini-3-flash-preview for fast but smart multimodal analysis
  const model = "gemini-3-flash-preview";
  
  const imagePart = {
    inlineData: {
      mimeType,
      data: base64Image,
    },
  };

  const textPart = {
    text: CHROME_STRATEGY_PROMPT
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, textPart] },
      config: {
        temperature: 0.4,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text || "Analysis failed to generate meaningful insights.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to communicate with the ChromeVision engine.");
  }
};
