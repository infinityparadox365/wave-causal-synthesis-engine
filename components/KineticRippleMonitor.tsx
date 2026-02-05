
import React, { useState, useEffect } from 'react';
import { SystemicRipple } from '../types';

interface Props {
  ripples: SystemicRipple[];
  feed: string[];
}

const KineticRippleMonitor: React.FC<Props> = ({ ripples, feed }) => {
  const [visibleItems, setVisibleItems] = useState<number>(0);

  useEffect(() => {
    if (feed.length > 0) {
      const interval = setInterval(() => {
        setVisibleItems((prev) => (prev < feed.length ? prev + 1 : prev));
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [feed]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Systemic Ripples Column */}
      <div className="glass p-10 rounded-[3rem] border border-white/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
          <div className="text-[10px] font-mono font-bold tracking-[0.5em] vertical-text">SYSTEMIC RIPPLES</div>
        </div>
        <h3 className="text-xl font-bold mb-8 gradient-text flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          Real-World Ripple Monitoring
        </h3>
        
        <div className="space-y-6">
          {ripples.map((ripple, i) => (
            <div key={i} className="flex items-center gap-6 p-5 bg-white/2 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center font-mono text-xs shadow-inner">
                {ripple.velocity === 'HIGH' ? '⚡' : ripple.velocity === 'MED' ? '〰️' : '🔘'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-1">
                  <span className="font-bold text-gray-200 uppercase tracking-widest text-[10px]">{ripple.target}</span>
                  <div className="flex items-center gap-2">
                    <div className={`h-1 w-8 rounded-full ${ripple.velocity === 'HIGH' ? 'bg-cyan-500 animate-pulse' : 'bg-white/10'}`} />
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      ripple.status === 'SYNCHRONIZED' ? 'border-cyan-500/40 text-cyan-400' :
                      ripple.status === 'DISRUPTED' ? 'border-red-500/40 text-red-400' : 'border-white/10 text-gray-500'
                    }`}>
                      {ripple.status}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 font-light italic leading-snug">{ripple.effect}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Intelligence Feed Column */}
      <div className="glass p-10 rounded-[3rem] border border-white/10 bg-cyan-500/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.05)_0%,transparent_70%)] pointer-events-none" />
        <h3 className="text-[11px] font-mono text-cyan-500/60 mb-8 uppercase tracking-[0.5em] relative z-10">Tactical Intelligence Stream</h3>
        <div className="space-y-6 font-mono relative z-10">
          {feed.slice(0, visibleItems).map((item, i) => (
            <div key={i} className="flex gap-5 border-l border-cyan-500/20 pl-6 group animate-in slide-in-from-left-4 duration-500">
              <span className="text-cyan-500/30 text-[10px] mt-1 shrink-0">[{String(i+1).padStart(2, '0')}]</span>
              <p className="text-sm text-gray-300 leading-relaxed group-hover:text-cyan-400 transition-colors">
                <span className="text-cyan-500">>>></span> {item}
              </p>
            </div>
          ))}
          
          {visibleItems < feed.length && (
            <div className="flex gap-4 items-center pl-6 animate-pulse">
              <div className="w-1.5 h-4 bg-cyan-500/40" />
              <span className="text-[9px] text-cyan-500/20 uppercase tracking-widest">Ingesting Causal Metadata...</span>
            </div>
          )}

          <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-1 h-1 rounded-full bg-cyan-500 animate-ping" />
              <span className="text-[9px] text-cyan-500/40 uppercase tracking-[0.4em]">Listening to Causal Fabric...</span>
            </div>
            <div className="text-[8px] font-mono text-gray-700 tracking-tighter">PHASE: KINETIC_MONITOR_ACTIVE</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KineticRippleMonitor;
