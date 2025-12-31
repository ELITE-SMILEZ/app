import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { futureWishes } from '../mock';

const FutureWishesPage = () => {
  const navigate = useNavigate();
  const [selectedWishes, setSelectedWishes] = useState([]);

  const toggleWish = (index) => {
    if (selectedWishes.includes(index)) {
      setSelectedWishes(selectedWishes.filter(i => i !== index));
    } else {
      setSelectedWishes([...selectedWishes, index]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Sparkles className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Dreams for Our Future
          </h1>
          <p className="text-lg text-gray-600">
            Click on the wishes you'd love to make come true together!
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {futureWishes.map((wish, index) => {
            const isSelected = selectedWishes.includes(index);
            
            return (
              <button
                key={index}
                onClick={() => toggleWish(index)}
                className="w-full text-left group"
              >
                <div className={`bg-white rounded-2xl p-6 md:p-8 shadow-lg border-2 transition-all duration-300 transform hover:scale-102 ${
                  isSelected
                    ? 'border-rose-400 shadow-xl'
                    : 'border-pink-200 hover:border-pink-300'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-br from-pink-400 to-rose-400 scale-110'
                        : 'bg-pink-100 group-hover:bg-pink-200'
                    }`}>
                      <Star 
                        className={`w-6 h-6 transition-all duration-300 ${
                          isSelected ? 'text-white' : 'text-rose-400'
                        }`}
                        fill={isSelected ? 'currentColor' : 'none'}
                      />
                    </div>
                    <p className={`text-lg md:text-xl font-medium flex-1 transition-colors ${
                      isSelected ? 'text-gray-800' : 'text-gray-700'
                    }`}>
                      {wish}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {selectedWishes.length === futureWishes.length
              ? "All Dreams Selected! ✨"
              : selectedWishes.length > 0
              ? `${selectedWishes.length} Dreams Selected`
              : "Select Your Dreams"}
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            {selectedWishes.length === futureWishes.length
              ? "Let's make every single one come true together!"
              : "Every wish is a promise I want to keep with you"}
          </p>
          
          {selectedWishes.length > 0 && (
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 mb-6 border-2 border-pink-200">
              <p className="text-gray-700 leading-relaxed">
                Vaibhavi, on this special day, I want you to know that every dream we share 
                is a step towards our beautiful future together. You make me believe in magic, 
                and I can't wait to create countless more memories with you! ❤️
              </p>
            </div>
          )}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate('/finale')}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
          >
            Final Surprise
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FutureWishesPage;