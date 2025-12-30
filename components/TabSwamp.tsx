import React, { useState, useEffect } from 'react';
import { Search, Database, AlertTriangle } from './Icons';

const TabSwamp: React.FC = () => {
  const [mode, setMode] = useState<'MANAGED' | 'SWAMP'>('MANAGED');
  const [searchStatus, setSearchStatus] = useState<'IDLE' | 'SEARCHING' | 'FOUND' | 'LOST'>('IDLE');

  const handleSearch = () => {
    setSearchStatus('SEARCHING');
    setTimeout(() => {
      setSearchStatus(mode === 'MANAGED' ? 'FOUND' : 'LOST');
    }, 2000);
  };

  useEffect(() => {
    setSearchStatus('IDLE');
  }, [mode]);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-2">The Diver's Dilemma: Lake vs. Swamp</h2>
        <p className="text-slate-300">
          Without metadata, catalogs (like Hive/Glue), and governance, a Data Lake becomes a <strong>Data Swamp</strong>. 
          Data is there, but nobody can find it.
        </p>
      </div>

      <div className="flex justify-center space-x-8 mb-4">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="radio" 
            name="swamp_mode" 
            checked={mode === 'MANAGED'} 
            onChange={() => setMode('MANAGED')}
            className="hidden" 
          />
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${mode === 'MANAGED' ? 'border-cyan-400 bg-cyan-400' : 'border-slate-500'}`}>
            {mode === 'MANAGED' && <div className="w-2 h-2 bg-black rounded-full" />}
          </div>
          <span className={`text-lg font-bold ${mode === 'MANAGED' ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`}>Managed Lake</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="radio" 
            name="swamp_mode" 
            checked={mode === 'SWAMP'} 
            onChange={() => setMode('SWAMP')}
            className="hidden" 
          />
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${mode === 'SWAMP' ? 'border-green-600 bg-green-600' : 'border-slate-500'}`}>
            {mode === 'SWAMP' && <div className="w-2 h-2 bg-black rounded-full" />}
          </div>
          <span className={`text-lg font-bold ${mode === 'SWAMP' ? 'text-green-600' : 'text-slate-500 group-hover:text-slate-300'}`}>The Swamp</span>
        </label>
      </div>

      <div className="flex-1 relative rounded-xl overflow-hidden border-2 transition-colors duration-1000 min-h-[400px]
         ${mode === 'MANAGED' ? 'bg-cyan-900/20 border-cyan-800' : 'bg-[#1a2e1a] border-green-900'}">
        
        {/* Search Bar */}
        <div className="absolute top-6 left-0 right-0 flex justify-center z-20">
          <div className="flex gap-2">
            <input disabled type="text" value="SELECT * FROM sales_q3" className="bg-slate-900 text-slate-300 px-4 py-2 rounded-l-lg border border-slate-700 w-64" />
            <button 
              onClick={handleSearch}
              disabled={searchStatus === 'SEARCHING'}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-r-lg font-bold disabled:opacity-50"
            >
              {searchStatus === 'SEARCHING' ? 'Diving...' : 'Dive'}
            </button>
          </div>
        </div>

        {/* Feedback Overlay */}
        {searchStatus === 'FOUND' && (
          <div className="absolute inset-0 bg-cyan-900/80 z-30 flex items-center justify-center animate-in fade-in">
            <div className="bg-slate-900 p-6 rounded-xl border border-cyan-500 text-center shadow-2xl">
              <Database className="w-12 h-12 text-cyan-400 mx-auto mb-2" />
              <h3 className="text-xl font-bold text-white">Data Found!</h3>
              <p className="text-cyan-300">Metadata pointed straight to the file location.</p>
              <button onClick={() => setSearchStatus('IDLE')} className="mt-4 text-sm underline text-slate-400">Reset</button>
            </div>
          </div>
        )}

        {searchStatus === 'LOST' && (
          <div className="absolute inset-0 bg-green-900/90 z-30 flex items-center justify-center animate-in fade-in">
             <div className="bg-slate-900 p-6 rounded-xl border border-red-500 text-center shadow-2xl">
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-2" />
              <h3 className="text-xl font-bold text-white">Timeout!</h3>
              <p className="text-red-300">Diver got lost in the swamp of unlabelled files.</p>
              <button onClick={() => setSearchStatus('IDLE')} className="mt-4 text-sm underline text-slate-400">Reset</button>
            </div>
          </div>
        )}

        {/* Visual Environment */}
        <div className="absolute inset-0 z-10 p-12 mt-12 grid grid-cols-4 grid-rows-3 gap-4">
          {/* Managed Lake Layout */}
          {mode === 'MANAGED' && Array.from({ length: 12 }).map((_, i) => (
             <div key={i} className={`rounded border border-cyan-700/50 bg-cyan-500/10 flex items-center justify-center transition-all
               ${searchStatus === 'SEARCHING' && i === 6 ? 'scale-110 shadow-[0_0_20px_cyan]' : ''}
             `}>
               {i === 6 ? (
                 <div className="text-center">
                   <Database className="w-8 h-8 text-cyan-300 mx-auto" />
                   <span className="text-[10px] text-cyan-200 block bg-cyan-900/50 px-1 mt-1 rounded">Sales_Q3</span>
                 </div>
               ) : (
                 <div className="w-8 h-8 bg-cyan-800/20 rounded-full"></div>
               )}
             </div>
          ))}

          {/* Swamp Layout */}
          {mode === 'SWAMP' && Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="absolute transition-all duration-1000" style={{
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 60 + 20}%`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}>
               <div className="w-8 h-8 bg-green-800/40 rounded opacity-50 flex items-center justify-center">
                 <span className="text-[8px] text-green-900">?</span>
               </div>
            </div>
          ))}

          {/* Diver Animation */}
          <div className={`absolute w-12 h-12 bg-white rounded-full shadow-[0_0_15px_white] flex items-center justify-center text-xl transition-all duration-[2000ms] z-20
            ${searchStatus === 'IDLE' ? 'top-4 left-4 opacity-50' : ''}
            ${searchStatus === 'SEARCHING' && mode === 'MANAGED' ? 'top-[55%] left-[65%]' : ''}
            ${searchStatus === 'SEARCHING' && mode === 'SWAMP' ? 'top-[60%] left-[40%] animate-spin' : ''}
          `}>
            🤿
          </div>

        </div>

      </div>
    </div>
  );
};

export default TabSwamp;