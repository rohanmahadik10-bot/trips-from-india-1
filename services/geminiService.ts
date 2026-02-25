
import { GoogleGenAI, Type } from "@google/genai";
import { Persona, TravelRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTravelRecommendation(
  persona: Persona,
  interest: string
): Promise<TravelRecommendation> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a high-energy travel planner for 'Trips From India'. 
    Suggest an international travel destination from India for a ${persona.replace('_', ' ')} persona interested in ${interest}. 
    
    IMPORTANT RULES:
    1. DO NOT mention any prices, rates, or costs.
    2. Focus on the 'Vibe' and 'Experience'.
    3. Make the itinerary sound exciting and aspirational.
    4. Mention how it competes with popular Indian spots like Goa/Ladakh in terms of coolness and accessibility.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          duration: { type: Type.STRING },
          vibeCheck: { type: Type.STRING, description: "A catchy 1-liner about the destination vibe" },
          whyItFits: { type: Type.STRING },
          itinerarySummary: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["destination", "duration", "vibeCheck", "whyItFits", "itinerarySummary"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
}
