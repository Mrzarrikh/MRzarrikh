
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: "The name of the recipe.",
      },
      description: {
        type: Type.STRING,
        description: "A short, enticing description of the dish.",
      },
      prepTime: {
        type: Type.STRING,
        description: "Estimated preparation time (e.g., '15 minutes').",
      },
      cookTime: {
        type: Type.STRING,
        description: "Estimated cooking time (e.g., '30 minutes').",
      },
      servings: {
        type: Type.STRING,
        description: "Number of servings the recipe makes (e.g., '4 servings').",
      },
      ingredients: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "A list of all ingredients required for the recipe.",
      },
      instructions: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "Step-by-step cooking instructions.",
      },
    },
    required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
  },
};

export const findRecipes = async (ingredients: string): Promise<Recipe[]> => {
  try {
    const prompt = `Based on the following ingredients: ${ingredients}, generate 3 diverse and delicious recipes. Provide a short description, prep time, cook time, servings, a list of ingredients, and step-by-step instructions for each.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("Received an empty response from the AI.");
    }
    const recipes = JSON.parse(jsonText);
    return recipes as Recipe[];

  } catch (error) {
    console.error("Error finding recipes:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate recipes. The AI may be temporarily unavailable or the request was malformed. Details: ${error.message}`);
    }
    throw new Error("An unknown error occurred while finding recipes.");
  }
};


export const generateDishImage = async (recipeName: string): Promise<string> => {
    try {
        const prompt = `A professional, vibrant, high-resolution food photograph of "${recipeName}". The dish is beautifully plated on a rustic wooden table, with soft, natural lighting. The background is slightly blurred to emphasize the food.`;

        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            throw new Error("No image was generated.");
        }

    } catch (error) {
        console.error("Error generating dish image:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate image. Details: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the dish image.");
    }
}
