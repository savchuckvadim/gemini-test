import { GoogleGenAI, Type } from "@google/genai";
import { Product, SeoResult, Language, BlogPost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const languageNames = {
  es: "Spanish (Spain)",
  en: "English (Europe)",
  fr: "French",
  de: "German"
};

export const generateProductSeo = async (product: Product, lang: Language): Promise<SeoResult> => {
  const model = "gemini-2.5-flash";
  const targetLang = languageNames[lang];

  const prompt = `
    Act as a professional SEO copywriter and expert in indoor horticulture.
    I need you to generate SEO content for a grow light product targeting the ${targetLang} market.
    
    Product Name: ${product.name}
    Manufacturer: ${product.manufacturer}
    Wattage: ${product.wattage}W
    Spectrum: ${product.spectrum}
    Key Feature: ${product.shortDescription}
    
    Output JSON format only:
    1. title: Optimized meta title (max 60 chars) in ${targetLang}.
    2. metaDescription: Compelling meta description (max 160 chars) in ${targetLang}.
    3. productDescription: A persuasive HTML-formatted product description (approx 200 words) in ${targetLang}. Use <h3>, <p>, <ul>, <li>.
    4. keywords: An array of 10 relevant SEO keywords in ${targetLang}.
    5. blogPostIdea: A catchy blog post title in ${targetLang}.
    6. language: Returns "${lang}".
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
            productDescription: { type: Type.STRING },
            keywords: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            blogPostIdea: { type: Type.STRING },
            language: { type: Type.STRING }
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

export const generateBlogPost = async (topic: string, lang: Language): Promise<BlogPost> => {
  const model = "gemini-2.5-flash";
  const targetLang = languageNames[lang];

  const prompt = `
    Act as a professional grower and blog writer. Write a detailed blog post about: "${topic}".
    Target audience: Indoor growers in Europe. Language: ${targetLang}.
    
    The content should be educational but mention that high-quality LED lights (like the ones sold in a grow shop) are essential.
    
    Output JSON format only:
    1. title: Catchy title.
    2. excerpt: Short summary (2 lines).
    3. content: Long HTML content (approx 400 words). Use <h2>, <p>, <ul>, <li>.
    4. tags: Array of 5 tags.
    5. slug: URL friendly slug (e.g. how-to-grow-tomatoes).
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
            excerpt: { type: Type.STRING },
            content: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            slug: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    const data = JSON.parse(text);

    return {
      id: crypto.randomUUID(),
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      author: "Luminaria AI Expert",
      date: new Date().toISOString(),
      imageUrl: "https://picsum.photos/seed/blog" + Math.random() + "/800/400",
      tags: data.tags,
      slug: data.slug
    };

  } catch (error) {
    console.error("Gemini Blog Generation Error:", error);
    throw error;
  }
};