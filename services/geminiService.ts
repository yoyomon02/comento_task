
import { GoogleGenAI, Type } from "@google/genai";
import { ReceiptResultList } from "../types";

export const extractReceiptData = async (base64Image: string): Promise<ReceiptResultList> => {
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });
  
  const prompt = `
    Analyze this receipt image and extract exactly three pieces of information:
    1. Store Name (가게이름)
    2. Total Amount (금액 - as an integer)
    3. Date (날짜 - in YYYY/MM/DD format if possible)
    
    Return the result as a JSON array in this exact order: ["Store Name", TotalAmount, "Date"].
    Ensure the response is a valid JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1] || base64Image,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING, // Since some elements are numbers, we use a flexible prompt but JSON parsing will handle the types
          },
          minItems: 3,
          maxItems: 3,
        }
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    const parsed = JSON.parse(text) as ReceiptResultList;
    
    // Ensure the second element is a number
    if (typeof parsed[1] === 'string') {
      parsed[1] = parseInt((parsed[1] as string).replace(/[^0-9]/g, ''), 10) || 0;
    }

    return parsed;
  } catch (error) {
    console.error("Error extracting receipt data:", error);
    throw error;
  }
};
