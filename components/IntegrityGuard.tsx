
import React from 'react';

interface Props {
  confidence: number;
  snr: number;
}

const IntegrityGuard: React.FC<Props> = ({ confidence, snr }) => {
  return (
    <div className="glass p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <div className="text-[40px] font-mono font-bold tracking-tighter vertical-text">ZIG 13.0</div>
      </div>
      
      <h3 className="text-sm font-mono text-gray-500 uppercase tracking-[0.5em] mb-8">Zenith Integrity Guard</h3>
      
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="text-[9px] text-gray-600 uppercase font-mono">Hallucination Firewall</div>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${confidence > 0.8 ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-orange-500'} animate-pulse`} />
            <span className="text-xl font-bold font-mono text-gray-200">ACTIVE</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-[9px] text-gray-600 uppercase font-mono">Confidence Half-Life</div>
          <div className="text-xl font-bold font-mono text-cyan-500">12.4h</div>
        </div>
      </div>

      <div className="mt-10 pt-8 border-t border-white/5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[9px] text-gray-500 font-mono uppercase">Stochastic Resonance Filter</span>
          <span className="text-[9px] text-cyan-500 font-mono">SNR: {snr.toFixed(1)}</span>
        </div>
        <div className="flex gap-1">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className={`h-4 flex-1 rounded-sm transition-all duration-1000 ${
                i < snr * 2 ? 'bg-cyan-500/40 shadow-[0_0_5px_#22d3ee22]' : 'bg-white/5'
              }`}
            />
          ))}
        </div>
      </div>
      
      <div className="mt-8 text-[10px] text-gray-600 font-mono italic">
        > Integrity audit complete. No parasitic narratives detected in phase-space.
      </div>
    </div>
  );
};

export default IntegrityGuard;
