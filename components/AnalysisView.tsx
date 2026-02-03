
import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisViewProps {
  result: AnalysisResult | null;
  isLoading: boolean;
}

// Using high-quality stylized sentiment icons that match the "Chrome Vision" professional aesthetic
const BullSentimentImage = () => (
  <div className="relative w-14 h-14 flex items-center justify-center">
    <img 
      src="https://img.icons8.com/fluency/96/bull.png" 
      alt="Bullish Sentiment" 
      className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
    />
  </div>
);

const BearSentimentImage = () => (
  <div className="relative w-14 h-14 flex items-center justify-center">
    <img 
      src="https://img.icons8.com/fluency/96/bear.png" 
      alt="Bearish Sentiment" 
      className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]"
    />
  </div>
);

export const AnalysisView: React.FC<AnalysisViewProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-[#0f0f12] border border-blue-500/20 rounded-2xl p-12 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group shadow-[0_0_50px_-12px_rgba(59,130,246,0.2)]">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-500/10 border-t-blue-500 rounded-full animate-spin mb-8"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-10 h-10 border-4 border-blue-400/20 border-b-blue-400 rounded-full animate-spin-slow"></div>
          </div>
        </div>
        <div className="text-center space-y-4 relative z-10">
          <h3 className="text-2xl font-bold text-white tracking-tight">Deciphering Market Structure</h3>
          <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
            Our strategic engine is currently mapping institutional footprints, identifying key breaks, and calculating risk-to-reward parameters.
          </p>
          <div className="flex items-center justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-[#0f0f12] border border-zinc-800/50 rounded-2xl p-12 flex flex-col items-center justify-center min-h-[500px] border-dashed group transition-all hover:border-zinc-700/50 shadow-inner">
        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-xl">
          <svg className="w-10 h-10 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-zinc-400 mb-2">Awaiting Intelligence Feed</h3>
        <p className="text-zinc-600 text-sm max-w-xs text-center">Inject a chart screenshot to start the Chrome Traders structural analysis.</p>
      </div>
    );
  }

  const isBullish = result.bias.toUpperCase() === 'BULLISH';
  const isBearish = result.bias.toUpperCase() === 'BEARISH';

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Enhanced Sentiment Bubble with Stylized Icons */}
      <div className="flex justify-center">
        <div className={`
          relative px-14 py-6 rounded-full border-2 font-black text-4xl tracking-[0.25em] uppercase
          flex items-center gap-8 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden
          ${isBullish ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-emerald-500/20' : 
            isBearish ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-rose-500/20' : 
            'bg-zinc-500/10 border-zinc-500/40 text-zinc-400 shadow-zinc-500/20'}
        `}>
          <div className="absolute inset-0 backdrop-blur-xl -z-10"></div>
          <div className={`absolute -inset-1 blur-3xl opacity-20 animate-pulse -z-20
            ${isBullish ? 'bg-emerald-500' : isBearish ? 'bg-rose-500' : 'bg-zinc-500'}`}></div>

          <div className="relative shrink-0 scale-110">
            {isBullish ? <BullSentimentImage /> : isBearish ? <BearSentimentImage /> : (
              <div className="w-14 h-14 bg-zinc-800 rounded-full flex items-center justify-center">
                 <svg className="w-8 h-8 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14" />
                 </svg>
              </div>
            )}
          </div>
          <span className="relative z-10 drop-shadow-lg">{result.bias}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-[#111114] border border-zinc-800/60 rounded-2xl overflow-hidden shadow-2xl group relative">
            <div className="p-4 border-b border-zinc-800/60 bg-zinc-900/30 flex justify-between items-center backdrop-blur-sm">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                  <span className="text-[11px] font-mono font-medium text-zinc-400 tracking-wider">SECURE_ASSET_VT_STREAM</span>
               </div>
               <span className="text-[10px] font-mono text-blue-500/80 uppercase">Node: 0x82...fA1</span>
            </div>
            <div className="relative">
              <img src={result.imageUrl} alt="Analyzed Chart" className="w-full object-contain max-h-[600px] transition-transform duration-700 group-hover:scale-[1.01]" />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-blue-500/[0.02] to-transparent bg-[length:100%_4px] animate-scanline"></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl backdrop-blur-sm group hover:border-blue-500/30 transition-colors">
               <p className="text-[10px] font-mono text-zinc-500 mb-2 uppercase tracking-widest">Confidence Index</p>
               <div className="flex items-center justify-between gap-4">
                  <span className="text-2xl font-bold text-white tabular-nums">84.2</span>
                  <div className="flex-1 h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: '84.2%' }}></div>
                  </div>
               </div>
            </div>
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl backdrop-blur-sm group hover:border-emerald-500/30 transition-colors text-center">
               <p className="text-[10px] font-mono text-zinc-500 mb-2 uppercase tracking-widest">Confluence</p>
               <div className="text-xl font-bold text-emerald-400 font-mono tracking-tighter">OPTIMAL</div>
            </div>
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl backdrop-blur-sm group hover:border-zinc-500/30 transition-colors text-right">
               <p className="text-[10px] font-mono text-zinc-500 mb-2 uppercase tracking-widest">Structure</p>
               <div className="text-xl font-bold text-zinc-300 font-mono tracking-tighter uppercase">{result.marketStructure}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col">
          <div className="bg-[#111114] border border-zinc-800/60 rounded-2xl shadow-2xl flex flex-col h-full overflow-hidden">
            <div className="p-5 border-b border-zinc-800/60 flex items-center justify-between bg-zinc-900/20 backdrop-blur-md">
              <h2 className="font-bold text-white text-base flex items-center gap-3">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500/40"></span>
                </div>
                NEURAL_ANALYST_OUTPUT
              </h2>
            </div>
            
            <div className="p-8 overflow-y-auto max-h-[700px] scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
               <div className="space-y-6">
                  {result.analysis.split('\n').map((line, idx) => {
                    if (line.trim() === '') return null;
                    if (line.startsWith('# ')) {
                      return <h1 key={idx} className="text-2xl font-black text-white tracking-tight border-b border-zinc-800/80 pb-3 mb-6">{line.replace('# ', '')}</h1>;
                    }
                    if (line.startsWith('## ')) {
                      return (
                        <h2 key={idx} className="flex items-center gap-3 text-sm font-black text-blue-500 uppercase tracking-[0.2em] mt-8 mb-4">
                          <span className="w-1 h-4 bg-blue-600 rounded-full"></span>
                          {line.replace('## ', '')}
                        </h2>
                      );
                    }
                    if (line.startsWith('- ')) {
                      const [label, content] = line.replace('- ', '').split(': ');
                      return (
                        <div key={idx} className="flex gap-4 group/item">
                          <span className="text-blue-600/60 font-mono text-xs mt-1">»</span>
                          <div className="space-y-1">
                            {content ? (
                              <>
                                <span className="text-[11px] font-black text-zinc-500 uppercase tracking-widest block">{label}</span>
                                <p className="text-sm text-zinc-300 leading-relaxed group-hover/item:text-white transition-colors">{content}</p>
                              </>
                            ) : (
                              <p className="text-sm text-zinc-300 leading-relaxed group-hover/item:text-white transition-colors">{label}</p>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return <p key={idx} className="text-sm text-zinc-400 leading-relaxed font-medium">{line}</p>;
                  })}
               </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanline {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
