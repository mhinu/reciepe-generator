import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Users, Share2, Heart } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
  onShare: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, index, onShare }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Recipe Image */}
      <div className="relative overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-300 ${
              isLiked 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" fill={isLiked ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{recipe.cookingTime}</span>
          </div>
        </div>
      </div>

      {/* Recipe Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors duration-300">
          {recipe.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {recipe.description}
        </p>

        {/* Nutrition Info */}
        <div className="grid grid-cols-4 gap-2 mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-center">
            <div className="text-sm font-semibold text-orange-600 dark:text-orange-400">
              {recipe.nutrition.calories}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Cal</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-green-600 dark:text-green-400">
              {recipe.nutrition.protein}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Protein</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              {recipe.nutrition.carbs}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Carbs</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-purple-600 dark:text-purple-400">
              {recipe.nutrition.fat}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Fat</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {isExpanded ? 'Show Less' : 'Full Recipe'}
          </button>
          <button
            onClick={() => onShare(recipe)}
            className="p-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-orange-500 dark:hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors duration-300"
          >
            <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Ingredients:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300">
                {recipe.ingredients.map((ingredient, idx) => (
                  <li key={idx} className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200">
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Procedure:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {recipe.procedure.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;