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
                Dear Vaibhavi,
              </p>

              <p>
                You have not just been an amazing girlfriend but you are everything good for me. You have cared for me like I am your own child (tho i am) and always made me feel very special, and today, TODAY IS THE DAY YOU ENJOY HOW SPECIAL <span className="font-bold">YOUU</span> AREE!.
              </p>

              <p>
                Today is the day that it all happened, the birth of an angel, the writing of my destiny and the start of our love. Actually you might not believe it but I was your husband since many births and u jus forgot it when u were born. I have loved each and everything about you from start, things that u find weird about yourself.
              </p>

              <p>
                For example when u show ur gums while smiling, that lowk turns me on and also your beautiful ahh nose, thats not at all an anomaly its the best nose to exist. If god gave me choice to choose, each time I would want things the same way it happened between us (except the ai part).
              </p>

              <p>
                Our interests may be different, but our freak is legit the same, we freaky together and thats what strengthens our bond. Since you came into my life to bless the hell out of me everything feels very positive and my whole perspective about the world has changed, I have changed in many many ways. Every time I felt down I didnt have to deal it myself, I had you always supporting my back as a bestfriend. I can never ever lose you my baby
              </p>

              <p className="text-xl font-semibold text-rose-500">
                Happy Birthday, my love! Here's to many more adventures together.
              </p>

              <p className="text-right italic text-gray-600 mt-8">
                Yours foreverrrrr lovingly<br />
                Soy / Husband / baby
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