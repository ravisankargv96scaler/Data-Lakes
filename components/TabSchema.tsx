import React, { useState } from 'react';
import { Search, FileJson } from './Icons';

type LensType = 'NONE' | 'MARKETING' | 'ENGINEERING';

const TabSchema: React.FC = () => {
  const [activeLens, setActiveLens] = useState<LensType>('NONE');

  // Raw data simulated
  const rawData = [
    { id: 1, user: "u_1", action: "click", page: "/home", ts: 162000, region: "US" },
    { id: 2, user: "u_2", action: "view", page: "/pricing", ts: 162005, error: "404", region: "EU" },
    { id: 3, user: "u_1", action: "buy", amount: 99, ts: 162010, region: "US" },
    { id: 4, user: "u_3", action: "click", page: "/blog", ts: 162015, region: "APAC" },
  ];

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-2">Schema-on-Read vs. Write</h2>
        <p className="text-slate-300">
          In a Lake, the data sits on disk as raw blobs (JSON, CSV, Parquet). It doesn't look like a table yet. 
          When you want to query it, you apply a <strong>Schema-on-Read</strong> "lens". 
          This means different teams can view the <em>same</em> raw data differently without modifying the original file.
        </p>
      </div>

      <div className="flex justify-center space-x-4">
        <button 
          onClick={() => setActiveLens('NONE')}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${activeLens === 'NONE' ? 'bg-slate-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
        >
          No Lens (Raw Storage)
        </button>
        <button 
          onClick={() => setActiveLens('MARKETING')}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${activeLens === 'MARKETING' ? 'bg-green-600 text-white shadow-[0_0_15px_rgba(22,163,74,0.5)]' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
        >
          Marketing Lens
        </button>
        <button 
          onClick={() => setActiveLens('ENGINEERING')}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${activeLens === 'ENGINEERING' ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
        >
          Engineering Lens
        </button>
      </div>

      <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 relative overflow-hidden p-8 flex items-center justify-center min-h-[400px]">
        
        {/* The Lens Overlay Effect */}
        <div className={`transition-all duration-700 absolute inset-0 pointer-events-none border-4 z-20
          ${activeLens === 'NONE' ? 'border-transparent' : ''}
          ${activeLens === 'MARKETING' ? 'border-green-500/30 bg-green-500/5' : ''}
          ${activeLens === 'ENGINEERING' ? 'border-purple-500/30 bg-purple-500/5' : ''}
        `}>
           {activeLens !== 'NONE' && (
             <div className="absolute top-4 right-4 flex items-center text-white bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-md border border-slate-600">
               <Search className="w-4 h-4 mr-2" />
               <span className="text-sm">Applying Schema: {activeLens === 'MARKETING' ? 'SELECT user, action, amount' : 'SELECT ts, error, page'}</span>
             </div>
           )}
        </div>

        {/* Data Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl relative z-10">
          {rawData.map((item, idx) => (
            <div key={item.id} className="relative group perspective-1000">
              <div className={`transition-all duration-500 transform-style-3d 
                 ${activeLens !== 'NONE' ? 'rotate-x-0' : ''}
              `}>
                
                {/* The Visual Representation */}
                <div className={`
                  p-4 rounded-lg shadow-xl border transition-all duration-500
                  ${activeLens === 'NONE' ? 'bg-slate-800 border-slate-600 scale-95' : ''}
                  ${activeLens === 'MARKETING' ? 'bg-green-900/40 border-green-500 scale-100 translate-y-0' : ''}
                  ${activeLens === 'ENGINEERING' ? 'bg-purple-900/40 border-purple-500 scale-100 translate-y-0' : ''}
                `}>
                  
                  {activeLens === 'NONE' && (
                    <div className="font-mono text-xs text-slate-400 break-all flex items-start gap-2">
                       <FileJson className="w-8 h-8 flex-shrink-0 text-slate-600" />
                       {JSON.stringify(item)}
                    </div>
                  )}

                  {activeLens === 'MARKETING' && (
                    <div className="text-sm">
                       <div className="text-green-400 text-xs font-bold uppercase mb-1">User Activity Table</div>
                       <div className="flex justify-between border-b border-green-500/30 pb-1 mb-1">
                         <span>User: {item.user}</span>
                         <span>Region: {item.region}</span>
                       </div>
                       <div className="flex justify-between items-center">
                          <span className="text-slate-300">Action: {item.action}</span>
                          {item.amount && <span className="bg-green-500 text-black px-2 rounded-full font-bold">${item.amount}</span>}
                       </div>
                    </div>
                  )}

                  {activeLens === 'ENGINEERING' && (
                    <div className="text-sm">
                       <div className="text-purple-400 text-xs font-bold uppercase mb-1">System Logs View</div>
                       <div className="font-mono text-xs text-slate-400 mb-2">TS: {item.ts}</div>
                       <div className="flex items-center gap-2">
                         <span className="bg-slate-700 px-2 py-1 rounded">Page: {item.page || 'N/A'}</span>
                         {item.error ? (
                           <span className="bg-red-500 text-white px-2 py-1 rounded font-bold animate-pulse">ERR: {item.error}</span>
                         ) : (
                           <span className="text-green-500 text-xs">OK</span>
                         )}
                       </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabSchema;