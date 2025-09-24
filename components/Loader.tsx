
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20"></div>
        <div className="absolute inset-2 rounded-full border-2 border-cyan-500/40 animate-ping"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-10 h-10 text-cyan-400 animate-pulse" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold text-cyan-300">Analyzing Signal...</p>
      <p className="text-sm">Please wait while the AI processes the data.</p>
    </div>
  );
};
