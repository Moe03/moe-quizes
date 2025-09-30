import React from 'react';

interface MainSelectionScreenProps {
  onSelectCategory: (category: 'formatives' | 'mid' | 'important') => void;
}

const MainSelectionScreen: React.FC<MainSelectionScreenProps> = ({ onSelectCategory }) => {
  return (
    <div className="flex flex-col items-center justify-center animate-fade-in space-y-6">
      <button
        onClick={() => onSelectCategory('formatives')}
        className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-cyan-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
      >
        Formatives
      </button>
      <button
        onClick={() => onSelectCategory('mid')}
        className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-green-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
      >
        Mid
      </button>
      <button
        onClick={() => onSelectCategory('important')}
        className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
      >
        Important Files
      </button>
    </div>
  );
};

export default MainSelectionScreen;
