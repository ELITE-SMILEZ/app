import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Button } from '../components/ui/button';
import { virtualGifts } from '../mock';

const GiftBoxPage = () => {
  const navigate = useNavigate();
  const [openedGifts, setOpenedGifts] = useState([]);

  const openGift = (id) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts([...openedGifts, id]);
    }
  };

  const getIcon = (iconName) => {
    const iconMap = {
      'flower-2': Icons.Flower2,
      'heart': Icons.Heart,
      'tv': Icons.Tv,
      'cat': Icons.Cat,
      'moon': Icons.Moon,
      'map': Icons.Map,
    };
    const IconComponent = iconMap[iconName] || Icons.Gift;
    return IconComponent;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Gift className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Virtual Gift Box
          </h1>
          <p className="text-lg text-gray-600">
            Click on each gift to unwrap your surprises!
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {openedGifts.length} of {virtualGifts.length} gifts opened
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {virtualGifts.map((gift) => {
            const isOpened = openedGifts.includes(gift.id);
            const IconComponent = getIcon(gift.icon);

            return (
              <div
                key={gift.id}
                className={`transform transition-all duration-500 ${
                  isOpened ? 'scale-100' : 'scale-100 hover:scale-105'
                }`}
              >
                <button
                  onClick={() => openGift(gift.id)}
                  disabled={isOpened}
                  className="w-full h-full text-left"
                >
                  <div className={`bg-white rounded-3xl shadow-xl p-8 h-full transition-all duration-500 ${
                    isOpened
                      ? 'border-2 border-pink-300'
                      : 'border-2 border-transparent hover:border-pink-200'
                  }`}>
                    <div className={`transition-all duration-500 ${
                      isOpened ? 'opacity-100' : 'opacity-60'
                    }`}>
                      <div className="flex justify-center mb-6">
                        {isOpened ? (
                          <div className="p-4 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full">
                            <IconComponent className="w-12 h-12 text-rose-500" />
                          </div>
                        ) : (
                          <Gift className="w-16 h-16 text-gray-300" />
                        )}
                      </div>

                      <h3 className={`text-xl font-bold mb-3 text-center transition-colors ${
                        isOpened ? 'text-gray-800' : 'text-gray-400'
                      }`}>
                        {isOpened ? gift.name : '???'}
                      </h3>

                      <p className={`text-center transition-all duration-500 ${
                        isOpened
                          ? 'text-gray-600 opacity-100 max-h-20'
                          : 'text-gray-400 opacity-0 max-h-0 overflow-hidden'
                      }`}>
                        {gift.message}
                      </p>

                      {!isOpened && (
                        <p className="text-center text-pink-400 font-medium mt-4">
                          Click to open!
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {openedGifts.length === virtualGifts.length && (
          <div className="text-center bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              All Gifts Unwrapped! 🎁
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              These are just symbols of my love for you, Bubbupie!
            </p>
            <Button
              onClick={() => navigate('/timeline')}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
            >
              Our Love Story
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiftBoxPage;