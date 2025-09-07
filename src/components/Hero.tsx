import React from 'react';
import { ChefHat, Sparkles, Heart, Users } from 'lucide-react';
import { Send } from 'lucide-react';
import { TELEGRAM_BOT_URL } from '../utils/api';
interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-500 to-pink-600">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-yellow-300/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-green-300/20 rounded-full animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-purple-300/20 rounded-full animate-pulse"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Heading */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ChefHat className="w-12 h-12 text-yellow-300 animate-bounce" />
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Turn your ingredients into 
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent animate-pulse">
              delicious meals instantly!
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            AI-powered recipe generator that creates personalized, mouth-watering recipes 
            based on what you have in your kitchen right now.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <ChefHat className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">AI Chef</h3>
            <p className="text-white/80 text-sm">Smart recipes tailored to your ingredients</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <Heart className="w-8 h-8 text-pink-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Personalized</h3>
            <p className="text-white/80 text-sm">Recipes that match your taste preferences</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <Users className="w-8 h-8 text-blue-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Multi-Language</h3>
            <p className="text-white/80 text-sm">Available in English, Hindi, and Kannada</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="space-y-6">
          <button
            onClick={onGetStarted}
            className="group bg-white text-gray-900 px-12 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-3xl"
          >
            <span className="flex items-center gap-3">
              Generate My Recipes
              <ChefHat className="w-6 h-6 group-hover:animate-bounce" />
            </span>
          </button>
          <a 
          href={TELEGRAM_BOT_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          aria-label="Connect with our Telegram bot"
        >
          <Send className="w-6 h-6" />
        </a>
          
          <p className="text-white/70 text-lg">
            Join thousands of home cooks discovering new flavors every day
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-2">10K+</div>
            <div className="text-white/80 text-sm">Recipes Generated</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-300 mb-2">95%</div>
            <div className="text-white/80 text-sm">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-300 mb-2">24/7</div>
            <div className="text-white/80 text-sm">Available</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;