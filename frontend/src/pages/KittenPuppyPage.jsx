import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cat, Dog, ArrowRight, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';

const KittenPuppyPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('kittens');

  const kittenFacts = [
    "Kittens are born with blue eyes that can change color as they grow",
    "A group of kittens is called a 'kindle'",
    "Kittens sleep 16-20 hours a day",
    "Kittens can dream just like humans do",
    "Each kitten has a unique nose print, like human fingerprints"
  ];

  const puppyFacts = [
    "Puppies are born deaf and blind, but develop quickly",
    "A puppy's sense of smell is 10,000 times stronger than humans",
    "Puppies have 28 baby teeth that fall out as they grow",
    "Puppies can learn commands as early as 8 weeks old",
    "A puppy's paws can indicate how big they'll grow"
  ];

  const currentFacts = activeTab === 'kittens' ? kittenFacts : puppyFacts;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center gap-4 mb-4">
            <Cat className="w-16 h-16 text-rose-400" />
            <Heart className="w-12 h-12 text-pink-400 self-center" fill="currentColor" />
            <Dog className="w-16 h-16 text-rose-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Kitten & Puppy Paradise
          </h1>
          <p className="text-lg text-gray-600">
            Because you love these adorable creatures as much as I love you!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          {/* Tab buttons */}
          <div className="flex gap-4 mb-8 justify-center">
            <Button
              onClick={() => setActiveTab('kittens')}
              className={`px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 ${
                activeTab === 'kittens'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg'
                  : 'bg-pink-100 text-gray-700 hover:bg-pink-200'
              }`}
            >
              <Cat className="w-5 h-5 mr-2" />
              Kittens
            </Button>
            <Button
              onClick={() => setActiveTab('puppies')}
              className={`px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 ${
                activeTab === 'puppies'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg'
                  : 'bg-pink-100 text-gray-700 hover:bg-pink-200'
              }`}
            >
              <Dog className="w-5 h-5 mr-2" />
              Puppies
            </Button>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Fun Facts About {activeTab === 'kittens' ? 'Kittens' : 'Puppies'}!
            </h2>

            <div className="space-y-4 mb-8">
              {currentFacts.map((fact, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200 transform hover:scale-102 transition-transform duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 text-lg flex-1">{fact}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl p-8 text-center">
              <p className="text-xl text-gray-700 leading-relaxed">
                Just like these adorable creatures bring joy to everyone they meet, 
                you bring endless happiness and love into my life every single day! 💕
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate('/lily-garden')}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
          >
            Visit the Lily Garden
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default KittenPuppyPage;