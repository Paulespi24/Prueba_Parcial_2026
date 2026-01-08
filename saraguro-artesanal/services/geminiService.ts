
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const GeminiService = {
  generateCulturalDescription: async (productName: string, design: string, materials: string[]) => {
    try {
      const prompt = `Escribe una descripción de marketing cultural corta (máximo 150 caracteres) para una artesanía de Saraguro llamada "${productName}". 
      Tiene un diseño "${design}" y está hecha de: ${materials.join(', ')}. 
      Enfatiza la tradición, la elegancia y el trabajo manual de las artesanas indígenas.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      return response.text || "Tradición milenaria en cada detalle.";
    } catch (error) {
      console.error("Gemini error:", error);
      return "Artesanía tradicional hecha a mano por expertas artesanas de Saraguro.";
    }
  }
};
