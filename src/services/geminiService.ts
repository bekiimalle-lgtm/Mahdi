import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateSponsorshipEmail = async (niche: string, brand: string, metrics: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Draft a professional and persuasive sponsorship outreach email for a YouTuber.
    Niche: ${niche}
    Target Brand: ${brand}
    Key Metrics/Stats: ${metrics}
    
    The email should be concise, highlight the value proposition, and suggest a specific collaboration idea.`,
  });
  return response.text;
};

export const brainstormMerchIdeas = async (niche: string, audience: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Brainstorm 5 unique and profitable merchandise ideas for a YouTuber.
    Niche: ${niche}
    Audience Demographics: ${audience}
    
    For each idea, provide a name, description, and why it would appeal to this specific audience.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            reason: { type: Type.STRING },
          },
          required: ["name", "description", "reason"],
        },
      },
    },
  });
  return JSON.parse(response.text || "[]");
};

export const getMonetizationStrategy = async (niche: string, currentStatus: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide a comprehensive monetization strategy for a YouTuber.
    Niche: ${niche}
    Current Status: ${currentStatus}
    
    Include advice on AdSense optimization, affiliate marketing, digital products, and community funding (like Patreon/Memberships).`,
  });
  return response.text;
};
