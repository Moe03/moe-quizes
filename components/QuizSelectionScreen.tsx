
import React, { useState } from 'react';

interface QuizSelectionScreenProps {
  onSelect: (topic: string) => void;
  category: 'formatives' | 'mid' | 'important';
  onBack: () => void;
}

const QuizSelectionScreen: React.FC<QuizSelectionScreenProps> = ({ onSelect, category, onBack }) => {
  const [selectedMidterm, setSelectedMidterm] = useState<'37' | '38' | null>(null);

  if (category === 'mid') {
    if (selectedMidterm === null) {
      return (
        <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
          <button
            onClick={() => setSelectedMidterm('37')}
            className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-green-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
          >
            Mid 37 Quizzes
          </button>
          <button
            onClick={() => setSelectedMidterm('38')}
            className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
          >
            Mid 38 Quizzes
          </button>
          <div className="w-full pt-8">
            <button
              onClick={onBack}
              className="w-full max-w-md px-8 py-4 bg-gray-600 hover:bg-gray-500 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              &larr; Back
            </button>
          </div>
        </div>
      );
    }

    if (selectedMidterm === '37') {
      return (
        <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
          <div className="w-full space-y-4">
            <h2 className="text-2xl font-bold text-green-400 self-start">Mid 37 Quizzes</h2>
            <button
              onClick={() => onSelect('mid37_2')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-green-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Mid 37: General Pediatrics
            </button>
            <button
              onClick={() => onSelect('gi_37')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-green-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              GI Q 37
            </button>
            <button
              onClick={() => onSelect('mid37_1')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-green-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              PEM & Rickets part
            </button>
          </div>
          <div className="w-full pt-8">
            <button
              onClick={() => setSelectedMidterm(null)}
              className="w-full max-w-md px-8 py-4 bg-gray-600 hover:bg-gray-500 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              &larr; Back to Midterm Selection
            </button>
          </div>
        </div>
      );
    }

    if (selectedMidterm === '38') {
      return (
        <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
          <div className="w-full space-y-4">
            <h2 className="text-2xl font-bold text-teal-400 self-start">Mid 38 Quizzes</h2>
            <button
              onClick={() => onSelect('gi_38')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              GI Q 38
            </button>
            <button
              onClick={() => onSelect('pem_rickets_38')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              PEM & Rickets 38 Q
            </button>
            <button
              onClick={() => onSelect('asthma_38')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Asthma 38 Q
            </button>
            <button
              onClick={() => onSelect('mid_gi_38')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Mid GI 38 Q
            </button>
            <button
              onClick={() => onSelect('growth_development_38')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Growth and development
            </button>
            <button
              onClick={() => onSelect('neonatology')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-teal-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Neonatology
            </button>
          </div>
          <div className="w-full pt-8">
            <button
              onClick={() => setSelectedMidterm(null)}
              className="w-full max-w-md px-8 py-4 bg-gray-600 hover:bg-gray-500 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              &larr; Back to Midterm Selection
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
      {category === 'important' && (
        <>
          <div className="w-full space-y-4">
            <h2 className="text-2xl font-bold text-blue-400 self-start">Dr Shehab Q</h2>
            <button
              onClick={() => onSelect('drShehab_jaundice')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-blue-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Neonatal Jaundice
            </button>
            <button
              onClick={() => onSelect('drShehab_sepsis')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-blue-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Neonatal Sepsis
            </button>
            <button
              onClick={() => onSelect('drShehab_apgar')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-blue-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Apgar Score
            </button>
          </div>
          <div className="w-full space-y-4 pt-8">
            <h2 className="text-2xl font-bold text-purple-400 self-start">Dr Hazem Q</h2>
            <button
              onClick={() => onSelect('dr_jaundice')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Neonatal Jaundice
            </button>
            <button
              onClick={() => onSelect('dr_sepsis')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Neonatal Sepsis
            </button>
            <button
              onClick={() => onSelect('dr_apgar')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Apgar Score
            </button>
            <button
              onClick={() => onSelect('dr_pem')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Protein Energy Malnutrition
            </button>
            <button
              onClick={() => onSelect('dr_rickets')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Rickets
            </button>
            <button
              onClick={() => onSelect('dr_nutrition')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-purple-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Nutrition
            </button>
          </div>
          <div className="w-full space-y-4 pt-8">
            <h2 className="text-2xl font-bold text-yellow-400 self-start">Ninja Medical Squad Q&amp;A</h2>
            <button
              onClick={() => onSelect('oral_cavity')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-yellow-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Oral Cavity Q&amp;A
            </button>
            <button
              onClick={() => onSelect('infant_feeding')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-yellow-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Infant Feeding Q&amp;A
            </button>
          </div>
        </>
      )}

      {category === 'formatives' && (
        <>
          <div className="w-full space-y-4">
            <h2 className="text-2xl font-bold text-yellow-400 self-start">Formative 37</h2>
            <button
              onClick={() => onSelect('formative37_1')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-yellow-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative 37
            </button>
            <button
              onClick={() => onSelect('formative37_3')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-yellow-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative 37: Week 5
            </button>
          </div>
          
          <div className="w-full space-y-4 pt-8">
            <h2 className="text-2xl font-bold text-cyan-400 self-start">Formatives 39</h2>
            <button
              onClick={() => onSelect('assessment1')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-cyan-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative Assessment No 1
            </button>
             <button
              onClick={() => onSelect('assessment2')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-cyan-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative Assessment No 2
            </button>
             <button
              onClick={() => onSelect('assessment4')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-cyan-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative Assessment 4: Bronchial asthma
            </button>
             <button
              onClick={() => onSelect('assessment5')}
              className="w-full max-w-md px-8 py-5 bg-gray-700 hover:bg-cyan-700 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
            >
              Formative Assessment No 5
            </button>
          </div>
        </>
      )}

      {/* This back button is for the 'important' and 'formatives' categories */}
      <div className="w-full pt-8">
        <button
          onClick={onBack}
          className="w-full max-w-md px-8 py-4 bg-gray-600 hover:bg-gray-500 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
};

export default QuizSelectionScreen;