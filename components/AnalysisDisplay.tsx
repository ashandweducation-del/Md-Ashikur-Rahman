
import React from 'react';
import type { AnalysisResult } from '../types';
import { Loader } from './Loader';
import { DownloadIcon } from './icons/DownloadIcon';

interface AnalysisDisplayProps {
  isLoading: boolean;
  result: AnalysisResult | null;
  error: string | null;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-slate-800/50 p-4 rounded-lg">
        <h3 className="text-sm font-semibold text-cyan-300 mb-2 uppercase tracking-wider">{title}</h3>
        {children}
    </div>
);

const ProgressBar: React.FC<{ value: number }> = ({ value }) => {
    const percentage = Math.round(value * 100);
    return (
        <div className="w-full bg-slate-700 rounded-full h-2.5">
            <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
    );
};

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ isLoading, result, error }) => {
  const handleDownload = () => {
    if (!result) return;

    const reportContent = `
MaRF AI - Signal Analysis Report
==================================
Analysis Date: ${new Date(result.timestamp).toLocaleString()}
Analysis ID:   ${result.id}

---

SIGNAL CLASSIFICATION
---------------------
Type: ${result.signalType}

---

MODULATION DETAILS
------------------
Type:         ${result.modulation.type}
Confidence:   ${(result.modulation.confidence * 100).toFixed(0)}%
Description:  ${result.modulation.description}

---

SIGNAL CHARACTERISTICS
----------------------
Bandwidth:       ${result.bandwidth}
Frequency Range: ${result.frequencyRange}

---

POTENTIAL SOURCES
-----------------
${result.potentialSources.map(source => `- ${source}`).join('\n')}

---

TECHNICAL EXPLANATION
---------------------
${result.technicalExplanation}
    `;

    const blob = new Blob([reportContent.trim()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `marf-ai-analysis-${result.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
    
  if (isLoading) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg flex-grow flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-800/50 border border-red-500/50 rounded-lg p-6 shadow-lg flex-grow flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-semibold text-red-400 mb-2">Analysis Failed</h2>
        <p className="text-slate-400">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg flex-grow flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 text-slate-600 mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5m0 16.5v-1.5m3.75-12H21m-3.75 0h-1.5m-6.75 0h-1.5m0 0H8.25m3.75 0h1.5m-6.75 0h1.5m6.75-3.75H21m-3.75 0h-1.5m-6.75 0h-1.5m0 0H8.25m3.75 0h1.5m-6.75 0h1.5m6.75 15H21m-3.75 0h-1.5m-6.75 0h-1.5m0 0H8.25m3.75 0h1.5m-6.75 0h1.5" />
            </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-300">Awaiting Analysis</h2>
        <p className="text-slate-500 max-w-sm">
          Enter a signal description, optionally upload a spectrogram, and click "Analyze Signal" to begin.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg flex-grow flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">{result.signalType}</h2>
          <p className="text-sm text-slate-400">Analysis from {new Date(result.timestamp).toLocaleString()}</p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-200 bg-slate-700/50 px-3 py-2 rounded-md hover:bg-slate-700"
          aria-label="Export analysis as a text file"
        >
          <DownloadIcon className="w-4 h-4" />
          Export Report
        </button>
      </div>
      <div className="flex-grow overflow-y-auto space-y-4 pr-2 -mr-2">
        <InfoCard title="Modulation Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div>
                    <p className="text-lg font-semibold text-slate-100">{result.modulation.type}</p>
                    <p className="text-sm text-slate-400">{result.modulation.description}</p>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-300">Confidence</span>
                        <span className="text-sm font-bold text-cyan-400">{`${(result.modulation.confidence * 100).toFixed(0)}%`}</span>
                    </div>
                    <ProgressBar value={result.modulation.confidence} />
                </div>
            </div>
        </InfoCard>

        <InfoCard title="Signal Characteristics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-slate-400">Bandwidth</p>
                    <p className="text-md font-semibold text-slate-100">{result.bandwidth}</p>
                </div>
                 <div>
                    <p className="text-xs text-slate-400">Frequency Range</p>
                    <p className="text-md font-semibold text-slate-100">{result.frequencyRange}</p>
                </div>
            </div>
        </InfoCard>
        
        <InfoCard title="Potential Sources">
            <ul className="flex flex-wrap gap-2">
                {result.potentialSources.map((source, index) => (
                    <li key={index} className="bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full">
                        {source}
                    </li>
                ))}
            </ul>
        </InfoCard>

         <InfoCard title="Technical Explanation">
            <p className="text-slate-300 whitespace-pre-wrap">{result.technicalExplanation}</p>
        </InfoCard>
      </div>
    </div>
  );
};
