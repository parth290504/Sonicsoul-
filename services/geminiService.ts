
import { GoogleGenAI, Type } from "@google/genai";
import { PersonalityReport, Song } from "../types";

const getApiKey = () => {
  try {
    return (window as any).process?.env?.API_KEY || "";
  } catch {
    return "";
  }
};

export const getGeminiClient = () => {
  const apiKey = getApiKey();
  return new GoogleGenAI({ apiKey });
};

export async function analyzePersonality(input: string | Song[]): Promise<PersonalityReport> {
  const ai = getGeminiClient();
  const inputDescription = typeof input === 'string' 
    ? `The user provided this playlist link: ${input}.` 
    : `The user provided these songs: ${input.map(s => `${s.title} by ${s.artist}`).join(', ')}.`;

  const prompt = `
    Act as a senior music psychologist. Analyze the musical taste below and provide a deep personality report.
    ${inputDescription}

    Provide a JSON response:
    1. corePersonality: Deep analysis of their essence (max 2-3 sentences).
    2. ideology: Their worldview/perspective.
    3. likesDislikes: Object with 'likes' (array of exactly 12-15 very short keywords/phrases) and 'dislikes' (array of exactly 12-15 very short keywords/phrases). Keep them brief.
    4. traits: Array of 6 traits.
    5. insecurities: Psychological insecurities identified.
    6. activitiesAndSituations: 4 activities/situations they would enjoy.
    7. locationsToExplore: 4 types of locations they'd love to visit.
    8. avoidedSituations: 3-4 situations they would find unappealing.
    9. recommendations: 5 personalized song recommendations with ONLY 'title' and 'artist'. Do not include any descriptions or reasons.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 32768 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          corePersonality: { type: Type.STRING },
          ideology: { type: Type.STRING },
          likesDislikes: {
            type: Type.OBJECT,
            properties: {
              likes: { type: Type.ARRAY, items: { type: Type.STRING } },
              dislikes: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["likes", "dislikes"]
          },
          traits: { type: Type.ARRAY, items: { type: Type.STRING } },
          insecurities: { type: Type.STRING },
          activitiesAndSituations: { type: Type.ARRAY, items: { type: Type.STRING } },
          locationsToExplore: { type: Type.ARRAY, items: { type: Type.STRING } },
          avoidedSituations: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                artist: { type: Type.STRING }
              },
              required: ["title", "artist"]
            }
          }
        },
        required: ["corePersonality", "ideology", "likesDislikes", "traits", "insecurities", "activitiesAndSituations", "locationsToExplore", "avoidedSituations", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateVibeImage(summary: string): Promise<string> {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: `A minimalistic, modern abstract art representation of this personality: ${summary}` }] }
  });
  const part = response.candidates[0].content.parts.find(p => p.inlineData);
  return part ? `data:image/png;base64,${part.inlineData.data}` : "";
}

export async function editVibeImage(baseImage: string, editPrompt: string): Promise<string> {
  const ai = getGeminiClient();
  const base64Data = baseImage.includes(',') ? baseImage.split(',')[1] : baseImage;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType: 'image/png' } },
        { text: editPrompt }
      ]
    }
  });
  const part = response.candidates[0].content.parts.find(p => p.inlineData);
  return part ? `data:image/png;base64,${part.inlineData.data}` : baseImage;
}
