import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export async function generateTriviaQuestion(
  difficulty: 'Fácil' | 'Normal' | 'Difícil' | 'Extrema' | 'Pesadilla' = 'Normal',
  topic: string = "Anime, Manga o Videojuegos populares"
): Promise<TriviaQuestion> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Actúa como el misterioso Oráculo del Inframundo. Genera una pregunta de trivia de dificultad ${difficulty} sobre el tema: "${topic}". CRÍTICO: La pregunta DEBE SER EXCLUSIVAMENTE sobre Anime, Manga o Videojuegos. Formula la pregunta en ESPAÑOL de manera épica, oscura o enigmática como si fuera un juicio de un Espectro.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: {
              type: Type.STRING,
              description: "El texto de la pregunta de trivia en español, formulado de manera épica y oscura.",
            },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactamente 4 posibles respuestas en español.",
            },
            correctAnswerIndex: {
              type: Type.INTEGER,
              description: "El índice (0-3) de la respuesta correcta en el arreglo de opciones.",
            },
            explanation: {
              type: Type.STRING,
              description: "Una breve explicación épica en español de por qué la respuesta es correcta. Relaciónalo con el conocimiento oculto.",
            },
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"],
        },
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) throw new Error("Empty response from Gemini");
    
    const data = JSON.parse(jsonStr) as TriviaQuestion;
    return data;
  } catch (error) {
    console.error("Failed to generate trivia question:", error);
    // Fallback question
    return {
      question: "Mortal, dime... ¿Quién es conocido como el 'Espadachín Negro' que desafió el destino en un mundo de fantasía oscura?",
      options: ["Kirito", "Guts", "Ichigo", "Zoro"],
      correctAnswerIndex: 1,
      explanation: "Guts, el protagonista de Berserk, porta la gran espada Matadragones y es conocido como el Espadachín Negro por su brutalidad y ropajes malditos."
    };
  }
}
