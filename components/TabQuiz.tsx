import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { CheckCircle, AlertTriangle } from './Icons';

const TabQuiz: React.FC = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = QUIZ_QUESTIONS[currentQIndex];
  const isLast = currentQIndex === QUIZ_QUESTIONS.length - 1;

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (selectedOption === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setCurrentQIndex(prev => prev + 1);
  };

  const resetQuiz = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
  };

  if (currentQIndex >= QUIZ_QUESTIONS.length) { // Wait, logic above prevents this, but let's handle "Done" state here if needed
     // handled by isLast logic mostly, but let's do a summary view
     return (
        <div className="flex flex-col items-center justify-center h-full space-y-6">
            <h2 className="text-3xl font-bold text-white">Quiz Complete!</h2>
            <div className="text-6xl font-black text-cyan-400">{score} / {QUIZ_QUESTIONS.length}</div>
            <p className="text-slate-400">
                {score === 3 ? "Perfect Score! You are a Data Lake expert." : "Good effort! Review the tabs to get 100%."}
            </p>
            <button onClick={resetQuiz} className="px-6 py-2 bg-slate-700 rounded hover:bg-slate-600 text-white">Restart Quiz</button>
        </div>
     );
  }

  // Show result summary after last question answer
  if (isSubmitted && isLast) {
      return (
        <div className="flex flex-col items-center justify-center h-full space-y-6 animate-in fade-in">
             <div className="text-center mb-8">
                 <h2 className="text-2xl font-bold text-white mb-2">Final Results</h2>
                 <p className="text-slate-400">Here is how you did</p>
             </div>
             
             <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
                <div className="text-5xl font-black text-cyan-400 mb-4">
                    {selectedOption === currentQ.correctAnswer ? score + 1 : score} / {QUIZ_QUESTIONS.length}
                </div>
                <p className="text-slate-300">
                   {(selectedOption === currentQ.correctAnswer ? score + 1 : score) === 3 ? "Outstanding!" : "Keep learning!"}
                </p>
             </div>
             
             <button onClick={resetQuiz} className="mt-8 px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-bold shadow-lg shadow-cyan-500/20 transition-all">
                 Retake Quiz
             </button>
        </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto h-full flex flex-col justify-center">
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-slate-700 pb-4">
          <h2 className="text-xl font-bold text-cyan-400">Knowledge Check</h2>
          <span className="text-slate-500 text-sm">Question {currentQIndex + 1} of {QUIZ_QUESTIONS.length}</span>
        </div>

        <h3 className="text-xl text-white font-semibold mb-6">{currentQ.question}</h3>

        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correctAnswer;
            
            let btnClass = "w-full text-left p-4 rounded-lg border transition-all ";
            
            if (isSubmitted) {
              if (isCorrect) btnClass += "bg-green-900/40 border-green-500 text-green-100 ";
              else if (isSelected && !isCorrect) btnClass += "bg-red-900/40 border-red-500 text-red-100 ";
              else btnClass += "bg-slate-700/50 border-slate-700 text-slate-500 ";
            } else {
              if (isSelected) btnClass += "bg-cyan-900/40 border-cyan-500 text-cyan-100 ";
              else btnClass += "bg-slate-700/50 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500 ";
            }

            return (
              <button 
                key={idx} 
                disabled={isSubmitted}
                onClick={() => setSelectedOption(idx)}
                className={btnClass}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isSubmitted && isCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                  {isSubmitted && isSelected && !isCorrect && <AlertTriangle className="w-5 h-5 text-red-500" />}
                </div>
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700 animate-in fade-in">
            <p className="text-slate-300 text-sm"><span className="font-bold text-cyan-400">Explanation:</span> {currentQ.explanation}</p>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          {!isSubmitted ? (
            <button 
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold rounded-lg transition-colors"
            >
              Submit Answer
            </button>
          ) : (
             <button 
              onClick={handleNext}
              className="px-6 py-2 bg-slate-600 hover:bg-slate-500 text-white font-bold rounded-lg transition-colors"
            >
              {isLast ? "See Results" : "Next Question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TabQuiz;