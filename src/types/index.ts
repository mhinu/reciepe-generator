export interface Ingredient {
  id: string;
  english: string;
  kannada: string;
  hindi: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  procedure: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  cookingTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface FormData {
  selectedIngredients: string[];
  manualIngredients: string;
  language: 'english' | 'kannada' | 'hindi';
  email: string;
}

export interface ApiResponse {
  success: boolean;
  recipes: Recipe[];
  message?: string;
}