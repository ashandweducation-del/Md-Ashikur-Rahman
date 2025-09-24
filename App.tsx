import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { SignalInput } from './components/SignalInput';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { analyzeSignal } from './services/geminiService';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('marf-ai-history');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
      // If parsing fails, clear the corrupted data
      localStorage.removeItem('marf-ai-history');
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('marf-ai-history', JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save history to localStorage", e);
    }
  }, [history]);

  const handleAnalysis = useCallback(async (signalDescription: string, image: { data: string; mimeType: string } | null) => {
    setIsLoading(true);
    setAnalysisResult(null);
    setError(null);

    try {
      const resultData = await analyzeSignal(signalDescription, image);
      const newResult: AnalysisResult = {
        ...resultData,
        id: new Date().toISOString() + Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString(),
      };
      setAnalysisResult(newResult);
      setHistory(prevHistory => [newResult, ...prevHistory]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectHistoryItem = useCallback((id: string) => {
    const selectedItem = history.find(item => item.id === id);
    if (selectedItem) {
      setIsLoading(false);
      setError(null);
      setAnalysisResult(selectedItem);
    }
  }, [history]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    setAnalysisResult(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
          <SignalInput onAnalyze={handleAnalysis} isLoading={isLoading} />
          <HistoryPanel
            history={history}
            onSelectItem={handleSelectHistoryItem}
            onClearHistory={handleClearHistory}
            currentAnalysisId={analysisResult?.id}
          />
        </div>
        <div className="flex flex-col">
          <AnalysisDisplay 
            isLoading={isLoading} 
            result={analysisResult} 
            error={error} 
          />
        </div>
      </main>
       <footer className="text-center p-4 text-slate-500 text-sm">
        <p>MaRF AI &copy; 2024. For research and educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
