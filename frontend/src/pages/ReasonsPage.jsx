import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { loveReasons } from '../mock';

const ReasonsPage = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState([0]);

  const handleNext = () => {
    if (currentIndex < loveReasons.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      if (!revealed.includes(nextIndex)) {
        setRevealed([...revealed, nextIndex]);
      }
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-4">
            <Heart className="w-12 h-12 text-rose-400" fill="currentColor" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Reasons I Love You
          </h1>
          <p className="text-xl text-gray-600">
            {revealed.length} of {loveReasons.length} reasons revealed
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8 min-h-[300px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-200 rounded-full">
            <div 
              className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full transition-all duration-500"
              style={{ width: `${(revealed.length / loveReasons.length) * 100}%` }}
            ></div>
          </div>

          <div className="text-center">
            <div className="text-6xl md:text-7xl font-bold text-rose-400 mb-6">
              #{currentIndex + 1}
            </div>
            <p className="text-2xl md:text-3xl text-gray-800 font-medium leading-relaxed">
              {loveReasons[currentIndex]}
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center items-center mb-8">
          <Button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            variant="outline"
            size="lg"
            className="rounded-full px-6 border-2 border-pink-300 hover:bg-pink-50 disabled:opacity-50"
          >
            Previous
          </Button>
          
          {currentIndex < loveReasons.length - 1 ? (
            <Button
              onClick={handleNext}
              size="lg"
              className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Next Reason
            </Button>
          ) : (
            <Button
              onClick={() => navigate('/heart-game')}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
            >
              Play a Game
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>

        {/* Mini preview of revealed reasons */}
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2 max-w-2xl mx-auto">
          {loveReasons.map((_, index) => (
            <div
              key={index}
              className={`aspect-square rounded-lg transition-all duration-300 cursor-pointer ${
                revealed.includes(index)
                  ? 'bg-gradient-to-br from-pink-400 to-rose-400 shadow-md'
                  : 'bg-gray-200'
              } ${index === currentIndex ? 'ring-4 ring-pink-500 scale-110' : ''}`}
              onClick={() => revealed.includes(index) && setCurrentIndex(index)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReasonsPage;