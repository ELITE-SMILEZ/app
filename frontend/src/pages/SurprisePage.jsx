import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const SurprisePage = () => {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300);
    
    // Generate floating hearts
    const heartArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5
    }));
    setHearts(heartArray);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-pink-400 opacity-40 pointer-events-none"
          style={{
            left: `${heart.left}%`,
            animation: `floatUp ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
            bottom: '-50px'
          }}
        >
          <Heart className="w-6 h-6" fill="currentColor" />
        </div>
      ))}

      <div className={`relative z-10 text-center max-w-3xl transition-all duration-1000 transform ${
        showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <Sparkles className="w-20 h-20 text-rose-400 animate-pulse" />
            <div className="absolute inset-0 bg-rose-400 blur-xl opacity-50 animate-pulse"></div>
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 mb-6 tracking-tight leading-tight">
          Happy Birthday
        </h1>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Bubbupie! 💝
        </h2>

        <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed px-4">
          To the most amazing Vaibhavi Choubey
        </p>

        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 mb-10 shadow-xl border border-pink-200">
          <p className="text-lg text-gray-700 leading-relaxed">
            Today is all about celebrating YOU! I've prepared something special with lots of love, 
            surprises, and fun activities just for you. Get ready for an adventure filled with 
            sweet moments, games, and all the things that make you smile! ✨
          </p>
        </div>

        <Button
          onClick={() => navigate('/love-letter')}
          size="lg"
          className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-medium group"
        >
          Start the Journey
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default SurprisePage;