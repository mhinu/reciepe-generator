import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        {/* Main spinner */}
        <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
        
        {/* Inner spinner */}
        <div className="absolute top-2 left-2 w-12 h-12 border-4 border-green-200 border-t-green-500 rounded-full animate-spin animate-reverse"></div>
        
        {/* Center dot */}
        <div className="absolute top-6 left-6 w-4 h-4 bg-gradient-to-r from-orange-500 to-green-500 rounded-full animate-pulse"></div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
          Cooking up your perfect recipes...
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 animate-pulse">
          Our AI chef is analyzing your ingredients
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;