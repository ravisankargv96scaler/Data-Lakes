import React, { useState } from 'react';
import { Server, HardDrive, Database } from './Icons';

const TabArchitecture: React.FC = () => {
  const [storageLevel, setStorageLevel] = useState(1);
  const [computeLevel, setComputeLevel] = useState(1);

  // Calculate costs (abstract units)
  const storageCost = storageLevel * 10;
  const computeCost = computeLevel * 150; 
  const totalCost = storageCost + computeCost;

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-2">Separation of Compute & Storage</h2>
        <p className="text-slate-300">
          In legacy warehouses, if you needed more disk space, you had to buy a bigger server (paying for CPU you didn't need). 
          In modern Lakes, <strong>Storage</strong> (S3/Azure Blob) is cheap and infinite. <strong>Compute</strong> (Spark/Presto) is expensive but transient. 
          You can scale them independently.
        </p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 min-h-[500px]">
        
        {/* Controls Side */}
        <div className="w-full md:w-1/3 bg-slate-900 border border-slate-700 p-6 rounded-xl flex flex-col justify-center space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-blue-300 flex items-center gap-2">
                <HardDrive className="w-4 h-4" /> Storage Volume
              </label>
              <span className="text-slate-400">{storageLevel * 100} TB</span>
            </div>
            <input 
              type="range" min="1" max="10" value={storageLevel}
              onChange={(e) => setStorageLevel(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="text-right text-xs text-green-400 mt-1">Cost: ${storageCost}/mo</div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-orange-300 flex items-center gap-2">
                <Server className="w-4 h-4" /> Compute Power
              </label>
              <span className="text-slate-400">{computeLevel} Clusters</span>
            </div>
            <input 
              type="range" min="0" max="10" value={computeLevel}
              onChange={(e) => setComputeLevel(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="text-right text-xs text-red-400 mt-1">Cost: ${computeCost}/mo</div>
          </div>

          <div className="pt-6 border-t border-slate-700">
            <div className="flex justify-between items-end">
              <span className="text-slate-400">Total Est. Cost</span>
              <span className="text-2xl font-bold text-white">${totalCost}</span>
            </div>
            <div className="text-xs text-slate-500 mt-2">
              {computeLevel === 0 ? "System Idle. Paying for storage only." : "Processing Active."}
            </div>
          </div>
        </div>

        {/* Visualization Side */}
        <div className="w-full md:w-2/3 bg-slate-950 rounded-xl border border-slate-800 relative overflow-hidden flex flex-col">
          
          {/* Top Layer: Compute */}
          <div className="flex-1 p-6 border-b border-dashed border-slate-700 relative transition-all duration-500 bg-orange-900/5">
            <div className="absolute top-2 left-2 text-xs uppercase font-bold text-orange-500/50">Compute Layer (Spark/Trino)</div>
            <div className="flex flex-wrap content-center justify-center gap-4 h-full">
              {Array.from({ length: computeLevel }).map((_, i) => (
                <div key={i} className="animate-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-slate-800 border-2 border-orange-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)] animate-pulse">
                    <Server className="text-orange-400 w-8 h-8" />
                  </div>
                </div>
              ))}
              {computeLevel === 0 && (
                <div className="text-slate-600 text-sm italic">No compute running. Zero cost here.</div>
              )}
            </div>
          </div>

          {/* Bottom Layer: Storage */}
          <div className="relative transition-all duration-700 bg-blue-900/10" style={{ height: `${20 + (storageLevel * 8)}%` }}>
             <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-slate-900 to-transparent opacity-50"></div>
             <div className="absolute top-2 left-2 text-xs uppercase font-bold text-blue-500/50">Storage Layer (S3)</div>
             
             {/* Water/Data Level Animation */}
             <div className="w-full h-full bg-blue-600/20 backdrop-blur-sm flex items-end justify-center pb-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="flex gap-2 flex-wrap justify-center p-4">
                  {Array.from({ length: storageLevel * 3 }).map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-blue-500/40 rounded-full animate-float" style={{ animationDelay: `${i * 0.2}s` }}></div>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TabArchitecture;