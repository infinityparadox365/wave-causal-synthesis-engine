
import React from 'react';

interface Props {
  steps: string[];
}

const ActionRoadmap: React.FC<Props> = ({ steps }) => {
  return (
    <div className="glass p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
        <div className="text-[100px] font-mono font-bold tracking-tighter vertical-text">ROADMAP</div>
      </div>
      
      <h3 className="text-[11px] font-mono text-gray-500 mb-16 uppercase tracking-[0.6em]">Kinetic Sequence Roadmap</h3>
      
      <div className="relative space-y-12">
        <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500/50 via-indigo-500/50 to-transparent" />
        
        {steps.map((step, i) => (
          <div key={i} className="flex gap-10 group relative z-10">
            <div className="shrink-0">
              <div className="w-10 h-10 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-[10px] font-mono text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
            <div className="flex-1 pb-8 border-b border-white/5 group-last:border-none">
              <div className="text-[10px] font-mono text-gray-600 uppercase mb-2 tracking-widest">Phase {i + 1} Execution</div>
              <p className="text-xl font-light text-gray-200 leading-relaxed group-hover:text-white transition-colors italic">
                {step}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActionRoadmap;
