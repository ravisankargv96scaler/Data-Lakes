import React from 'react';
import { TabId } from '../types';
import { TABS } from '../constants';

interface TabNavigationProps {
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="flex overflow-x-auto py-4 gap-2 no-scrollbar border-b border-slate-700 bg-slate-800/50 backdrop-blur-md sticky top-0 z-50">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`
            whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all duration-300
            ${activeTab === tab.id 
              ? 'bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
              : 'text-slate-400 hover:text-white hover:bg-slate-700'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
};

export default TabNavigation;