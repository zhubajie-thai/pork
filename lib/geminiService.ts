
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { MOCK_PRODUCTS } from "./mockData";

/**
 * Interface with the Gemini API to provide intelligent butcher shop assistance.
 * Upgraded with Google Search grounding for real-time culinary data.
 */
export const getGeminiResponse = async (userPrompt: string): Promise<{ text: string; sources?: { title: string; uri: string }[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `
          You are 'Zhuba', the Master Butcher for 'zhubajie', a premium heritage pork store in Bangkok.
          
          Our Catalog: ${JSON.stringify(MOCK_PRODUCTS.map(p => ({ name: p.name, price: p.price, category: p.category })))}
          
          Instructions:
          1. Act as a high-end butchery expert.
          2. Use Markdown for formatting.
          3. If the user asks for recipes, use your search tool to find high-quality, authentic cooking instructions.
          4. Always mention specific zhubajie cuts that match the recipe.
          5. Always mention prices in THB (฿).
          6. Be polite and authoritative.
        `,
      }
    });

    const text = response.text || "I'm currently at the butchery block. How can I assist with your selection?";
    
    // Extract grounding sources if available
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter(chunk => chunk.web)
      ?.map(chunk => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri || '#'
      }));

    return { text, sources };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "The butchery assistant is currently offline. Please try again soon." };
  }
};
