import { Ingredient } from '../types';

export const ingredients: Ingredient[] = [
  { id: '1', english: 'Tomato', kannada: 'ಟೊಮೇಟೊ', hindi: 'टमाटर' },
  { id: '2', english: 'Onion', kannada: 'ಈರುಳ್ಳಿ', hindi: 'प्याज' },
  { id: '3', english: 'Potato', kannada: 'ಆಲೂಗಡ್ಡೆ', hindi: 'आलू' },
  { id: '4', english: 'Carrot', kannada: 'ಗಜ್ಜರಿ', hindi: 'गाजर' },
  { id: '5', english: 'Spinach', kannada: 'ಸೊಪ್ಪು', hindi: 'पालक' },
  { id: '6', english: 'Cabbage', kannada: 'ಎಲೆಕೋಸು', hindi: 'पत्ता गोभी' },
  { id: '7', english: 'Cauliflower', kannada: 'ಹೂಕೋಸು', hindi: 'फूल गोभी' },
  { id: '8', english: 'Brinjal', kannada: 'ಬದನೆಕಾಯಿ', hindi: 'बैंगन' },
  { id: '9', english: 'Okra', kannada: 'ಬೆಂಡೆಕಾಯಿ', hindi: 'भिंडी' },
  { id: '10', english: 'Green Beans', kannada: 'ಅವರೆಕಾಳು', hindi: 'हरी फली' },
  { id: '11', english: 'Bell Pepper', kannada: 'ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ', hindi: 'शिमला मिर्च' },
  { id: '12', english: 'Cucumber', kannada: 'ಸೌತೆಕಾಯಿ', hindi: 'खीरा' },
  { id: '13', english: 'Beetroot', kannada: 'ಬೀಟ್‌ರೂಟ್', hindi: 'चुकंदर' },
  { id: '14', english: 'Radish', kannada: 'ಮೂಲಂಗಿ', hindi: 'मूली' },
  { id: '15', english: 'Ginger', kannada: 'ಅದ್ರಕ', hindi: 'अदरक' },
  { id: '16', english: 'Garlic', kannada: 'ಬೆಳ್ಳುಳ್ಳಿ', hindi: 'लहसुन' },
  { id: '17', english: 'Green Chili', kannada: 'ಹಸಿ ಮೆಣಸಿನಕಾಯಿ', hindi: 'हरी मिर्च' },
  { id: '18', english: 'Coriander', kannada: 'ಕೊತ್ತಂಬರಿ', hindi: 'धनिया' },
  { id: '19', english: 'Mint', kannada: 'ಪುದೀನಾ', hindi: 'पुदीना' },
  { id: '20', english: 'Lemon', kannada: 'ನಿಂಬೆ', hindi: 'नींबू' },
  { id: '21', english: 'Pumpkin', kannada: 'ಕುಂಬಳಕಾಯಿ', hindi: 'कद्दू' },
  { id: '22', english: 'Bottle Gourd', kannada: 'ಸೊರೆಕಾಯಿ', hindi: 'लौकी' },
  { id: '23', english: 'Ridge Gourd', kannada: 'ಹೀರೆಕಾಯಿ', hindi: 'तोरी' },
  { id: '24', english: 'Bitter Gourd', kannada: 'ಹಾಗಲಕಾಯಿ', hindi: 'करेला' },
  { id: '25', english: 'Drumstick', kannada: 'ನುಗ್ಗೆಕಾಯಿ', hindi: 'सहजन' }
];

export const getIngredientsByLanguage = (language: 'english' | 'kannada' | 'hindi') => {
  return ingredients.map(ingredient => ({
    id: ingredient.id,
    name: ingredient[language],
    originalName: ingredient.english
  }));
};