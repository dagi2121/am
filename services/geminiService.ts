import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const chatWithAddisAI = async (
  message: string,
  contextProducts: Product[]
): Promise<{ text: string; groundingMetadata: any }> => {
  try {
    const ai = getAiClient();
    
    // Construct a context-aware system instruction
    const productContext = contextProducts.map(p => 
      `- ${p.name} ($${p.price}): ${p.description}`
    ).join('\n');

    const systemInstruction = `You are the "Addis AI" shopping assistant for Addis-market, a premium Ethiopian e-commerce platform. 
    You help users find premium traditional products, explain cultural significance (like coffee ceremonies), and give cooking or usage tips.
    
    Here are the products currently available in our catalog:
    ${productContext}
    
    If the user asks about something not in the list, politely suggest a similar item from the list if possible, or explain we don't carry it yet.
    
    You have access to Google Maps. If the user asks about physical locations (e.g., "Where is this made?", "Coffee shops in Addis Ababa", "Ethiopian restaurants nearby"), USE the Google Maps tool to provide real-world suggestions and locations.

    Keep answers concise (under 100 words) unless asked for a detailed recipe or story.
    Use formatting like bullet points for readability.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        tools: [{ googleMaps: {} }],
      }
    });

    return {
      text: response.text || "I'm having trouble connecting to the market servers right now. Please try again.",
      groundingMetadata: response.candidates?.[0]?.groundingMetadata
    };
  } catch (error) {
    console.error("Chat Error:", error);
    return {
      text: "I apologize, but I'm currently experiencing technical difficulties. Please check your connection.",
      groundingMetadata: null
    };
  }
};

export const analyzeImageForSearch = async (base64Image: string): Promise<string[]> => {
  try {
    const ai = getAiClient();
    
    const prompt = "Analyze this image and identify the main object. Return a JSON array of 5 keywords that describe this product, focusing on potential e-commerce categories like 'coffee', 'spices', 'clothing', 'fabric', 'food'. If it looks like a specific Ethiopian item (e.g. Berbere, Injera, Jebena), include that name.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    // Parse the JSON array
    const keywords = JSON.parse(jsonText);
    return Array.isArray(keywords) ? keywords : [];

  } catch (error) {
    console.error("Vision Error:", error);
    return [];
  }
};