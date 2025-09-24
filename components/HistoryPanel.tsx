import React from 'react';
import type { AnalysisResult } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface HistoryPanelProps {
  history: AnalysisResult[];
  onSelectItem: (id: string) => void;
  onClearHistory: () => void;
  currentAnalysisId?: string | null;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelectItem, onClearHistory, currentAnalysisId }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg flex flex-col h-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-cyan-300">Analysis History</h2>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors duration-200"
            aria-label="Clear analysis history"
          >
            <TrashIcon className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>
      <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-2">
        {history.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center text-slate-500">
            <p>No past analyses found.</p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className={`w-full text-left p-3 rounded-md transition-colors duration-200 border border-transparent ${
                currentAnalysisId === item.id 
                ? 'bg-cyan-600/20 border-cyan-500/50' 
                : 'hover:bg-slate-700/50'
              }`}
            >
              <p className="font-semibold text-slate-200 truncate">{item.signalType}</p>
              <p className="text-xs text-slate-400">
                {new Date(item.timestamp).toLocaleString()}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
