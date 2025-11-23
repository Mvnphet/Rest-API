import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey: apiKey });
}

export const sendMessageToGemini = async (message: string, context?: string): Promise<string> => {
  if (!ai) {
    return "API Key is missing. Please configure your environment.";
  }

  try {
    const model = ai.models;
    const systemInstruction = `
      You are an expert Node.js and MongoDB backend instructor. 
      You are helping a student with a checkpoint about building a REST API using Express and Mongoose.
      The student has specific instructions:
      1. Init npm.
      2. Install mongoose, express, dotenv.
      3. Create server.js, .env, models/User.js.
      4. Implement GET, POST, PUT, DELETE routes.
      
      Always provide clear, concise, and educational answers. Use code snippets where relevant.
      If the user asks about errors, help them debug.
      
      Context provided by the app state: ${context || "No specific context."}
    `;

    const response = await model.generateContent({
        model: 'gemini-2.5-flash',
        contents: message,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please try again.";
  }
};
