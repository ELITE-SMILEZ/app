import React, { useEffect, useState } from 'react';
import { PartyPopper, Heart, Sparkles, Cake } from 'lucide-react';

const FinalePage = () => {
  const [confetti, setConfetti] = useState([]);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Generate confetti
    const confettiArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 3,
      rotation: Math.random() * 360,
      color: ['#EC4899', '#F472B6', '#FB7185', '#FDA4AF', '#FCA5A5'][Math.floor(Math.random() * 5)]
    }));
    setConfetti(confettiArray);

    setTimeout(() => setShowMessage(true), 500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-20 right-20 w-52 h-52 bg-rose-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-48 h-48 bg-pink-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-10 right-1/4 w-44 h-44 bg-rose-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="absolute w-3 h-3 pointer-events-none"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            backgroundColor: piece.color,
            animation: `confettiFall ${piece.duration}s ease-in-out ${piece.delay}s infinite`,
            transform: `rotate(${piece.rotation}deg)`,
            borderRadius: '2px'
          }}
        />
      ))}

      {/* Floating hearts */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Heart
          key={i}
          className="absolute text-pink-400 opacity-30 pointer-events-none"
          fill="currentColor"
          style={{
            left: `${Math.random() * 100}%`,
            animation: `floatHeart ${5 + Math.random() * 5}s ease-in-out ${Math.random() * 5}s infinite`,
            width: `${20 + Math.random() * 20}px`,
            height: `${20 + Math.random() * 20}px`
          }}
        />
      ))}

      <div className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 transform ${
        showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* Main content */}
        <div className="mb-8 flex justify-center gap-4">
          <PartyPopper className="w-16 h-16 text-rose-500 animate-bounce" />
          <Cake className="w-16 h-16 text-pink-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <Sparkles className="w-16 h-16 text-rose-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 mb-8 leading-tight">
          Happy Birthday,
          <br />
          Bubbupie!
        </h1>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-pink-300 mb-8">
          <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Vaibhavi Choubey
          </p>
          
          <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            <p>
              Thank you for being the most incredible person in my life. 
              Every moment with you is a gift I cherish deeply.
            </p>
            
            <p>
              From your love for kittens and puppies to our Stranger Things marathons, 
              from the beauty of lilies to the beauty of your soul – everything about you makes my world brighter.
            </p>
            
            <p className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
              You deserve all the happiness in the world, today and always!
            </p>
            
            <p className="text-xl italic text-gray-600 mt-8">
              Here's to more adventures, more laughter, more love, and countless beautiful memories together.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t-2 border-pink-200">
            <p className="text-2xl font-bold text-gray-800 mb-4">
              I Love You! ❤️
            </p>
            <p className="text-lg text-gray-600">
              Happy Birthday, my love. May this year bring you everything your heart desires.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 rounded-full p-1 inline-block animate-pulse">
          <div className="bg-white rounded-full px-8 py-4">
            <p className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
              Forever and Always Yours 💕
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        @keyframes floatHeart {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-20vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default FinalePage;