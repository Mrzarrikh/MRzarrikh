
import React from 'react';
import { Recipe } from '../types';
import { ClockIcon, UserGroupIcon } from './icons';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-2xl font-bold text-olive mb-2">{recipe.recipeName}</h3>
        <p className="text-sage mb-4 flex-grow">{recipe.description}</p>
        <div className="flex justify-between text-sm text-olive border-t border-gray-200 pt-4">
            <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5" />
                <span>{recipe.cookTime}</span>
            </div>
            <div className="flex items-center gap-2">
                <UserGroupIcon className="w-5 h-5" />
                <span>{recipe.servings}</span>
            </div>
        </div>
      </div>
      <button
        onClick={() => onSelect(recipe)}
        className="w-full bg-terracotta text-white font-bold py-3 px-6 hover:bg-opacity-90 transition-colors"
      >
        View Recipe
      </button>
    </div>
  );
};

export default RecipeCard;
