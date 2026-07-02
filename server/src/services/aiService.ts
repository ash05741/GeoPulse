import { GoogleGenerativeAI, SchemaType, Schema } from '@google/generative-ai';

// Initialize the client correctly using GoogleGenerativeAI
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

// Explicitly type the schema declaration as 'Schema' to solve the type mismatch
const weatherExtractionSchema: Schema = {
    type: SchemaType.OBJECT,
    properties: {
        location: {
            type: SchemaType.STRING,
            description: "The geographical name of the city, region, or station."
        },
        date: {
            type: SchemaType.STRING,
            description: "The date of the weather record in YYYY-MM-DD format."
        },
        temperature: {
            type: SchemaType.NUMBER,
            description: "The temperature recorded in degrees Celsius."
        },
        rainfall: {
            type: SchemaType.NUMBER,
            description: "The amount of rainfall or precipitation recorded in millimeters."
        },
        notes: {
            type: SchemaType.STRING,
            description: "Any extra observations, anomalies, or contextual notes mentioned in the text."
        }
    },
    required: ["location", "date", "temperature", "rainfall"]
};

/**
 * Service to process raw, messy strings and extract structured weather metrics
 */
export const parseRawWeatherData = async (rawText: string): Promise<any> => {
    try {
        const model = ai.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                responseMimeType: 'application/json',
                responseSchema: weatherExtractionSchema,
                temperature: 0.1
            }
        });

        const result = await model.generateContent(`Extract the weather data metrics from the following unstructured field report: "${rawText}"`);
        const responseText = result.response.text();

        if (!responseText) {
            throw new Error("No response text received from the AI model.");
        }

        return JSON.parse(responseText);
    } catch (error) {
        console.error("AI Parsing Error:", error);
        throw new Error("Failed to process unstructured text data via AI layer.");
    }
};