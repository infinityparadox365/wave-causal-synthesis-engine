
import React from 'react';
import { StrategicSynthesis } from '../types';

interface Props {
  kairos: StrategicSynthesis['temporalWindow'];
}

const KairosWindow: React.FC<Props> = ({ kairos }) => {
  return (
    <div className="glass p-10 rounded-[3rem] border border-cyan-500/10 hover:border-cyan-500/30 transition-all cursor-default shadow-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-25 transition-opacity pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="animate-spin-slow">
          <circle cx="12" cy="12" r="10" strokeDasharray="4 4"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      </div>
      
      <h3 className="text-2xl font-bold mb-2 gradient-text">Kairos Window</h3>
      <div className="text-[10px] text-gray-500 uppercase font-mono mb-8 tracking-[0.4em]">Temporal Alignment Projection</div>

      <div className="space-y-8">
        <div className="flex items-center gap-6">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="text-[9px] text-gray-500 uppercase font-mono mb-1">Entry Vector</div>
            <div className="text-cyan-400 font-mono text-lg tracking-tighter">{kairos.startTime}</div>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/20 to-transparent" />
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-right">
            <div className="text-[9px] text-gray-500 uppercase font-mono mb-1">Exit Horizon</div>
            <div className="text-cyan-400 font-mono text-lg tracking-tighter">{kairos.endTime}</div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Impact Velocity</div>
            <div className="text-[10px] text-cyan-400 font-mono">{Math.round(kairos.impactVelocity * 100)}%</div>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 shadow-[0_0_15px_#22d3ee]" 
              style={{ width: `${kairos.impactVelocity * 100}%` }}
            />
          </div>
        </div>

        <p className="text-lg text-gray-300 leading-relaxed font-light italic opacity-90 border-l-2 border-cyan-500/20 pl-6">
          {kairos.description}
        </p>
      </div>
    </div>
  );
};

export default KairosWindow;
