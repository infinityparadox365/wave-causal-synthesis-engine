
import React from 'react';
import { ShadowScenario } from '../types';

interface Props {
  scenarios: ShadowScenario[];
}

const ShadowWorlds: React.FC<Props> = ({ scenarios }) => {
  return (
    <div className="space-y-8 md:space-y-12 pb-20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-light italic tracking-tight gradient-text">Shadow Simulation</h2>
        <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mt-2">Adversarial & Counterfactual Forest</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {scenarios.map((s, i) => (
          <div key={i} className="glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[3rem] border border-white/5 hover:border-red-500/20 transition-all group relative overflow-hidden">
            <div className={`absolute top-0 right-0 p-4 md:p-6 text-[8px] md:text-[10px] font-mono tracking-widest ${s.riskLevel === 'CRITICAL' ? 'text-red-500 animate-pulse' : 'text-gray-600'}`}>
              {s.riskLevel} IMPACT
            </div>
            
            <h4 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">{s.title}</h4>
            
            <div className="space-y-6">
              <div>
                <span className="text-[8px] md:text-[10px] font-mono text-gray-500 uppercase block mb-1">Causal Trigger</span>
                <p className="text-gray-300 italic text-sm md:text-base">"{s.trigger}"</p>
              </div>
              
              <div className="p-4 bg-white/5 rounded-xl md:rounded-2xl border border-white/5">
                <span className="text-[8px] md:text-[10px] font-mono text-gray-500 uppercase block mb-1">Divergence Outcome</span>
                <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{s.outcome}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                   <div 
                    className={`h-full ${s.probability > 0.5 ? 'bg-red-500' : 'bg-orange-500'}`} 
                    style={{ width: `${s.probability * 100}%` }}
                   />
                </div>
                <span className="text-[8px] md:text-[10px] font-mono text-gray-500 uppercase shrink-0">{Math.round(s.probability * 100)}% Prob.</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="glass p-8 md:p-12 rounded-[1.5rem] md:rounded-[3.5rem] border border-white/5 bg-red-500/5 mt-8 md:mt-12">
        <h4 className="text-[9px] md:text-[10px] font-mono text-red-400 mb-4 md:mb-6 uppercase tracking-widest md:tracking-[0.4em]">Shadow Audit Findings</h4>
        <p className="text-lg md:text-xl font-light text-red-200/70 leading-relaxed italic">
          The simulation identifies a "Red-Queen" stasis risk if the primary sequence is executed without the sovereignty shield. 
          Observation: Sensitive to recursive overreaction by competitors in the third quarter.
        </p>
      </div>
    </div>
  );
};

export default ShadowWorlds;
