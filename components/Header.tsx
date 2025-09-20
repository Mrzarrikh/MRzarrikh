
import React from 'react';
import { ChefHatIcon } from './icons';

interface HeaderProps {
    onNewSearch: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNewSearch }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={onNewSearch}
          title="Start a new search"
        >
          <ChefHatIcon className="h-10 w-10 text-olive" />
          <h1 className="text-2xl md:text-3xl font-bold text-olive tracking-tight">
            Culinary AI
          </h1>
        </div>
        <button 
            onClick={onNewSearch}
            className="hidden md:inline-block bg-terracotta text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
        >
            New Search
        </button>
      </div>
    </header>
  );
};

export default Header;
