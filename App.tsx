import React, { useState, useCallback } from 'react';
import { assessment1Questions } from './constants/assessment1';
import { assessment2Questions } from './constants/assessment2';
import { assessment4Questions } from './constants/assessment4';
import { assessment5Questions } from './constants/assessment5';
import { formative37_1_Questions } from './constants/formative37_1';
import { formative37_3_Questions } from './constants/formative37_3';
import { mid37_1_Questions } from './constants/mid37_1';
import { mid37_2_Questions } from './constants/mid37_2';
import { pemRickets38Questions } from './constants/pemRickets38';
import { asthma38Questions } from './constants/asthma38';
import { midGI38Questions } from './constants/midGI38';
import { growthAndDevelopmentQuestions } from './constants/growthAndDevelopment';
import { neonatologyQuestions } from './constants/neonatology';
import { drHazem_jaundiceQuestions } from './constants/drHazem_jaundice';
import { drHazem_sepsisQuestions } from './constants/drHazem_sepsis';
import { drHazem_apgarQuestions } from './constants/drHazem_apgar';
import { drHazem_pemQuestions } from './constants/drHazem_pem';
import { drHazem_ricketsQuestions } from './constants/drHazem_rickets';
import { drHazem_nutritionQuestions } from './constants/drHazem_nutrition';
import { drShehab_jaundiceQuestions } from './constants/drShehab_jaundice';
import { drShehab_sepsisQuestions } from './constants/drShehab_sepsis';
import { drShehab_apgarQuestions } from './constants/drShehab_apgar';
import { gi37Questions, gi38Questions } from './constants/giQuestions';
import { oralCavityQuestions } from './constants/oralCavity';
import { infantFeedingQuestions } from './constants/infantFeeding';
import QuizCard from './components/QuizCard';
import ResultsScreen from './components/ResultsScreen';
import QuizSelectionScreen from './components/QuizSelectionScreen';
import SplashScreen from './components/SplashScreen';
import MainSelectionScreen from './components/MainSelectionScreen';
import type { Question } from './types';

// Utility to shuffle an array
const shuffleArray = (array: any[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

type View = 'splash' | 'main' | 'formatives' | 'mid' | 'important' | 'quiz';
type Category = 'formatives' | 'mid' | 'important';

const App: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [quizTopic, setQuizTopic] = useState<string | null>(null);
  const [view, setView] = useState<View>('splash');
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const generateQuiz = useCallback((topic: string) => {
    let quizQuestions: Question[] = [];

    if (topic === 'assessment1') {
      quizQuestions = shuffleArray([...assessment1Questions]);
    } else if (topic === 'assessment2') {
      quizQuestions = shuffleArray([...assessment2Questions]);
    } else if (topic === 'assessment4') {
      quizQuestions = shuffleArray([...assessment4Questions]);
    } else if (topic === 'assessment5') {
      quizQuestions = shuffleArray([...assessment5Questions]);
    } else if (topic === 'formative37_1') {
      quizQuestions = shuffleArray([...formative37_1_Questions]);
    } else if (topic === 'formative37_3') {
      quizQuestions = shuffleArray([...formative37_3_Questions]);
    } else if (topic === 'mid37_1') {
      quizQuestions = shuffleArray([...mid37_1_Questions]);
    } else if (topic === 'mid37_2') {
      quizQuestions = shuffleArray([...mid37_2_Questions]);
    } else if (topic === 'pem_rickets_38') {
      quizQuestions = shuffleArray([...pemRickets38Questions]);
    } else if (topic === 'asthma_38') {
      quizQuestions = shuffleArray([...asthma38Questions]);
    } else if (topic === 'mid_gi_38') {
      quizQuestions = shuffleArray([...midGI38Questions]);
    } else if (topic === 'growth_development_38') {
      quizQuestions = shuffleArray([...growthAndDevelopmentQuestions]);
    } else if (topic === 'neonatology') {
      quizQuestions = shuffleArray([...neonatologyQuestions]);
    } else if (topic === 'gi_37') {
      quizQuestions = shuffleArray([...gi37Questions]);
    } else if (topic === 'gi_38') {
      quizQuestions = shuffleArray([...gi38Questions]);
    } else if (topic === 'dr_jaundice') {
      quizQuestions = shuffleArray([...drHazem_jaundiceQuestions]);
    } else if (topic === 'dr_sepsis') {
      quizQuestions = shuffleArray([...drHazem_sepsisQuestions]);
    } else if (topic === 'dr_apgar') {
      quizQuestions = shuffleArray([...drHazem_apgarQuestions]);
    } else if (topic === 'dr_pem') {
      quizQuestions = shuffleArray([...drHazem_pemQuestions]);
    } else if (topic === 'dr_rickets') {
      quizQuestions = shuffleArray([...drHazem_ricketsQuestions]);
    } else if (topic === 'dr_nutrition') {
      quizQuestions = shuffleArray([...drHazem_nutritionQuestions]);
    } else if (topic === 'drShehab_jaundice') {
      quizQuestions = shuffleArray([...drShehab_jaundiceQuestions]);
    } else if (topic === 'drShehab_sepsis') {
      quizQuestions = shuffleArray([...drShehab_sepsisQuestions]);
    } else if (topic === 'drShehab_apgar') {
      quizQuestions = shuffleArray([...drShehab_apgarQuestions]);
    } else if (topic === 'oral_cavity') {
      quizQuestions = shuffleArray([...oralCavityQuestions]);
    } else if (topic === 'infant_feeding') {
      quizQuestions = shuffleArray([...infantFeedingQuestions]);
    }
    
    setQuestions(quizQuestions);
  }, []);

  const handleSelectQuiz = (topic: string) => {
    setQuizTopic(topic);
    generateQuiz(topic);
    setView('quiz');
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setQuizFinished(true);
    }
  };
  
  const handleEndQuiz = () => {
    setQuizFinished(true);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
    setQuizTopic(null);
    setQuestions([]);
    setActiveCategory(null);
    setView('main');
  };
  
  const handleSelectCategory = (category: Category) => {
    setActiveCategory(category);
    setView(category);
  };
  
  const handleBackToMain = () => {
    setView('main');
    setActiveCategory(null);
  }
  
  const handleBackToCategory = () => {
    setQuizFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizTopic(null);
    setQuestions([]);
    if (activeCategory) {
        setView(activeCategory);
    } else {
        setView('main'); // Fallback
    }
  };


  const renderContent = () => {
    if (quizFinished) {
      return (
        <ResultsScreen
          score={score}
          totalQuestions={questions.length}
          onRestart={handleRestart}
        />
      );
    }

    switch(view) {
      case 'splash':
        return <SplashScreen onContinue={() => setView('main')} />;
      case 'main':
        return <MainSelectionScreen onSelectCategory={handleSelectCategory} />;
      case 'formatives':
      case 'mid':
      case 'important':
        return <QuizSelectionScreen category={view} onSelect={handleSelectQuiz} onBack={handleBackToMain} />;
      case 'quiz':
        if (questions.length > 0) {
          return (
             <>
              <div className="flex justify-between items-center mb-4">
                <button
                  onClick={handleBackToCategory}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg font-bold transition-colors duration-300 text-sm"
                >
                  &larr; Back to Quizzes
                </button>
                <button
                  onClick={handleEndQuiz}
                  className="px-4 py-2 bg-red-800 hover:bg-red-700 rounded-lg font-bold transition-colors duration-300 text-sm"
                >
                  End Quiz
                </button>
              </div>
              <QuizCard
                key={questions[currentQuestionIndex].id}
                question={questions[currentQuestionIndex]}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={questions.length}
                onAnswer={handleAnswer}
                onNext={handleNextQuestion}
              />
            </>
          );
        }
        return <div>Loading...</div>;
      default:
        return <MainSelectionScreen onSelectCategory={handleSelectCategory} />;
    }
  };
  
  const getQuizTitle = () => {
    if (view === 'splash' || view === 'main') return "Study Assistant";
    if (view === 'formatives') return "Formatives";
    if (view === 'mid') return "Midterms";
    if (view === 'important') return "Important Files";

    if(!quizTopic) return "Select a Quiz";
    if(quizTopic === 'assessment1') return "Formative Assessment No 1";
    if(quizTopic === 'assessment2') return "Formative Assessment No 2";
    if(quizTopic === 'assessment4') return "Formative Assessment 4: Bronchial asthma";
    if(quizTopic === 'assessment5') return "Formative Assessment No 5";
    if(quizTopic === 'formative37_1') return "Formative 37";
    if(quizTopic === 'formative37_3') return "Formative 37: Week 5";
    if(quizTopic === 'mid37_1') return "PEM & Rickets part";
    if(quizTopic === 'mid37_2') return "Mid 37: General Pediatrics";
    if(quizTopic === 'pem_rickets_38') return "PEM & Rickets 38 Q";
    if(quizTopic === 'asthma_38') return "Asthma 38 Q";
    if(quizTopic === 'mid_gi_38') return "Mid GI 38 Q";
    if(quizTopic === 'growth_development_38') return "Growth and development";
    if(quizTopic === 'neonatology') return "Neonatology";
    if(quizTopic === 'gi_37') return "GI Q 37";
    if(quizTopic === 'gi_38') return "GI Q 38";
    if(quizTopic === 'dr_jaundice') return "Neonatal Jaundice";
    if(quizTopic === 'dr_sepsis') return "Neonatal Sepsis";
    if(quizTopic === 'dr_apgar') return "Apgar Score";
    if(quizTopic === 'dr_pem') return "Protein Energy Malnutrition";
    if(quizTopic === 'dr_rickets') return "Rickets";
    if(quizTopic === 'dr_nutrition') return "Nutrition";
    if(quizTopic === 'drShehab_jaundice') return "Neonatal Jaundice";
    if(quizTopic === 'drShehab_sepsis') return "Neonatal Sepsis";
    if(quizTopic === 'drShehab_apgar') return "Apgar Score";
    if(quizTopic === 'oral_cavity') return "Oral Cavity Q&A";
    if(quizTopic === 'infant_feeding') return "Infant Feeding Q&A";
    return "Test Your Knowledge"
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">{getQuizTitle()}</h1>
          { (view === 'quiz' && quizTopic) &&
            <p className="text-gray-400 mt-2">Challenge yourself with these diverse questions</p>
          }
        </header>
        
        <main className="bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 transition-all duration-500">
           {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;