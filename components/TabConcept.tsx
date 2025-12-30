import React, { useState } from 'react';
import { FileJson, Database, Waves, AlertTriangle, CheckCircle } from './Icons';

const TabConcept: React.FC = () => {
  const [dataState, setDataState] = useState<'IDLE' | 'DRAGGING' | 'SUCCESS_LAKE' | 'ERROR_WAREHOUSE'>('IDLE');
  const [message, setMessage] = useState("Drag the JSON payload to a destination!");

  const jsonPayload = `{"id": 101, "msg": "err", "new_field": "oops"}`;

  const handleDragStart = (e: React.DragEvent) => {
    setDataState('DRAGGING');
    e.dataTransfer.setData('text/plain', 'payload');
    setMessage("Dragging payload...");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Essential to allow dropping
  };

  const handleDropWarehouse = (e: React.DragEvent) => {
    e.preventDefault();
    setDataState('ERROR_WAREHOUSE');
    setMessage("Error: Schema Mismatch! 'new_field' invalid.");
    setTimeout(() => {
      setDataState('IDLE');
      setMessage("Try again. Or try the Lake.");
    }, 2500);
  };

  const handleDropLake = (e: React.DragEvent) => {
    e.preventDefault();
    setDataState('SUCCESS_LAKE');
    setMessage("Success! Data ingested raw. Structure applied later.");
    setTimeout(() => {
      setDataState('IDLE');
      setMessage("Ready for next payload.");
    }, 2500);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-2">Concept: The Lake vs. The Bottling Plant</h2>
        <p className="text-slate-300">
          A <strong>Data Warehouse</strong> is like a bottling plant. You must filter and purify water (data) <em>before</em> bottling it. If the water doesn't fit the bottle shape (schema), it is rejected.
        </p>
        <p className="text-slate-300 mt-2">
          A <strong>Data Lake</strong> is like a real lake. You dump all water in now—muddy, fresh, salt. You figure out how to filter it later when you need to drink it.
        </p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 items-stretch min-h-[400px]">
        {/* Source */}
        <div className="w-full md:w-1/3 bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-600 p-4 flex flex-col items-center justify-center relative">
          <h3 className="text-slate-400 font-semibold mb-4 uppercase tracking-widest">Data Source</h3>
          
          <div
            draggable
            onDragStart={handleDragStart}
            className={`cursor-move group relative z-10 transition-all duration-300 ${dataState === 'IDLE' || dataState === 'DRAGGING' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
          >
            <div className="bg-yellow-400 text-slate-900 p-4 rounded-lg shadow-yellow-400/20 shadow-xl w-48 font-mono text-sm">
              <div className="flex items-center gap-2 mb-2 border-b border-slate-900/10 pb-2">
                <FileJson className="w-5 h-5" />
                <span className="font-bold">messy_log.json</span>
              </div>
              <pre className="text-xs overflow-hidden">
                {jsonPayload}
              </pre>
            </div>
            <div className="absolute -bottom-8 left-0 right-0 text-center text-xs text-slate-500 animate-pulse">Drag Me</div>
          </div>
        </div>

        {/* Destinations */}
        <div className="w-full md:w-2/3 flex flex-col gap-4">
          <div className="text-center text-xl font-bold text-cyan-200 min-h-[2rem] transition-colors duration-300">
             {message}
          </div>

          <div className="flex-1 grid grid-cols-2 gap-4">
            
            {/* Warehouse Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDrop={handleDropWarehouse}
              className={`rounded-xl border-4 transition-all duration-300 flex flex-col items-center justify-center p-4 relative overflow-hidden
                ${dataState === 'ERROR_WAREHOUSE' ? 'border-red-500 bg-red-900/20' : 'border-slate-600 bg-slate-800 hover:border-slate-400'}
              `}
            >
              <Database className={`w-16 h-16 mb-4 ${dataState === 'ERROR_WAREHOUSE' ? 'text-red-500' : 'text-slate-400'}`} />
              <h4 className="text-lg font-bold text-slate-200">Data Warehouse</h4>
              <p className="text-xs text-center text-slate-500 mt-2">Strict Schema Gate</p>

              {dataState === 'ERROR_WAREHOUSE' && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-900/80 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
                   <div className="text-center">
                     <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-2" />
                     <p className="font-bold text-red-200 text-lg">REJECTED</p>
                     <p className="text-red-300 text-sm">Schema Mismatch</p>
                   </div>
                </div>
              )}
            </div>

            {/* Lake Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDrop={handleDropLake}
              className={`rounded-xl border-4 transition-all duration-300 flex flex-col items-center justify-center p-4 relative overflow-hidden
                ${dataState === 'SUCCESS_LAKE' ? 'border-cyan-500 bg-cyan-900/20' : 'border-slate-600 bg-slate-800 hover:border-cyan-500/50'}
              `}
            >
              <Waves className={`w-16 h-16 mb-4 ${dataState === 'SUCCESS_LAKE' ? 'text-cyan-400' : 'text-blue-400'}`} />
              <h4 className="text-lg font-bold text-slate-200">Data Lake</h4>
              <p className="text-xs text-center text-slate-500 mt-2">Open Funnel</p>

              {dataState === 'SUCCESS_LAKE' && (
                <div className="absolute inset-0 flex items-center justify-center bg-cyan-900/80 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
                   <div className="text-center">
                     <CheckCircle className="w-16 h-16 text-cyan-400 mx-auto mb-2" />
                     <p className="font-bold text-cyan-200 text-lg">ACCEPTED</p>
                     <p className="text-cyan-300 text-sm">Stored Raw</p>
                   </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TabConcept;