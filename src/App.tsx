import React, { useState, useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import Hero from './components/Hero';
import IngredientInput from './components/IngredientInput';
import RecipeDisplay from './components/RecipeDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { FormData, Recipe, ApiResponse } from './types';
import { generateRecipes, fetchGeneratedRecipes, TELEGRAM_BOT_URL } from './utils/api';
import { Send } from 'lucide-react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [showResults, setShowResults] = useState(false);
  const [isFetchingRecipes, setIsFetchingRecipes] = useState(false);

  const ingredientSectionRef = useRef<HTMLDivElement>(null);

  // Mock recipes for demo purposes - replace with actual API response
  const mockRecipes: Recipe[] = [
    {
      id: '1',
      name: 'Spicy Tomato Curry',
      description: 'A vibrant and flavorful curry made with fresh tomatoes, aromatic spices, and herbs.',
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800',
      ingredients: ['2 large tomatoes, chopped', '1 onion, sliced', '3 cloves garlic, minced', '1 tsp cumin seeds', '1 tsp turmeric', 'Salt to taste'],
      procedure: [
        'Heat oil in a pan and add cumin seeds',
        'Add onions and sauté until golden brown',
        'Add garlic and cook for 1 minute',
        'Add tomatoes and spices, cook until soft',
        'Simmer for 10 minutes and serve hot'
      ],
      nutrition: { calories: 120, protein: '3g', carbs: '15g', fat: '5g' },
      cookingTime: '25 min',
      difficulty: 'Easy'
    },
    {
      id: '2',
      name: 'Garden Fresh Vegetable Stir-Fry',
      description: 'A colorful medley of fresh vegetables stir-fried to perfection with aromatic seasonings.',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      ingredients: ['1 carrot, julienned', '1 bell pepper, sliced', '100g green beans, trimmed', '2 tbsp soy sauce', '1 tsp ginger-garlic paste', '2 tbsp oil'],
      procedure: [
        'Heat oil in a wok or large pan',
        'Add ginger-garlic paste and sauté',
        'Add vegetables in order of cooking time',
        'Stir-fry on high heat for 5-7 minutes',
        'Add soy sauce and toss well',
        'Serve immediately while hot'
      ],
      nutrition: { calories: 95, protein: '4g', carbs: '12g', fat: '4g' },
      cookingTime: '15 min',
      difficulty: 'Easy'
    },
    {
      id: '3',
      name: 'Roasted Potato Wedges',
      description: 'Crispy golden potato wedges seasoned with herbs and spices, perfect as a side dish.',
      image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800',
      ingredients: ['4 large potatoes, cut into wedges', '3 tbsp olive oil', '1 tsp paprika', '1 tsp garlic powder', '1 tsp dried herbs', 'Salt and pepper to taste'],
      procedure: [
        'Preheat oven to 425°F (220°C)',
        'Wash and cut potatoes into wedges',
        'Toss with oil and all seasonings',
        'Arrange on baking sheet in single layer',
        'Roast for 25-30 minutes, flipping once',
        'Serve hot with your favorite dip'
      ],
      nutrition: { calories: 180, protein: '4g', carbs: '35g', fat: '3g' },
      cookingTime: '35 min',
      difficulty: 'Easy'
    }
  ];

  const handleGetStarted = () => {
    ingredientSectionRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleFormSubmit = async (formData: FormData) => {
  setIsLoading(true);
  setError(null);
  setUserEmail(formData.email);

  try {
    // Use the actual API call
    const response = await generateRecipes(formData);
    
    // Check if the response is successful and contains recipes
    if (response && response.recipes) {
      setRecipes(response.recipes);
      setShowResults(true);
    } else {
      setError('No recipes were returned from the API.');
    }

    // Scroll to results
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }, 500);

  } catch (err) {
    setError(err instanceof Error ? err.message : 'An unexpected error occurred');
  } finally {
    setIsLoading(false);
  }
};
  const handleFetchRecipes = async () => {
  setIsFetchingRecipes(true);
  setError(null);

  // Replace with your actual n8n webhook URL
  const n8nWebhookUrl = 'https://n8n.sirpify.com/webhook/Recipies Data';

  try {
    const response = await fetch(`${n8nWebhookUrl}?email=${userEmail}`);
    const data = await response.json();

    if (response.ok && data.recipes) {
      setRecipes(data.recipes);
      setShowResults(true);
      // Scroll to results
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth'
        });
      }, 500);
    } else {
      setError(data.message || 'No recipes found');
    }
  } catch (err) {
    setError('Failed to fetch recipes. Please try again.');
  } finally {
    setIsFetchingRecipes(false);
  }
};

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-6 right-6 z-50 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? (
          <Sun className="w-6 h-6 text-yellow-500" />
        ) : (
          <Moon className="w-6 h-6 text-gray-700" />
        )}
      </button>
       <a 
  href={TELEGRAM_BOT_URL} 
  target="_blank" 
  rel="noopener noreferrer"
  className="fixed top-6 right-20 z-50 px-6 py-3 rounded-full bg-blue-500 text-white font-semibold text-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 shadow-lg flex items-center justify-center gap-2"
  aria-label="Connect with our Telegram bot"
>
  <Send className="w-6 h-6" />
  Telegram Bot
</a>

      {/* Hero Section */}
      <Hero onGetStarted={handleGetStarted} />

      {/* Ingredient Input Section */}
      <div ref={ingredientSectionRef}>
        <IngredientInput 
          onSubmit={handleFormSubmit}
          isLoading={isLoading}
        />
      </div>

      {/* Fetch Generated Recipes Section */}
      <section className="py-12 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Already have recipes generated?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Fetch your previously generated recipes from our database
          </p>
          <button
            onClick={handleFetchRecipes}
            disabled={isFetchingRecipes}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-indigo-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold flex items-center justify-center gap-2 mx-auto"
          >
            {isFetchingRecipes ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Fetching Recipes...
              </div>
            ) : (
              'View My Generated Recipes'
            )}
          </button>
        </div>
      </section>

      {/* Loading State */}
      {isLoading && (
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <LoadingSpinner />
          </div>
        </section>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <section className="py-16 bg-red-50 dark:bg-red-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
                Oops! Something went wrong
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{error}</p>
              <button
                onClick={() => setError(null)}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Recipe Results */}
      {showResults && recipes.length > 0 && !isLoading && !error && (
        <div className="bg-gray-50 dark:bg-gray-900">
          <RecipeDisplay recipes={recipes} userEmail={userEmail} />
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            © 2025 Recipe Generator. Powered by AI, crafted with ❤️
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Turn your ingredients into culinary masterpieces
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;