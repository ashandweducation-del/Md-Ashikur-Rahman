export interface AnalysisResult {
  id: string;
  timestamp: string;
  signalType: string;
  modulation: {
    type: string;
    confidence: number;
    description: string;
  };
  bandwidth: string;
  frequencyRange: string;
  potentialSources: string[];
  technicalExplanation: string;
}
