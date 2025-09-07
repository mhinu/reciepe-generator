import { FormData, ApiResponse } from '../types';

// These will be configurable webhook and bot URLs
export const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://n8n.sirpify.com/webhook/cookhelp';
export const GET_RECIPES_URL = import.meta.env.VITE_GET_RECIPES_URL || 'https://n8n.sirpify.com/webhook/Recipies Data';
export const TELEGRAM_BOT_URL = import.meta.env.VITE_TELEGRAM_BOT_URL || 'https://t.me/recipe_guide_bot';

export const generateRecipes = async (formData: FormData): Promise<ApiResponse> => {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ingredients: [...formData.selectedIngredients, ...formData.manualIngredients.split(',').filter(Boolean)],
        language: formData.language,
        email: formData.email,
        source: 'web-frontend'
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to generate recipes. Please try again.');
  }
};

export const fetchGeneratedRecipes = async (email?: string): Promise<ApiResponse> => {
  try {
    const url = email ? `${GET_RECIPES_URL}?email=${encodeURIComponent(email)}` : GET_RECIPES_URL;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch Recipes Error:', error);
    throw new Error('Failed to fetch recipes. Please try again.');
  }
};

export const shareToTelegram = (recipeText: string) => {
  const encodedText = encodeURIComponent(recipeText);
  window.open(`${TELEGRAM_BOT_URL}?start=share&text=${encodedText}`, '_blank');
};