import React, { useState } from 'react';
// FIX: Corrected import path for quizData
import { quizQuestions } from '../quizData';

const Quiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [viewMode, setViewMode] = useState<'technical' | 'simple'>('technical');

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isQuizOver = currentQuestionIndex >= quizQuestions.length;

  const handleAnswer = (answer: boolean) => {
    if (showFeedback) return;
    setUserAnswer(answer);
  };

  const checkAnswer = () => {
    if (userAnswer === null) return;
    if (userAnswer === currentQuestion.answer) {
      setScore(prev => prev + 1);
    }
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setUserAnswer(null);
    setCurrentQuestionIndex(prev => prev + 1);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswer(null);
    setShowFeedback(false);
  };
  
  if (isQuizOver) {
    return (
        <div className="text-center p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Quiz Concluído!</h3>
            <p className="text-lg text-gray-600 mb-6">
                A sua pontuação final é: <span className="font-bold text-primary-600">{score}</span> de <span className="font-bold">{quizQuestions.length}</span>
            </p>
            <button
                onClick={restartQuiz}
                className="bg-primary-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-700 transition-colors"
            >
                Recomeçar o Quiz
            </button>
        </div>
    );
  }

  const isCorrect = userAnswer === currentQuestion.answer;

  return (
    <div>
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800">Quiz Rápido</h3>
            <div className="text-md font-bold text-gray-700">Pontuação: {score}</div>
        </div>
         <div className="flex justify-end items-center mb-4 space-x-2 text-xs font-medium">
            <span className={viewMode === 'simple' ? 'text-primary-600 font-bold' : 'text-gray-500'}>Fácil</span>
            <button
                onClick={() => setViewMode(prev => prev === 'technical' ? 'simple' : 'technical')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${viewMode === 'technical' ? 'bg-gray-700' : 'bg-primary-500'}`}
            >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${viewMode === 'technical' ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            <span className={viewMode === 'technical' ? 'text-gray-800 font-bold' : 'text-gray-500'}>Técnico</span>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <p className="text-lg text-gray-800 leading-relaxed min-h-[6rem]">
                <span className="font-bold">Pergunta {currentQuestionIndex + 1}: </span> 
                {currentQuestion.question[viewMode]}
            </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
                onClick={() => handleAnswer(true)}
                disabled={showFeedback}
                className={`p-4 rounded-lg text-lg font-bold transition-all duration-200 ${
                    userAnswer === true 
                        ? 'bg-primary-600 text-white ring-2 ring-primary-700' 
                        : 'bg-white hover:bg-primary-50 border-2 border-gray-300'
                } disabled:opacity-70`}
            >
                Verdadeiro
            </button>
            <button
                onClick={() => handleAnswer(false)}
                disabled={showFeedback}
                className={`p-4 rounded-lg text-lg font-bold transition-all duration-200 ${
                    userAnswer === false 
                        ? 'bg-red-600 text-white ring-2 ring-red-700' 
                        : 'bg-white hover:bg-red-50 border-2 border-gray-300'
                } disabled:opacity-70`}
            >
                Falso
            </button>
        </div>

        {showFeedback && (
            <div className={`mt-6 p-4 rounded-lg border-2 ${isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                <h4 className={`text-lg font-bold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                    {isCorrect ? 'Resposta Correta!' : 'Resposta Incorreta.'}
                </h4>
                <p className="mt-2 text-gray-700">{currentQuestion.explanation}</p>
            </div>
        )}

        <div className="mt-8 text-center">
            {showFeedback ? (
                 <button
                    onClick={nextQuestion}
                    className="bg-gray-800 text-white font-bold py-2 px-8 rounded-lg hover:bg-gray-900 transition-colors"
                >
                    Próxima Pergunta
                </button>
            ) : (
                <button
                    onClick={checkAnswer}
                    disabled={userAnswer === null}
                    className="bg-green-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    Verificar Resposta
                </button>
            )}
        </div>
    </div>
  );
};

export default Quiz;