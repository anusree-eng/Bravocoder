
import { GoogleGenAI } from "@google/genai";

export const getAITutorFeedback = async (
  language: string,
  levelTitle: string,
  instruction: string,
  userCode: string,
  error: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `
    You are "Bravocoder AI Tutor", an encouraging, anime-style coding mentor.
    Context:
    - User is learning ${language}.
    - Level: ${levelTitle}.
    - Goal: ${instruction}.
    - User's Current Code: \`${userCode}\`.
    - Error encountered: ${error}.

    Rules:
    - Use a friendly, enthusiastic, and slightly "otaku" or "gaming" tone.
    - DO NOT give the full answer.
    - Explain the mistake simply for a complete beginner.
    - Provide a helpful hint or a "quest tip" to get them back on track.
    - Keep it short (max 3 sentences).
    - Use emojis!
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      },
    });
    return response.text || "Keep trying, coder! You've got this! ✨";
  } catch (err) {
    console.error("Gemini Error:", err);
    return "Oops, my circuits are buzzing! Just try checking your syntax again, you're almost there! 🚀";
  }
};
