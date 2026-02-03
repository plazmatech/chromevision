
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { AnalysisView } from './components/AnalysisView';
import { analyzeChart } from './services/geminiService';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Unsupported format. Please upload a high-resolution chart capture.');
        return;
      }
      setError(null);
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    
    setIsAnalyzing(true);
    setError(null);
    setResult(null); // Clear previous result for fresh analysis feel
    
    try {
      const base64Data = image.split(',')[1];
      const textResponse = await analyzeChart(base64Data, mimeType);
      
      let bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL' = 'NEUTRAL';
      const lowercaseResponse = textResponse.toLowerCase();
      if (lowercaseResponse.includes('bullish')) bias = 'BULLISH';
      else if (lowercaseResponse.includes('bearish')) bias = 'BEARISH';

      const newResult: AnalysisResult = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        imageUrl: image,
        analysis: textResponse,
        marketStructure: 'Aligned',
        bias,
        zones: [],
      };

      setResult(newResult);
    } catch (err: any) {
      setError(err.message || 'The strategic engine encountered an unexpected exception.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tighter">
              Chrome <span className="text-blue-600">Vision</span>
            </h2>
            <p className="text-zinc-500 text-base lg:text-lg font-medium leading-relaxed">
              Feed the machine high-resolution chart data. Our neural layer extracts institutional intent, structure breaks, and liquidity draws.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <label className="relative cursor-pointer group">
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
                disabled={isAnalyzing}
              />
              <div className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-2xl text-sm font-bold transition-all flex items-center gap-3 shadow-xl">
                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                {image ? 'Replace Data' : 'Import Screenshot'}
              </div>
            </label>

            <button
              onClick={runAnalysis}
              disabled={!image || isAnalyzing}
              className={`px-8 py-3.5 rounded-2xl text-sm font-black transition-all flex items-center gap-3 shadow-2xl relative overflow-hidden group ${
                !image || isAnalyzing 
                ? 'bg-zinc-900 text-zinc-700 cursor-not-allowed border border-zinc-800' 
                : 'bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/20'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  EXECUTING...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  START ANALYSIS
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-8 bg-rose-500/5 border border-rose-500/20 p-5 rounded-2xl flex items-start gap-4 animate-in fade-in slide-in-from-top-2">
             <div className="w-10 h-10 bg-rose-500/10 rounded-full flex items-center justify-center shrink-0">
               <svg className="w-5 h-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
             </div>
             <div className="text-sm">
                <p className="text-rose-400 font-black uppercase tracking-widest mb-1">System Interrupt</p>
                <p className="text-rose-300/70 font-medium">{error}</p>
             </div>
          </div>
        )}

        <AnalysisView result={result} isLoading={isAnalyzing} />

        {!result && !isAnalyzing && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-zinc-900/20 border border-zinc-800/60 rounded-3xl space-y-5 transition-all hover:bg-zinc-900/40 hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 shadow-inner">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Dynamic BOS</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Detects Break of Structure events with volume-weighted confirmation, filtering out wicks and false expansion moves.
              </p>
            </div>
            <div className="p-8 bg-zinc-900/20 border border-zinc-800/60 rounded-3xl space-y-5 transition-all hover:bg-zinc-900/40 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 shadow-inner">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Key Level S/R</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Identifies critical support and resistance floors where orders cluster, spotting 'S/R Flip' setups in real-time.
              </p>
            </div>
            <div className="p-8 bg-zinc-900/20 border border-zinc-800/60 rounded-3xl space-y-5 transition-all hover:bg-zinc-900/40 hover:-translate-y-1">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 shadow-inner">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Chrome Precision</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Utilizes the proprietary Chrome Traders strategy logic to find high-probability displacement and fair value gap confluence.
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
      `}</style>
    </Layout>
  );
};

export default App;
