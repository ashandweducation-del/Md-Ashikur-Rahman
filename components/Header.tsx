
import React from 'react';

const SignalWaveIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h3l3-9 4 18 3-9h3" />
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-4">
        <SignalWaveIcon className="w-8 h-8 text-cyan-400" />
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wider">MaRF AI</h1>
          <p className="text-sm text-slate-400">Modulation-aware Radio Frequency Analysis</p>
        </div>
      </div>
    </header>
  );
};
