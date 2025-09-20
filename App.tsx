
import React, { useState } from 'react';
import { Recipe } from './types';
import Header from './components/Header';
import RecipeSearch from './components/RecipeSearch';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import { ChefHatIcon } from './components/icons';

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (foundRecipes: Recipe[], searchError: string | null) => {
    setRecipes(foundRecipes);
    setError(searchError);
    setIsLoading(false);
    setSelectedRecipe(null);
    setSearched(true);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };
  
  const handleNewSearch = () => {
    setSelectedRecipe(null);
    setRecipes([]);
    setSearched(false);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-cream font-sans text-olive">
      <Header onNewSearch={handleNewSearch} />
      <main className="container mx-auto p-4 md:p-8">
        {selectedRecipe ? (
          <RecipeDetail recipe={selectedRecipe} onBack={handleBack} />
        ) : (
          <>
            <RecipeSearch onSearch={handleSearch} setIsLoading={setIsLoading} />
            {isLoading ? (
              <div className="flex justify-center items-center mt-12">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-terracotta"></div>
              </div>
            ) : error ? (
              <div className="mt-12 text-center text-red-600 bg-red-100 p-4 rounded-lg">
                <p className="font-bold">Oops! Something went wrong.</p>
                <p>{error}</p>
              </div>
            ) : searched && recipes.length === 0 ? (
                <div className="text-center mt-12 text-sage">
                    <p className="text-lg">No recipes found. Try different ingredients!</p>
                </div>
            ) : recipes.length > 0 ? (
              <div className="mt-12">
                <h2 className="text-3xl font-bold text-center text-olive mb-8">Generated Recipes</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recipes.map((recipe, index) => (
                    <RecipeCard key={index} recipe={recipe} onSelect={handleSelectRecipe} />
                  ))}
                </div>
              </div>
            ) : (
                <div className="text-center mt-20 text-sage flex flex-col items-center">
                    <ChefHatIcon className="w-24 h-24 mb-4" />
                    <h2 className="text-4xl font-bold mb-2 text-olive">Welcome to Culinary AI</h2>
                    <p className="text-lg max-w-2xl">Enter the ingredients you have on hand, and our AI will craft delicious recipe ideas just for you. Let's get cooking!</p>
                </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
