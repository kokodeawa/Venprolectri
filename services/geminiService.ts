import { GoogleGenAI } from "@google/genai";

export const generateDescription = async (itemName: string): Promise<string> => {
  // Inicializamos dentro de la función para usar la clave del entorno en tiempo de ejecución
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Genera una descripción breve y técnica para el siguiente componente de electricidad, adecuada para un sistema de inventario. Sé conciso y profesional. Componente: "${itemName}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    const text = response.text;
    if (text) {
        return text.trim();
    } else {
        throw new Error("No text response from Gemini");
    }
  } catch (error) {
    console.error("Error en Gemini Service:", error);
    throw new Error("Fallo al generar descripción.");
  }
};