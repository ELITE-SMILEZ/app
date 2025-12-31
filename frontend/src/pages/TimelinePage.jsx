import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { timelineEvents } from '../mock';

const TimelinePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Clock className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Love Timeline
          </h1>
          <p className="text-lg text-gray-600">
            Every moment with you is a chapter in our beautiful story
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-300 via-rose-400 to-pink-300 transform md:-translate-x-1/2"></div>

          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className={`flex items-center mb-4 ${
                index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
              }`}>
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 z-10"></div>
                
                <div className="ml-20 md:ml-0 md:mx-12">
                  <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border-2 border-pink-100 hover:border-pink-300 transition-all duration-300 hover:shadow-2xl transform hover:scale-105">
                    <div className="flex items-center gap-3 mb-3">
                      <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
                      <p className="text-sm font-semibold text-rose-500 uppercase tracking-wide">
                        {event.date}
                      </p>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <p className="text-2xl text-gray-700 font-medium mb-4">
              "Every love story is beautiful, but ours is my favorite"
            </p>
            <p className="text-gray-500 italic">- Always and Forever</p>
          </div>
          <Button
            onClick={() => navigate('/kitten-puppy')}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
          >
            More Surprises Await
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TimelinePage;