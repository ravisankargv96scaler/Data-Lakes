import React, { useState } from 'react';
import { USE_CASES } from '../constants';
import { Database, Waves, CheckCircle, AlertTriangle, BrainCircuit } from './Icons';
import { UseCaseScenario } from '../types';

const TabUseCases: React.FC = () => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [feedback, setFeedback] = useState<'NONE' | 'CORRECT' | 'WRONG'>('NONE');
  const [completed, setCompleted] = useState(false);

  const currentCard: UseCaseScenario | undefined = USE_CASES[activeCardIndex];

  const handleChoice = (zone: 'LAKE' | 'WAREHOUSE') => {
    if (!currentCard) return;

    if (currentCard.correctZone === zone) {
      setFeedback('CORRECT');
      setTimeout(() => {
        setFeedback('NONE');
        if (activeCardIndex + 1 < USE_CASES.length) {
          setActiveCardIndex(prev => prev + 1);
        } else {
          setCompleted(true);
        }
      }, 1500);
    } else {
      setFeedback('WRONG');
      setTimeout(() => setFeedback('NONE'), 1500);
    }
  };

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-in zoom-in">
        <BrainCircuit className="w-24 h-24 text-cyan-400" />
        <h2 className="text-3xl font-bold text-white">Architect Certified!</h2>
        <p className="text-slate-300 max-w-md">You clearly understand when to use a Lake (flexibility/scale) vs. a Warehouse (structure/reliability).</p>
        <button 
          onClick={() => { setActiveCardIndex(0); setCompleted(false); }}
          className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold text-white transition-colors"
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-cyan-400">The Architect's Sorting Game</h2>
        <p className="text-slate-400">Where does this workload belong?</p>
        <div className="mt-2 text-sm text-slate-500">Scenario {activeCardIndex + 1} of {USE_CASES.length}</div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        
        {/* Card Stack */}
        <div className="relative w-full max-w-md h-64 mb-12 perspective-1000">
          {currentCard && (
            <div className={`
              absolute inset-0 bg-white text-slate-900 p-8 rounded-xl shadow-2xl flex flex-col items-center justify-center text-center
              transition-all duration-500
              ${feedback === 'CORRECT' ? 'translate-y-[-50px] opacity-0 scale-90' : ''}
              ${feedback === 'WRONG' ? 'animate-bounce border-4 border-red-500' : ''}
            `}>
              <p className="text-lg font-bold mb-4">{currentCard.text}</p>
              
              {feedback === 'WRONG' && (
                <div className="text-red-600 font-bold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Incorrect
                </div>
              )}
               {feedback === 'CORRECT' && (
                <div className="text-green-600 font-bold flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Correct!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drop Zones / Buttons */}
        <div className="w-full grid grid-cols-2 gap-8 max-w-4xl">
          <button
            onClick={() => handleChoice('LAKE')}
            className="group relative h-48 rounded-xl border-4 border-slate-700 hover:border-cyan-500 bg-slate-800 flex flex-col items-center justify-center transition-all hover:bg-slate-800/50"
          >
            <Waves className="w-16 h-16 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold text-cyan-200">Data Lake</span>
            <span className="text-xs text-slate-500 mt-2">Raw, ML, Unstructured</span>
          </button>

          <button
            onClick={() => handleChoice('WAREHOUSE')}
            className="group relative h-48 rounded-xl border-4 border-slate-700 hover:border-purple-500 bg-slate-800 flex flex-col items-center justify-center transition-all hover:bg-slate-800/50"
          >
            <Database className="w-16 h-16 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold text-purple-200">Data Warehouse</span>
            <span className="text-xs text-slate-500 mt-2">Structured, BI, Reporting</span>
          </button>
        </div>

        {/* Feedback Text Area */}
        <div className="h-16 mt-4 text-center">
          {feedback === 'CORRECT' && currentCard && (
            <div className="text-green-400 text-sm max-w-xl mx-auto animate-in fade-in">
              {currentCard.explanation}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TabUseCases;