
import React from 'react';
import { BlackBoxProbe, SentimentArbitrage } from '../types';

interface Props {
  probes: BlackBoxProbe[];
  arbitrage: SentimentArbitrage;
}

const BlackBoxProber: React.FC<Props> = ({ probes, arbitrage }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-light italic tracking-tight gradient-text">Black-Box Probe & Arbitrage</h2>
        <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mt-2">Divergence Analysis V13.0</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-2 space-y-10">
          <div className="glass p-12 rounded-[3.5rem] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <span className="text-[60px] font-mono font-bold tracking-tighter vertical-text">PROBE</span>
            </div>
            <h3 className="text-[11px] font-mono text-cyan-500 mb-10 uppercase tracking-[0.6em]">Causal Gap Detection</h3>
            <div className="space-y-8">
              {probes.map((probe, i) => (
                <div key={i} className="flex gap-8 group items-start border-l border-white/5 pl-8 hover:border-cyan-500/40 transition-all p-6 bg-white/2 rounded-3xl">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center text-cyan-400 font-mono text-xs group-hover:bg-cyan-500 group-hover:text-black transition-all shadow-xl">
                    {Math.round(probe.probabilityOfImpact * 100)}%
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">{probe.gap}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4 italic">"{probe.causalLink}"</p>
                    <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl inline-block text-[10px] text-red-400 font-mono uppercase">
                      Hidden Risk: {probe.hiddenRisk}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="glass p-10 rounded-[3rem] border border-purple-500/20 bg-purple-500/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1)_0%,transparent_70%)] pointer-events-none" />
            <h3 className="text-[11px] font-mono text-purple-400 mb-8 uppercase tracking-[0.4em]">Sentiment Arbitrage</h3>
            
            <div className="space-y-8 relative z-10">
              <div>
                <span className="text-[9px] text-gray-500 uppercase font-mono block mb-2">Public Narrative</span>
                <p className="text-sm text-gray-300 leading-relaxed italic">{arbitrage.publicNarrative}</p>
              </div>
              
              <div className="h-px bg-white/5 w-1/2 mx-auto" />

              <div>
                <span className="text-[9px] text-cyan-500 uppercase font-mono block mb-2">Causal Reality</span>
                <p className="text-sm text-white leading-relaxed font-bold italic">{arbitrage.causalReality}</p>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] text-purple-400 uppercase font-mono">Divergence Score</span>
                  <span className="text-xl font-bold text-white font-mono">{Math.round(arbitrage.divergenceScore * 100)}%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 shadow-[0_0_10px_#a855f7]" style={{ width: `${arbitrage.divergenceScore * 100}%` }} />
                </div>
              </div>

              <div className="p-6 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
                <span className="text-[9px] text-cyan-500 uppercase font-mono block mb-2 tracking-widest">Arbitrage Opportunity</span>
                <p className="text-sm text-cyan-100 italic leading-snug">{arbitrage.arbitrageOpportunity}</p>
              </div>
            </div>
          </div>
          
          <div className="glass p-10 rounded-[3rem] border border-white/5 text-center flex flex-col items-center justify-center min-h-[200px]">
             <div className="text-[40px] mb-4">🕵️‍♂️</div>
             <h4 className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-2">Red-Queen Stasis Monitor</h4>
             <p className="text-xs text-gray-400 italic">"Real progress detected in 84% of concurrent divergence paths."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlackBoxProber;
