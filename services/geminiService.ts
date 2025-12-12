import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AiSuggestion } from "../types";

// Initialize Gemini Client
// Safely access process.env to avoid "process is not defined" crashes in browser
const getApiKey = () => {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env.API_KEY || '';
    }
    // Fallback for Vite or other bundlers using import.meta.env
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      // @ts-ignore
      return import.meta.env.VITE_API_KEY || '';
    }
  } catch (e) {
    return '';
  }
  return '';
};

const API_KEY = getApiKey();
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeUrlForAppConfig = async (url: string): Promise<AiSuggestion> => {
  if (!API_KEY) {
    console.warn("API Key missing, returning mock data");
    return {
      suggestedName: "My Native App",
      suggestedColor: "#3b82f6",
      suggestedDescription: "A native application wrapper for the web platform.",
      featuresDetected: ["Responsive Design", "Fast Loading"]
    };
  }

  const prompt = `
    Analyze the following website URL context (simulated based on the string provided) and suggest configuration for a mobile app version of this site.
    URL: ${url}
    
    If the URL is generic or unreachable, infer based on the domain name.
    
    Provide:
    1. A catchy App Name (max 20 chars).
    2. A primary brand color (Hex code).
    3. A short, engaging app store description (max 120 chars).
    4. A list of 3 potential native features this site might benefit from (e.g., Camera, Location).
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      suggestedName: { type: Type.STRING },
      suggestedColor: { type: Type.STRING },
      suggestedDescription: { type: Type.STRING },
      featuresDetected: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING } 
      }
    },
    required: ["suggestedName", "suggestedColor", "suggestedDescription", "featuresDetected"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AiSuggestion;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    // Fallback
    return {
      suggestedName: "Web App",
      suggestedColor: "#10b981",
      suggestedDescription: "Experience our website as a powerful native application.",
      featuresDetected: ["Web View", "Online Support"]
    };
  }
};