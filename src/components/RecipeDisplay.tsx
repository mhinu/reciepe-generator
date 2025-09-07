import React from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';
import { shareToTelegram } from '../utils/api';
import { MessageSquare, Mail } from 'lucide-react';

interface RecipeDisplayProps {
  recipes: Recipe[];
  userEmail: string;
}

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipes, userEmail }) => {
  const handleShare = (recipe: Recipe) => {
    const recipeText = `🍽️ ${recipe.name}\n\n📝 ${recipe.description}\n\n⏰ Cooking Time: ${recipe.cookingTime}\n💪 Difficulty: ${recipe.difficulty}\n\n🥕 Ingredients:\n${recipe.ingredients.map(ing => `• ${ing}`).join('\n')}\n\n👨‍🍳 Procedure:\n${recipe.procedure.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}`;
    
    shareToTelegram(recipeText);
  };

  const handleTelegramBot = () => {
    window.open(import.meta.env.VITE_TELEGRAM_BOT_URL || 'https://t.me/recipe_guide_bot', '_blank');
  };

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Your Personalized Recipes
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            Here are delicious recipes crafted just for you based on your ingredients!
          </p>
          
          {/* Email & Telegram Notifications */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-full">
              <Mail className="w-4 h-4" />
              <span>Recipes sent to {userEmail}</span>
            </div>
            <button
              onClick={handleTelegramBot}
              className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-300"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Get recipes on Telegram</span>
            </button>
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe, index) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              index={index}
              onShare={handleShare}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Love these recipes? Share them with friends or get more on Telegram!
          </p>
          <button
            onClick={handleTelegramBot}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Join Recipe Bot on Telegram
          </button>
        </div>
      </div>
    </section>
  );
};

export default RecipeDisplay;