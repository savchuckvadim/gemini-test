import { GoogleGenAI, Type } from "@google/genai";
import { Product, SeoResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductSeo = async (product: Product): Promise<SeoResult> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Act as a professional SEO copywriter and expert in indoor horticulture for the Spanish market.
    I need you to generate SEO content for a grow light product.
    
    Product Name: ${product.name}
    Manufacturer: ${product.manufacturer}
    Wattage: ${product.wattage}W
    Spectrum: ${product.spectrum}
    Key Feature: ${product.shortDescription}
    
    Please provide the output in JSON format with the following fields:
    1. title: An optimized meta title (max 60 chars) in Spanish.
    2. metaDescription: A compelling meta description (max 160 chars) in Spanish.
    3. productDescriptionSpanish: A persuasive, HTML-formatted (use <p>, <ul>, <li>, <strong>) product description (approx 200 words) selling the benefits of this lamp for indoor growers in Spain.
    4. keywords: An array of 10 relevant SEO keywords/tags in Spanish.
    5. blogPostIdea: A catchy title for a blog post featuring this product.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            metaDescription: { type: Type.STRING },
            productDescriptionSpanish: { type: Type.STRING },
            keywords: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            blogPostIdea: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as SeoResult;

  } catch (error) {
    console.error("Gemini SEO Generation Error:", error);
    throw error;
  }
};