import React, { useState } from 'react';
import { TabId } from './types';
import TabNavigation from './components/TabNavigation';
import TabConcept from './components/TabConcept';
import TabSchema from './components/TabSchema';
import TabArchitecture from './components/TabArchitecture';
import TabSwamp from './components/TabSwamp';
import TabUseCases from './components/TabUseCases';
import TabQuiz from './components/TabQuiz';
import { Waves } from './components/Icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.CONCEPT);

  const renderContent = () => {
    switch (activeTab) {
      case TabId.CONCEPT: return <TabConcept />;
      case TabId.SCHEMA: return <TabSchema />;
      case TabId.ARCHITECTURE: return <TabArchitecture />;
      case TabId.SWAMP: return <TabSwamp />;
      case TabId.USE_CASES: return <TabUseCases />;
      case TabId.QUIZ: return <TabQuiz />;
      default: return <TabConcept />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 p-6 flex items-center justify-between shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <div className="flex items-center gap-3 relative z-10">
          <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-lg shadow-lg">
            <Waves className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-400">
              Deep Dive
            </h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Interactive Data Lake Guide</p>
          </div>
        </div>
        <div className="hidden md:block text-xs text-slate-600">
          v1.0 • React • Tailwind
        </div>
      </header>

      {/* Navigation */}
      <div className="container mx-auto px-4 sm:px-6">
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 sm:px-6 py-8">
        <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4 md:p-8 h-full min-h-[600px] shadow-2xl relative overflow-hidden">
          {/* Subtle animated background blob */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 h-full">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 py-6 text-center text-slate-600 text-sm border-t border-slate-800">
        <p>© 2023 Educational Data Systems. Built for learning.</p>
      </footer>
    </div>
  );
};

export default App;