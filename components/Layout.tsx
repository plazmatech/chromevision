
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 flex flex-col">
      <header className="border-b border-zinc-800 bg-[#0f0f12] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">CV</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">ChromeVision</h1>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 -mt-1 font-semibold">Institutional Engine</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Dashboard</a>
            <a href="#" className="hover:text-white transition-colors">Strategy Guide</a>
            <a href="#" className="hover:text-white transition-colors">Academy</a>
          </nav>
          <div className="flex items-center gap-3">
             <div className="hidden sm:block text-right">
                <p className="text-[10px] text-zinc-500 font-mono">NODE_STATUS</p>
                <div className="flex items-center gap-1.5 justify-end">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                   <span className="text-[10px] font-mono text-emerald-400">ACTIVE</span>
                </div>
             </div>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-auto">
        {children}
      </main>
      <footer className="border-t border-zinc-900 py-4 px-6 text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} Chrome Traders. AI-Assisted Strategic Analysis. Not Financial Advice.
      </footer>
    </div>
  );
};
