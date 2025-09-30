import React from 'react';

interface SplashScreenProps {
  onContinue: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onContinue }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center animate-fade-in space-y-8 p-4 min-h-[60vh]">
      <p className="text-3xl md:text-4xl font-bold leading-relaxed text-gray-200" dir="rtl">
        إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
      </p>
      <button
        onClick={onContinue}
        className="w-full max-w-xs px-8 py-4 bg-yellow-600 hover:bg-yellow-500 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105"
      >
        Continue
      </button>
    </div>
  );
};

export default SplashScreen;
