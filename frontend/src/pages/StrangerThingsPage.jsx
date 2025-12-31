import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, Lightbulb } from 'lucide-react';
import { Button } from '../components/ui/button';

const StrangerThingsPage = () => {
  const navigate = useNavigate();
  const [messageRevealed, setMessageRevealed] = useState(false);
  const [lights, setLights] = useState(Array(26).fill(false));
  
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const secretMessage = 'HAPPY BIRTHDAY BUBBUPIE';

  const handleLightClick = (index) => {
    const newLights = [...lights];
    newLights[index] = !newLights[index];
    setLights(newLights);
  };

  const revealMessage = () => {
    setMessageRevealed(true);
    // Light up the letters in sequence
    secretMessage.split('').forEach((char, index) => {
      if (char !== ' ') {
        setTimeout(() => {
          const charIndex = alphabet.indexOf(char);
          if (charIndex !== -1) {
            const newLights = [...lights];
            newLights[charIndex] = true;
            setLights(newLights);
          }
        }, index * 200);
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-rose-900 to-gray-900 py-12 px-4 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Zap className="w-16 h-16 mx-auto mb-4 text-rose-400 animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400">
            The Upside Down
          </h1>
          <p className="text-lg text-gray-300">
            A message from another dimension...
          </p>
        </div>

        <div className="bg-black/40 backdrop-blur-sm rounded-3xl border-2 border-rose-500/30 shadow-2xl p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <p className="text-xl text-gray-300 mb-6">
              Just like Joyce used Christmas lights to communicate with Will,
              <br className="hidden md:block" />
              I have a special message for you...
            </p>
          </div>

          {/* Christmas lights wall */}
          <div className="bg-gray-900/50 rounded-2xl p-8 mb-8 border border-rose-500/20">
            <div className="grid grid-cols-9 md:grid-cols-13 gap-3 md:gap-4 max-w-4xl mx-auto">
              {alphabet.map((letter, index) => (
                <button
                  key={index}
                  onClick={() => handleLightClick(index)}
                  className="relative group"
                >
                  <div className="text-center">
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full border-2 mb-2 mx-auto transition-all duration-300 transform group-hover:scale-110 ${
                      lights[index]
                        ? 'bg-rose-400 border-rose-300 shadow-lg shadow-rose-500/50 animate-pulse'
                        : 'bg-gray-800 border-gray-600 group-hover:border-gray-500'
                    }`}>
                      {lights[index] && (
                        <Lightbulb className="w-full h-full p-1 text-white" fill="currentColor" />
                      )}
                    </div>
                    <span className="text-xs md:text-sm text-gray-400 font-mono">{letter}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {!messageRevealed ? (
            <div className="text-center">
              <Button
                onClick={revealMessage}
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-10 py-6 text-lg rounded-full shadow-xl shadow-rose-500/30"
              >
                <Zap className="w-5 h-5 mr-2" />
                Reveal the Message
              </Button>
            </div>
          ) : (
            <div className="text-center animate-fadeIn">
              <div className="bg-gradient-to-r from-rose-500/20 to-pink-500/20 rounded-2xl p-8 mb-8 border-2 border-rose-500/50">
                <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400 mb-4">
                  {secretMessage}
                </p>
                <p className="text-gray-300 text-lg">
                  Just like you love Stranger Things, I love you stranger (in the best way)! ❤️
                </p>
              </div>
              
              <div className="bg-gray-900/50 rounded-2xl p-6 mb-8 border border-rose-500/20">
                <p className="text-gray-300 leading-relaxed">
                  You know what's strange? How someone can make your heart race with just a smile.
                  How your day becomes brighter when they're around.
                  How they understand you without words.
                  That's the kind of strange things that happen when I'm with you, Bubbupie! 💕
                </p>
              </div>

              <Button
                onClick={() => navigate('/future-wishes')}
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-6 rounded-full shadow-xl shadow-rose-500/30 group"
              >
                Our Future Awaits
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StrangerThingsPage;