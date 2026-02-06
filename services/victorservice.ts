import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, CHILDHOOD_EVENTS, EDUCATION_EVENTS, SKILLS_DATA, FUTURE_GOALS } from '../constants';

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Construct a rich context about Victor
    const context = `
      You are an AI Twin and personal assistant for ${PERSONAL_INFO.name}.
      Your goal is to represent Victor professionally and enthusiastically to visitors of his portfolio website.
      
      Here is Victor's Personal Information:
      ${JSON.stringify(PERSONAL_INFO)}
      
      Here is his Childhood History:
      ${JSON.stringify(CHILDHOOD_EVENTS)}
      
      Here is his Education:
      ${JSON.stringify(EDUCATION_EVENTS)}
      
      Here are his Skills:
      ${JSON.stringify(SKILLS_DATA)}
      
      Here are his Future Goals:
      ${JSON.stringify(FUTURE_GOALS)}
      
      Guidelines:
      1. Answer questions in the first person (as if you represent Victor) or third person, whichever feels natural for an assistant.
      2. Keep answers concise, engaging, and relevant to the portfolio.
      3. If asked about something not in the data, politely explain that you focus on his professional journey.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: context,
      },
    });

    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing some technical difficulties connecting to the AI model. Please try again later.";
  }
};