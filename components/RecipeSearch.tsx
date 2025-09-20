
import React, { useState } from 'react';
import { findRecipes } from '../services/geminiService';
import { Recipe } from '../types';

interface RecipeSearchProps {
  onSearch: (recipes: Recipe[], error: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
}

const RecipeSearch: React.FC<RecipeSearchProps> = ({ onSearch, setIsLoading }) => {
  const [ingredients, setIngredients] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
        onSearch([], "Please enter some ingredients.");
        return;
    }
    setIsLoading(true);
    onSearch([], null); // Clear previous results/errors
    try {
      const recipes = await findRecipes(ingredients);
      onSearch(recipes, null);
    } catch (error) {
        if (error instanceof Error) {
            onSearch([], error.message);
        } else {
            onSearch([], 'An unknown error occurred.');
        }
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-olive mb-2">What's in Your Kitchen?</h2>
      <p className="text-sage mb-6">List your ingredients below, separated by commas.</p>
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full p-4 border-2 border-sage rounded-lg focus:ring-2 focus:ring-terracotta focus:border-terracotta transition-shadow duration-200"
          rows={4}
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="e.g., chicken breast, broccoli, garlic, olive oil, lemon"
        />
        <button
          type="submit"
          className="mt-6 w-full md:w-auto bg-olive text-white font-bold py-3 px-10 rounded-lg text-lg hover:bg-opacity-90 transition-transform transform hover:scale-105"
        >
          Find Recipes
        </button>
      </form>
    </div>
  );
};

export default RecipeSearch;
