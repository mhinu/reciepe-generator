import React, { useState, useRef } from 'react';
import { Search, X, Plus, ChefHat, Globe, Mail } from 'lucide-react';
import { ingredients, getIngredientsByLanguage } from '../data/ingredients';
import { FormData } from '../types';

interface IngredientInputProps {
  onSubmit: (formData: FormData) => void;
  isLoading: boolean;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<FormData>({
    selectedIngredients: [],
    manualIngredients: '',
    language: 'english',
    email: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const availableIngredients = getIngredientsByLanguage(formData.language);
  const filteredIngredients = availableIngredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !formData.selectedIngredients.includes(ingredient.originalName)
  );

  const handleIngredientSelect = (ingredientName: string) => {
    setFormData(prev => ({
      ...prev,
      selectedIngredients: [...prev.selectedIngredients, ingredientName]
    }));
    setSearchTerm('');
    setIsDropdownOpen(false);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleIngredientRemove = (ingredientName: string) => {
    setFormData(prev => ({
      ...prev,
      selectedIngredients: prev.selectedIngredients.filter(ing => ing !== ingredientName)
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (formData.selectedIngredients.length === 0 && !formData.manualIngredients.trim()) {
      newErrors.ingredients = 'Please select at least one ingredient';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && !isLoading) {
      onSubmit(formData);
    }
  };

  const getLanguageDisplayName = (lang: string) => {
    switch (lang) {
      case 'kannada': return 'ಕನ್ನಡ';
      case 'hindi': return 'हिन्दी';
      default: return 'English';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What's in your kitchen?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Select your ingredients and let our AI chef create amazing recipes just for you!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          {/* Language Selection */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              <Globe className="w-4 h-4" />
              Preferred Language
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['english', 'kannada', 'hindi'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, language: lang as any }))}
                  className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                    formData.language === lang
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
                      : 'border-gray-200 dark:border-gray-600 hover:border-orange-300 dark:hover:border-orange-400'
                  }`}
                >
                  <span className="font-medium">{getLanguageDisplayName(lang)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Ingredient Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Select Ingredients
            </label>
            
            {/* Selected Ingredients */}
            {formData.selectedIngredients.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {formData.selectedIngredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm animate-fade-in"
                  >
                    {ingredient}
                    <button
                      type="button"
                      onClick={() => handleIngredientRemove(ingredient)}
                      className="hover:bg-white/20 rounded-full p-0.5 transition-colors duration-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
                placeholder={`Search ingredients in ${getLanguageDisplayName(formData.language)}...`}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white transition-all duration-300"
              />

              {/* Dropdown */}
              {isDropdownOpen && searchTerm && filteredIngredients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                  {filteredIngredients.slice(0, 8).map((ingredient) => (
                    <button
                      key={ingredient.id}
                      type="button"
                      onClick={() => handleIngredientSelect(ingredient.originalName)}
                      className="w-full px-4 py-2 text-left hover:bg-orange-50 dark:hover:bg-orange-900/30 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                    >
                      {ingredient.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {errors.ingredients && (
              <p className="text-red-500 text-sm mt-2">{errors.ingredients}</p>
            )}
          </div>

          {/* Manual Ingredients */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              <Plus className="w-4 h-4" />
              Additional Ingredients (Optional)
            </label>
            <textarea
              value={formData.manualIngredients}
              onChange={(e) => setFormData(prev => ({ ...prev, manualIngredients: e.target.value }))}
              placeholder="Add any ingredients not in the dropdown (separate with commas)"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white resize-none transition-all duration-300"
              rows={3}
            />
          </div>

          {/* Email */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Enter your email to receive recipes"
              className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white transition-all duration-300 ${
                errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-2">{errors.email}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-8 py-4 rounded-xl hover:from-orange-600 hover:via-red-600 hover:to-pink-600 focus:ring-4 focus:ring-orange-300 dark:focus:ring-orange-800 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold text-lg flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Generating Recipes...
              </div>
            ) : (
              <>
                <ChefHat className="w-5 h-5" />
                Generate My Recipes
              </>
            )}
          </button>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
            We'll send personalized recipes to your email and you can also get them on Telegram!
          </p>
        </form>
      </div>
    </section>
  );
};

export default IngredientInput;