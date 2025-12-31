import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const LoveLetterPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-pink-200 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-50"></div>

          <div className="relative z-10">
            <div className="flex justify-center mb-8">
              <Heart className="w-16 h-16 text-rose-400" fill="currentColor" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
              A Letter Just for You
            </h1>

            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p className="first-letter:text-6xl first-letter:font-bold first-letter:text-rose-400 first-letter:mr-2 first-letter:float-left">
                Dear Bubbupie,
              </p>

              <p>
                On this special day, I want you to know just how incredibly blessed I feel to have you in my life. 
                You bring so much joy, laughter, and love into every single moment we share together.
              </p>

              <p>
                Your kindness towards everyone, your love for the little things like kittens, puppies, and beautiful lilies, 
                and the way your eyes light up during our Stranger Things marathons – these are just a few of the countless 
                things I adore about you.
              </p>

              <p>
                Vaibhavi, you make ordinary days extraordinary. Your smile has the power to brighten the darkest days, 
                and your laughter is my favorite sound in the whole world. The way you care for others and see beauty 
                in everything around you inspires me every day.
              </p>

              <p>
                Today, we celebrate not just your birthday, but the amazing person you are. I've prepared a journey 
                through memories, games, and surprises because you deserve all the happiness in the world.
              </p>

              <p className="text-xl font-semibold text-rose-500">
                Happy Birthday, my love! Here's to many more adventures together.
              </p>

              <p className="text-right italic text-gray-600 mt-8">
                Forever yours,<br />
                With all my love ❤️
              </p>
            </div>

            <div className="mt-12 text-center">
              <Button
                onClick={() => navigate('/gallery')}
                size="lg"
                className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
              >
                Continue to Memories
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoveLetterPage;