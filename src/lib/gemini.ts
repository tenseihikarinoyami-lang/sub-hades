import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

let currentAudioSource: AudioBufferSourceNode | null = null;
let currentAudioContext: AudioContext | null = null;

export function stopSpeech() {
  if (currentAudioSource) {
    try {
      currentAudioSource.stop();
    } catch(e) {}
    currentAudioSource = null;
  }
}

function playPCM(base64Data: string) {
    const binaryString = atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    
    // It's PCM16. Need to convert to Float32.
    const float32Data = new Float32Array(bytes.length / 2);
    const dataView = new DataView(bytes.buffer);
    for (let i = 0; i < float32Data.length; i++) {
        const int16 = dataView.getInt16(i * 2, true);
        float32Data[i] = int16 / 32768.0;
    }

    if (!currentAudioContext) {
      currentAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const audioCtx = currentAudioContext;
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const audioBuffer = audioCtx.createBuffer(1, float32Data.length, 24000);
    audioBuffer.getChannelData(0).set(float32Data);
    
    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    source.start(0);
    currentAudioSource = source;
}

export async function speakWithCharon(text: string) {
  try {
     stopSpeech();
     
     // Fallback to Web Speech API if no Gemini TTS available or just as backup
     if (!process.env.GEMINI_API_KEY) {
         if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const msg = new SpeechSynthesisUtterance(text);
            msg.lang = 'es-ES';
            msg.pitch = 0.5;
            window.speechSynthesis.speak(msg);
         }
         return;
     }

     const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Charon' }, 
              },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
         playPCM(base64Audio);
      }
  } catch (error) {
     console.error("Gemini TTS failed, falling back to browser TTS:", error);
     if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(text);
        msg.lang = 'es-ES';
        msg.pitch = 0.5;
        window.speechSynthesis.speak(msg);
     }
  }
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
