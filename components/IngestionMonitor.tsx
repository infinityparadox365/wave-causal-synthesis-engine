
import React from 'react';
import { IngestionSignal } from '../types';

interface Props {
  signals: IngestionSignal[];
}

const IngestionMonitor: React.FC<Props> = ({ signals }) => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-light italic tracking-tight gradient-text">Omni-Ingestion Monitor</h2>
        <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mt-2">Heterogeneous Source Normalization Layer</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {signals.map((signal, i) => (
          <div key={i} className="glass p-10 rounded-[3.5rem] border border-white/5 hover:border-cyan-500/20 transition-all group relative overflow-hidden">
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyan-500/40 transition-all">
                  <span className="text-2xl">{getSourceEmoji(signal.source)}</span>
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-widest uppercase text-xs">{signal.source}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      signal.status === 'SYNCED' ? 'border-cyan-500/40 text-cyan-400' : 'border-red-500/40 text-red-400'
                    }`}>
                      {signal.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-gray-600 font-mono uppercase tracking-tighter">Volume</div>
                <div className="text-lg font-mono text-white tracking-tighter">{signal.volume}</div>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] text-gray-500 uppercase font-mono">Sentiment Polarity</span>
                  <span className={`text-[9px] font-mono ${signal.sentiment > 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                    {(signal.sentiment * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${signal.sentiment > 0 ? 'bg-cyan-500' : 'bg-rose-500'}`} 
                    style={{ width: `${Math.abs(signal.sentiment) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <span className="text-[9px] text-gray-600 uppercase font-mono">Relevance Weight</span>
                <span className="text-[9px] text-white font-mono">{Math.round(signal.relevance * 100)}%</span>
              </div>
            </div>
            
            <div className="absolute bottom-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
               <div className="text-[60px] font-mono font-bold tracking-tighter vertical-text select-none uppercase">{signal.source}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="glass p-12 rounded-[4rem] border border-white/5 mt-16 text-center">
         <h4 className="text-[10px] font-mono text-gray-600 mb-4 uppercase tracking-[0.8em]">Normalization Metrics</h4>
         <div className="flex justify-center gap-20">
            <div className="space-y-2">
               <div className="text-4xl font-bold font-mono text-cyan-400">99.8%</div>
               <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Bot Filter Accuracy</div>
            </div>
            <div className="space-y-2">
               <div className="text-4xl font-bold font-mono text-purple-400">0.4ms</div>
               <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Cross-Source Jitter</div>
            </div>
            <div className="space-y-2">
               <div className="text-4xl font-bold font-mono text-indigo-400">140k/s</div>
               <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Ingestion Throughput</div>
            </div>
         </div>
      </div>
    </div>
  );
};

const getSourceEmoji = (source: string) => {
  const s = source.toLowerCase();
  if (s.includes('twitter') || s.includes('x')) return '✖️';
  if (s.includes('reddit')) return '🔴';
  if (s.includes('tiktok')) return '🎵';
  if (s.includes('news')) return '📰';
  if (s.includes('market') || s.includes('crypto')) return '📈';
  if (s.includes('github')) return '🐙';
  if (s.includes('discord')) return '👾';
  return '📡';
};

export default IngestionMonitor;
