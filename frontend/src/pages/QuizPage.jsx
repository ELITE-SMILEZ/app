import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowRight, Check, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { quizQuestions } from '../mock';

const QuizPage = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = (index) => {
    if (answered) return;
    
    setSelectedAnswer(index);
    setAnswered(true);
    
    if (index === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Brain className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            How Well Do You Know Me?
          </h1>
          <p className="text-lg text-gray-600">
            Let's see if you remember these special details!
          </p>
        </div>

        {!showResult ? (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </span>
                <span className="text-sm font-medium text-rose-500">
                  Score: {score}/{quizQuestions.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-pink-400 to-rose-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              {quizQuestions[currentQuestion].question}
            </h2>

            <div className="space-y-4 mb-8">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                const isCorrect = index === quizQuestions[currentQuestion].correct;
                const isSelected = index === selectedAnswer;
                
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={answered}
                    className={`w-full p-6 rounded-2xl border-2 text-left text-lg font-medium transition-all duration-300 transform hover:scale-102 ${
                      !answered
                        ? 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                        : isSelected
                        ? isCorrect
                          ? 'border-green-400 bg-green-50'
                          : 'border-red-400 bg-red-50'
                        : isCorrect
                        ? 'border-green-400 bg-green-50'
                        : 'border-gray-200 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {answered && isSelected && (
                        isCorrect ? (
                          <Check className="w-6 h-6 text-green-500" />
                        ) : (
                          <X className="w-6 h-6 text-red-500" />
                        )
                      )}
                      {answered && !isSelected && isCorrect && (
                        <Check className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="text-center">
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 rounded-full shadow-xl"
                >
                  {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            <div className="text-6xl mb-6">
              {score === quizQuestions.length ? '🎉' : score >= quizQuestions.length / 2 ? '😊' : '💕'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              You got {score} out of {quizQuestions.length}!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {score === quizQuestions.length
                ? "Perfect score! You know me so well! ❤️"
                : score >= quizQuestions.length / 2
                ? "Great job! You know me pretty well! 😊"
                : "Hehe, we'll make more memories together! 💕"}
            </p>
            <Button
              onClick={() => navigate('/puzzle')}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
            >
              Next Challenge
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPage;