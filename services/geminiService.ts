
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        signalType: {
            type: Type.STRING,
            description: "A general classification of the signal (e.g., 'Digital Communication', 'Analog Broadcast', 'Radar Pulse')."
        },
        modulation: {
            type: Type.OBJECT,
            properties: {
                type: {
                    type: Type.STRING,
                    description: "The most likely modulation scheme (e.g., 'QPSK', '16-QAM', 'FM', 'LoRa')."
                },
                confidence: {
                    type: Type.NUMBER,
                    description: "A confidence score from 0.0 to 1.0 representing the certainty of the modulation type identification."
                },
                description: {
                    type: Type.STRING,
                    description: "A brief explanation of the identified modulation scheme."
                }
            },
            required: ["type", "confidence", "description"]
        },
        bandwidth: {
            type: Type.STRING,
            description: "Estimated signal bandwidth (e.g., '20 MHz', '125 kHz')."
        },
        frequencyRange: {
            type: Type.STRING,
            description: "Estimated frequency range of the signal (e.g., '2.4 - 2.4835 GHz')."
        },
        potentialSources: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "A list of potential sources or technologies that use this type of signal (e.g., 'Wi-Fi 802.11g/n', 'Bluetooth', 'Commercial FM Radio')."
        },
        technicalExplanation: {
            type: Type.STRING,
            description: "A detailed technical explanation of the analysis, including how the conclusion was reached based on the provided description and/or image."
        }
    },
    required: ["signalType", "modulation", "bandwidth", "frequencyRange", "potentialSources", "technicalExplanation"]
};

export const analyzeSignal = async (
    signalDescription: string,
    image: { data: string; mimeType: string } | null
): Promise<AnalysisResult> => {
    
    // FIX: Text parts in a multipart request must be an object with a `text` property.
    const parts: ({ text: string } | { inlineData: { data: string; mimeType: string; } })[] = [
        { text: `Analyze the following radio frequency signal. If an image is provided, it is a spectrogram or diagram of the signal.\n\nDescription:\n${signalDescription}` }
    ];

    if (image) {
        parts.push({
            inlineData: {
                data: image.data,
                mimeType: image.mimeType,
            }
        });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts },
            config: {
                systemInstruction: "You are MaRF AI, an expert system specializing in radio frequency signal analysis and modulation identification. Your task is to analyze signal descriptions and optional spectrograms provided by the user. Provide your analysis in a structured JSON format according to the provided schema. Be concise, accurate, and technical in your explanations.",
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.2,
            }
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        // Basic validation
        if (typeof result.modulation?.confidence !== 'number') {
           result.modulation.confidence = 0;
        }

        return result as AnalysisResult;

    } catch (error) {
        console.error("Error analyzing signal with Gemini:", error);
        throw new Error("Failed to get a valid analysis from the AI. The model may be unable to process the request.");
    }
};
