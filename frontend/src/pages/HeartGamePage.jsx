import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const HeartGamePage = () => {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    let timer;
    if (gameActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && gameActive) {
      setGameActive(false);
      setGameOver(true);
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameActive]);

  useEffect(() => {
    let interval;
    if (gameActive) {
      interval = setInterval(() => {
        const newHeart = {
          id: Date.now(),
          left: Math.random() * 85 + 5,
          top: Math.random() * 85 + 5,
        };
        setHearts(prev => [...prev, newHeart]);
        
        // Remove heart after 2 seconds
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 2000);
      }, 800);
    }
    return () => clearInterval(interval);
  }, [gameActive]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setHearts([]);
    setGameActive(true);
    setGameOver(false);
  };

  const catchHeart = (id) => {
    setScore(score + 1);
    setHearts(hearts.filter(h => h.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Catch the Hearts!
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Click as many hearts as you can in 30 seconds!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Score</p>
              <p className="text-3xl font-bold text-rose-500">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Time Left</p>
              <p className="text-3xl font-bold text-pink-500">{timeLeft}s</p>
            </div>
          </div>

          {!gameActive && !gameOver && (
            <div className="text-center py-20">
              <Heart className="w-20 h-20 mx-auto mb-6 text-rose-400" fill="currentColor" />
              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-10 py-6 text-lg rounded-full shadow-xl"
              >
                Start Game
              </Button>
            </div>
          )}

          {gameActive && (
            <div className="relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl h-96 overflow-hidden">
              {hearts.map(heart => (
                <button
                  key={heart.id}
                  onClick={() => catchHeart(heart.id)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 hover:scale-125 cursor-pointer"
                  style={{
                    left: `${heart.left}%`,
                    top: `${heart.top}%`,
                  }}
                >
                  <Heart 
                    className="w-12 h-12 text-rose-400 drop-shadow-lg animate-pulse" 
                    fill="currentColor"
                  />
                </button>
              ))}
            </div>
          )}

          {gameOver && (
            <div className="text-center py-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Amazing!
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                You caught {score} hearts!
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Just like how you've captured my heart ❤️
              </p>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={startGame}
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6 border-2 border-pink-300 hover:bg-pink-50"
                >
                  Play Again
                </Button>
                <Button
                  onClick={() => navigate('/quiz')}
                  size="lg"
                  className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 rounded-full shadow-xl group"
                >
                  Next Activity
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeartGamePage;