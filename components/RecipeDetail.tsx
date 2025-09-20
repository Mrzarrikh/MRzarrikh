
import React, { useState } from 'react';
import { Recipe } from '../types';
import { generateDishImage } from '../services/geminiService';
import { ArrowLeftIcon, CameraIcon, ClockIcon, UserGroupIcon, SparklesIcon } from './icons';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
}

const ImageGenerator: React.FC<{ recipeName: string }> = ({ recipeName }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateImage = async () => {
        setIsGenerating(true);
        setError(null);
        try {
            const base64Image = await generateDishImage(recipeName);
            setImageUrl(`data:image/jpeg;base64,${base64Image}`);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred while generating the image.');
            }
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="mt-8 p-6 bg-cream rounded-2xl border-2 border-dashed border-sage">
            <div className="text-center">
                <h3 className="text-2xl font-bold text-olive mb-2 flex items-center justify-center gap-2"><SparklesIcon className="w-6 h-6" />Visualize Your Dish</h3>
                <p className="text-sage mb-4">Let AI create an image of your finished meal!</p>
            </div>
            {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-64 bg-gray-100 rounded-lg">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-terracotta"></div>
                    <p className="mt-4 text-olive">Generating image, please wait...</p>
                </div>
            ) : error ? (
                <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg">
                    <p>{error}</p>
                    <button onClick={handleGenerateImage} className="mt-2 bg-terracotta text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">Try Again</button>
                </div>
            ) : imageUrl ? (
                 <img src={imageUrl} alt={recipeName} className="w-full h-auto object-cover rounded-lg shadow-lg" />
            ) : (
                <div className="flex flex-col items-center justify-center h-64 bg-gray-100 rounded-lg">
                     <CameraIcon className="w-16 h-16 text-sage mb-4"/>
                    <button onClick={handleGenerateImage} className="bg-terracotta text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105">
                        Generate Image
                    </button>
                </div>
            )}
        </div>
    );
};

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack }) => {
  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-terracotta font-bold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Recipes
      </button>

      <h2 className="text-4xl md:text-5xl font-bold text-olive mb-3">{recipe.recipeName}</h2>
      <p className="text-lg text-sage mb-6">{recipe.description}</p>
      
      <div className="flex flex-wrap gap-x-8 gap-y-4 text-olive border-y border-gray-200 py-4 mb-8">
        <div className="flex items-center gap-2"><ClockIcon className="w-6 h-6 text-terracotta"/><strong>Prep:</strong> {recipe.prepTime}</div>
        <div className="flex items-center gap-2"><ClockIcon className="w-6 h-6 text-terracotta"/><strong>Cook:</strong> {recipe.cookTime}</div>
        <div className="flex items-center gap-2"><UserGroupIcon className="w-6 h-6 text-terracotta"/><strong>Servings:</strong> {recipe.servings}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h3 className="text-2xl font-bold text-olive mb-4">Ingredients</h3>
          <ul className="space-y-2 list-disc list-inside text-olive">
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold text-olive mb-4">Instructions</h3>
          <ol className="space-y-4">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 bg-terracotta text-white rounded-full h-8 w-8 flex items-center justify-center font-bold">{index + 1}</span>
                <p className="pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
       <ImageGenerator recipeName={recipe.recipeName} />
    </div>
  );
};

export default RecipeDetail;
