import { GoogleGenAI } from "@google/genai";

// Fix: Aligned with Gemini API guidelines by removing API key checks and initializing the client directly with process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMood = async (mood: string, stress: number, journal: string): Promise<string> => {
  const prompt = `
    Act as a compassionate and supportive mental health assistant. A user has logged their emotional state.
    Provide personalized, gentle, and constructive feedback. Offer 1-2 simple, actionable coping suggestions.
    Keep the tone positive and encouraging. The entire response should be 2-3 short paragraphs.

    User's Log:
    - Mood: ${mood}
    - Stress Level: ${stress}/10
    - Journal Entry: "${journal || 'No journal entry.'}"

    Your feedback:
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing mood:", error);
    return "There was an error analyzing your mood. Please try again later.";
  }
};
