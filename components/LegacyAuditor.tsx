
import React from 'react';
import { StrategicSynthesis } from '../types';

interface Props {
  metrics: StrategicSynthesis['metrics'];
  pivot: string;
  gravity: string[];
}

const LegacyAuditor: React.FC<Props> = ({ metrics, pivot, gravity }) => {
  return (
    <div className="space-y-8 md:space-y-16 pb-20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-light italic tracking-tight gradient-text">Legacy & Sovereignty</h2>
        <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mt-2">Multi-Century Optionality Scan</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div className="space-y-8 md:space-y-12">
          <div className="glass p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border border-amber-500/10">
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-amber-400">Lindy Performance</h3>
            <div className="text-5xl md:text-6xl font-light text-white mb-4">{Math.round(metrics.legacyScore * 100)}<span className="text-xl md:text-2xl text-gray-600">/100</span></div>
            <p className="text-gray-400 leading-relaxed italic mb-8 text-sm md:text-base">"{metrics.lindyForecast}"</p>
            <div className="h-1 md:h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${metrics.legacyScore * 100}%` }} />
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border border-cyan-500/10">
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-cyan-400">Sovereignty Shield</h3>
            <div className="text-5xl md:text-6xl font-light text-white mb-4">{Math.round(metrics.sovereigntyRating * 100)}%</div>
            <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
              Measure of human agency preservation. High scores indicate the user remains the primary kinetic force, 
              preventing systemic "capture" by the tool or external dependencies.
            </p>
          </div>
        </div>

        <div className="space-y-8 md:space-y-12">
          <div className="glass p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border border-white/5">
            <h3 className="text-[10px] md:text-[11px] font-mono text-gray-500 mb-6 md:mb-8 uppercase tracking-widest">Narrative Gravity Wells</h3>
            <div className="space-y-4 md:space-y-6">
              {gravity.map((well, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#8b5cf6]" />
                  <span className="text-base md:text-lg text-gray-300 font-light italic">{well}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 md:mt-12 pt-8 md:pt-12 border-t border-white/5">
              <h4 className="text-[9px] md:text-[10px] font-mono text-gray-500 mb-4 uppercase tracking-widest">Strategic Pivot Point</h4>
              <p className="text-cyan-400 font-medium leading-relaxed uppercase tracking-wide text-xs md:text-sm">{pivot}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegacyAuditor;
