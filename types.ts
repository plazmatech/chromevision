
export interface AnalysisResult {
  id: string;
  timestamp: number;
  imageUrl: string;
  analysis: string;
  marketStructure: string;
  bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  zones: string[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  previewUrl: string;
  summary: string;
}
