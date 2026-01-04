
import { GoogleGenAI, Type } from "@google/genai";
import { VibeResult } from "../types";

export const processVibe = async (mood: string): Promise<VibeResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following mood/vibe from an Indian cultural perspective: "${mood}". 
    Based on this vibe, recommend exactly one Indian Movie (Bollywood or Regional), one Indian Song (Bollywood, Indie-pop, or Classical), and one Indian Snack (Street food or packaged). 
    Ensure the choices resonate deeply with Indian sensibilities. 
    Also, provide a fictional 'Vibe Frequency' (e.g., 432Hz or 808THz) that matches this mood.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vibeAnalysis: {
            type: Type.STRING,
            description: "A short poetic summary of the vibe detected in an Indian context."
          },
          frequency: {
            type: Type.STRING,
            description: "A fictional futuristic frequency value."
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING, description: "Artist/Director/Region info." },
                description: { type: Type.STRING, description: "Brief overview." },
                reasoning: { type: Type.STRING, description: "Why it matches the mood." },
                type: { type: Type.STRING, enum: ['movie', 'song', 'snack'] }
              },
              required: ["title", "subtitle", "description", "reasoning", "type"]
            }
          }
        },
        required: ["vibeAnalysis", "frequency", "recommendations"]
      }
    },
  });

  return JSON.parse(response.text);
};
