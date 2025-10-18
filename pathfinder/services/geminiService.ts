import { GoogleGenAI } from "@google/genai";

export async function* runPromptStream(prompt: string): AsyncGenerator<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("Service is not configured. Please contact support.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    for await (const chunk of response) {
      const chunkText = chunk.text;
      if (chunkText) {
        yield chunkText;
      }
    }
  } catch (error) {
    console.error("Service request failed:", error);
    if (error instanceof Error) {
        throw new Error(`The service failed to process the request: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while generating insights.");
  }
}
