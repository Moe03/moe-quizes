
import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getResultMessage = () => {
    if (percentage === 100) return "Excellent! You answered all questions correctly!";
    if (percentage >= 75) return "Great job! You have excellent knowledge.";
    if (percentage >= 50) return "Good result! You can improve next time.";
    return "It's okay, try again to improve your knowledge!";
  };

  return (
    <div className="text-center flex flex-col items-center animate-fade-in">
      <h2 className="text-3xl font-bold text-cyan-400 mb-4">Quiz Completed!</h2>
      <p className="text-xl text-gray-300 mb-6">
        Your score is <span className="font-bold text-white">{score}</span> out of <span className="font-bold text-white">{totalQuestions}</span>
      </p>
      <div className="w-full bg-gray-700 rounded-full h-8 mb-4">
        <div 
          className="bg-green-500 h-8 rounded-full text-center text-white font-bold flex items-center justify-center transition-all duration-1000" 
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>
      </div>
      <p className="text-lg text-yellow-400 font-semibold mb-8">{getResultMessage()}</p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105"
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default ResultsScreen;
