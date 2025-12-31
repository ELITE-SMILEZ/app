import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Button } from '../components/ui/button';

const EnvelopePage = () => {
  const navigate = useNavigate();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      navigate('/surprise');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-pink-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-pink-200 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center">
        <div 
          className={`transition-all duration-1000 transform ${
            isOpening ? 'scale-150 opacity-0 rotate-12' : 'scale-100 opacity-100'
          }`}
        >
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
            <Mail 
              className="w-32 h-32 mx-auto text-rose-400 relative z-10 drop-shadow-lg" 
              strokeWidth={1.5}
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            You've Got a Special Message
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
            Something magical is waiting for you inside...
          </p>

          <Button
            onClick={handleOpen}
            disabled={isOpening}
            size="lg"
            className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-medium"
          >
            {isOpening ? 'Opening...' : 'Click Here to Open'}
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default EnvelopePage;