
import React, { useState, useEffect } from 'react';
import type { Question } from '../types';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

type AnswerStatus = 'unanswered' | 'correct' | 'incorrect';

const QuizCard: React.FC<QuizCardProps> = ({ question, questionNumber, totalQuestions, onAnswer, onNext }) => {
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [status, setStatus] = useState<AnswerStatus>('unanswered');
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isFirstAttempt, setIsFirstAttempt] = useState<boolean>(true);

  useEffect(() => {
    // Reset state for new question
    setSelectedAnswerIndex(null);
    setStatus('unanswered');
    setShowExplanation(false);
    setIsFirstAttempt(true);
  }, [question]);

  const handleSelectAnswer = (index: number) => {
    if (status !== 'unanswered') return;

    setSelectedAnswerIndex(index);
    const isCorrect = index === question.correctAnswerIndex;
    
    if (isCorrect) {
      setStatus('correct');
      if (isFirstAttempt) {
        onAnswer(true);
      }
    } else {
      setStatus('incorrect');
    }
    setIsFirstAttempt(false);
  };

  const handleTryAgain = () => {
    setSelectedAnswerIndex(null);
    setStatus('unanswered');
    // isFirstAttempt remains false
  };
  
  const getButtonClass = (index: number) => {
    if (status === 'unanswered') {
      return 'bg-gray-700 hover:bg-cyan-500';
    }
    // For the selected answer
    if (index === selectedAnswerIndex) {
      return status === 'correct' ? 'bg-green-600' : 'bg-red-600';
    }
    // Show correct answer only if it's correct or if explanation is requested
    if (showExplanation && index === question.correctAnswerIndex) {
      return 'bg-green-600';
    }
    // For other buttons after an answer has been made
    return 'bg-gray-700';
  };

  return (
    <div className="flex flex-col animate-fade-in">
      <div className="mb-6">
        <p className="text-cyan-400 font-semibold mb-2">
          Question {questionNumber} of {totalQuestions}
        </p>
        <h2 className="text-2xl md:text-3xl font-bold leading-tight" style={{ minHeight: '8rem' }}>{question.questionText}</h2>
      </div>

      <div className="space-y-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectAnswer(index)}
            disabled={status !== 'unanswered'}
            className={`w-full text-left p-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 ${getButtonClass(index)} ${status !== 'unanswered' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {option}
          </button>
        ))}
      </div>
      
      {(status !== 'unanswered' || showExplanation) && (
        <div className="mt-6 p-4 rounded-lg animate-fade-in-up"
             style={{
                 backgroundColor: status === 'correct' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                 borderColor: (status === 'correct' || showExplanation) ? 'rgba(16, 185, 129, 1)' : 'rgba(239, 68, 68, 1)',
                 borderWidth: '1px'
             }}
        >
          <h3 className={`text-xl font-bold ${status === 'correct' || showExplanation ? 'text-green-400' : 'text-red-400'}`}>
            {status === 'correct' ? 'Correct Answer!' : 'Wrong Answer!'}
          </h3>
          {(status === 'correct' || showExplanation) && (
              <p className="mt-2 text-gray-300">{question.explanation}</p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end min-h-[52px]">
        {status === 'incorrect' && !showExplanation && (
          <>
            <button
              onClick={handleTryAgain}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-500 rounded-lg font-bold transition-colors duration-300"
            >
              Try Again
            </button>
            <button
              onClick={() => setShowExplanation(true)}
              className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 rounded-lg font-bold transition-colors duration-300"
            >
              Show Answer
            </button>
          </>
        )}
        
        {(status === 'correct' || showExplanation) && (
          <button
            onClick={onNext}
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold transition-colors duration-300 flex-grow sm:flex-grow-0"
          >
            {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
