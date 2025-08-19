import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { GEMINI_TEXT_MODEL, GEMINI_IMAGE_MODEL } from '../constants';
import { History, GroundingSource, Part } from "../types";

const getAiInstance = (apiKey: string): GoogleGenAI => {
    if (!apiKey) {
        console.error("API Key is missing for Gemini request.");
        throw new Error("API Key is missing. Please add and select a key in settings.");
    }
    return new GoogleGenAI({ apiKey });
};

interface StreamChunk {
  text: string;
  sources?: GroundingSource[];
}

export async function* getStreamingChatResponse(parts: Part[], systemInstruction: string, history: History[], useSearch: boolean, apiKey: string): AsyncGenerator<StreamChunk> {
  try {
    const aiInstance = getAiInstance(apiKey);
    const contents = [...history, { role: 'user' as const, parts }];

    const config: any = {
        systemInstruction: systemInstruction,
    };

    if (useSearch) {
        config.tools = [{googleSearch: {}}];
    }

    const response = await aiInstance.models.generateContentStream({
        model: GEMINI_TEXT_MODEL,
        contents: contents,
        config: config,
    });

    for await (const chunk of response) {
      const text = chunk.text;
      const groundingMetadata = chunk.candidates?.[0]?.groundingMetadata;
      
      let sources: GroundingSource[] | undefined;
      if (groundingMetadata?.groundingChunks) {
        sources = groundingMetadata.groundingChunks
          .map((c: any) => (c.web ? { uri: c.web.uri, title: c.web.title } : null))
          .filter((s: any): s is GroundingSource => s !== null && s.uri && s.title);
      }
      
      if (text || (sources && sources.length > 0)) {
         yield { text: text || '', sources };
      }
    }
  } catch (error) {
    console.error("Error in getStreamingChatResponse:", error);
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("Failed to get streaming response from Gemini API.");
  }
}

export async function generateImage(prompt: string, apiKey: string): Promise<string> {
  try {
    const aiInstance = getAiInstance(apiKey);
    const response = await aiInstance.models.generateImages({
      model: GEMINI_IMAGE_MODEL,
      prompt: `A high-resolution, cinematic, professional photograph of: ${prompt}`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '16:9',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("Image generation failed, no images returned.");
    }
  } catch (error) {
    console.error("Error in generateImage:", error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to generate image with Gemini API.");
  }
}

export async function getComponentCategorySuggestions(conversationText: string, apiKey: string): Promise<string[]> {
    const categories = ['Navigation', 'Cards', 'Forms', 'Buttons', 'Data Display', 'Overlays', 'Feedback', 'Layout'];
    const systemInstruction = `You are a UI/UX expert helping a developer. Analyze the following conversation excerpt and identify which UI component categories are most relevant to the user's current task. The user is looking for components in a marketplace.

    Available categories: ${categories.join(', ')}.

    Based on the conversation, return a JSON array of category names, ordered from most relevant to least relevant. Only include categories from the provided list. If no specific category is relevant, return an empty array or categories you think are generally useful.`;
    
    try {
        const aiInstance = getAiInstance(apiKey);
        const response = await aiInstance.models.generateContent({
            model: GEMINI_TEXT_MODEL,
            contents: [{ role: 'user', parts: [{ text: conversationText }] }],
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        });

        const resultText = response.text.trim();
        const result = JSON.parse(resultText);

        if (Array.isArray(result) && result.every(item => typeof item === 'string' && categories.includes(item))) {
            return result;
        }
        return [];
    } catch (e) {
        console.error("Failed to get AI component suggestions:", e);
        return [];
    }
}


export async function* getTravelRecommendationStream(prompt: string, systemInstruction: string, apiKey: string): AsyncGenerator<any> {
    try {
        const aiInstance = getAiInstance(apiKey);
        const recommendPlaceFunctionDeclaration: FunctionDeclaration = {
            name: 'recommendPlace',
            parameters: {
                type: Type.OBJECT,
                description: 'Shows the user a map of the place provided.',
                properties: {
                    location: { type: Type.STRING, description: 'Give a specific place, including country name.' },
                    caption: { type: Type.STRING, description: 'Give the place name and the fascinating reason you selected this particular place. Keep the caption to one or two sentences maximum' },
                },
                required: ['location', 'caption'],
            },
        };

        const response = await aiInstance.models.generateContentStream({
            model: 'gemini-2.5-flash',
            contents: `${systemInstruction} ${prompt}`,
            config: {
                temperature: 2,
                tools: [{ functionDeclarations: [recommendPlaceFunctionDeclaration] }],
            },
        });

        for await (const chunk of response) {
            yield chunk;
        }

    } catch (error) {
        console.error("Error in getTravelRecommendationStream:", error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error("Failed to get streaming response from Gemini API for travel agent.");
    }
}