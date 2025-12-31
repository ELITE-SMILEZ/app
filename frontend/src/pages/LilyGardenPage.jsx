import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flower2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';

const LilyGardenPage = () => {
  const navigate = useNavigate();
  const [bloomedFlowers, setBloomedFlowers] = useState([]);
  const [message, setMessage] = useState('');

  const flowerMessages = [
    "You are beautiful inside and out",
    "Your presence brightens my life",
    "You make everything better",
    "Your smile is my sunshine",
    "You are my favorite person",
    "Every day with you is special",
    "You inspire me to be better",
    "You are incredibly kind",
    "You have the most beautiful heart",
    "I'm so lucky to have you",
    "You make life magical",
    "You are my best friend"
  ];

  const bloomFlower = (index) => {
    if (!bloomedFlowers.includes(index)) {
      setBloomedFlowers([...bloomedFlowers, index]);
      setMessage(flowerMessages[index]);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 py-12 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Flower2 className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Your Lily Garden
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Click on each lily bud to make it bloom and reveal a message!
          </p>
          <p className="text-sm text-gray-500">
            {bloomedFlowers.length} of {flowerMessages.length} lilies bloomed
          </p>
        </div>

        {/* Floating message */}
        {message && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-fadeIn">
            <div className="bg-white rounded-full px-8 py-4 shadow-2xl border-2 border-pink-300">
              <p className="text-lg font-medium text-gray-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-400" />
                {message}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {flowerMessages.map((msg, index) => {
            const isBloomed = bloomedFlowers.includes(index);
            
            return (
              <button
                key={index}
                onClick={() => bloomFlower(index)}
                className="relative group"
              >
                <div className={`bg-white rounded-3xl p-6 shadow-xl border-2 transition-all duration-500 transform ${
                  isBloomed
                    ? 'border-pink-300 scale-100'
                    : 'border-gray-200 hover:border-pink-200 hover:scale-105'
                }`}>
                  <div className="flex flex-col items-center justify-center h-32">
                    <Flower2 
                      className={`transition-all duration-500 transform ${
                        isBloomed
                          ? 'w-16 h-16 text-rose-400 rotate-0 scale-100'
                          : 'w-12 h-12 text-gray-300 -rotate-90 scale-75'
                      }`}
                      fill={isBloomed ? 'currentColor' : 'none'}
                    />
                    <p className={`text-center text-sm mt-3 transition-all duration-500 ${
                      isBloomed
                        ? 'text-pink-500 font-medium opacity-100'
                        : 'text-gray-400 opacity-60'
                    }`}>
                      {isBloomed ? 'Bloomed!' : 'Click to bloom'}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {bloomedFlowers.length === flowerMessages.length && (
          <div className="text-center bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              The Garden is Complete! 🌸
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              Just like these lilies, you bring beauty and grace to everything around you.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              You are as beautiful as a garden full of lilies, Bubbupie! ❤️
            </p>
            <Button
              onClick={() => navigate('/stranger-things')}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
            >
              Enter the Upside Down
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LilyGardenPage;