
import React from 'react';
import { TrendMetrics } from '../types';

interface Props {
  metrics: TrendMetrics;
  signalToNoise: number;
}

const TrendAnalytics: React.FC<Props> = ({ metrics, signalToNoise }) => {
  const phases = ['EMERGENCE', 'AMPLIFICATION', 'PEAK', 'SATURATION', 'DECAY'];
  const currentPhaseIdx = phases.indexOf(metrics.wavePhase);

  return (
    <div className="space-y-12 md:space-y-24 pb-48 animate-in fade-in slide-in-from-bottom-12 duration-1000 px-4 md:px-0">
      <div className="text-center space-y-4 md:space-y-8">
        <h2 className="text-4xl md:text-7xl lg:text-9xl font-light italic tracking-tighter gradient-text leading-none serif-italic">Wave Dynamics</h2>
        <p className="text-slate-600 font-mono text-[9px] md:text-base uppercase tracking-[1em] md:tracking-[1.5em] mt-3 md:mt-6 italic font-medium leading-none">Trajectory Protocol V15.0</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-8">
        <GaugeCard label="Velocity" value={metrics.velocity} desc="Rate of Displacement" color="from-sky-400 to-blue-600" />
        <GaugeCard label="Acceleration" value={metrics.acceleration} desc="Force Vector Delta" color="from-blue-600 to-indigo-600" />
        <GaugeCard label="Momentum" value={metrics.momentum} desc="Confluence Mass" color="from-indigo-600 to-violet-700" />
        <GaugeCard label="Volatility" value={metrics.volatility} desc="Turbulence Index" color="from-rose-500 to-orange-600" />
        <GaugeCard label="Saturation" value={metrics.saturationProbability} desc="Peak Probability" color="from-amber-400 to-orange-500" />
      </div>

      <div className="glass p-6 md:p-16 lg:p-24 rounded-[1.5rem] md:rounded-[6rem] border border-white/5 shadow-3xl relative overflow-hidden group oceanic-glow">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-400/[0.03] to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 md:mb-40">
          <div className="space-y-3 md:space-y-8">
            <h3 className="text-[10px] md:text-[14px] font-mono text-slate-600 uppercase tracking-widest md:tracking-[1em] mb-2 italic">Causal Wave Phases</h3>
            <div className="text-2xl md:text-5xl lg:text-8xl font-light text-white tracking-tighter serif-italic leading-none">Structural Pulse Alignment</div>
          </div>
          <div className="px-5 md:px-12 py-3 md:py-8 glass rounded-full md:rounded-[4rem] border border-sky-400/20 text-[8px] md:text-[14px] font-mono text-sky-400 uppercase tracking-widest shadow-3xl">
            Archetype: <span className="text-white font-bold ml-2 md:ml-6 italic">{metrics.archetype}</span>
          </div>
        </div>
        
        <div className="relative h-[300px] md:h-[600px] flex flex-col justify-end px-2 md:px-20 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
          <div className="absolute left-0 inset-y-0 w-px bg-white/10" />
          
          <div className="grid grid-cols-5 gap-2 md:gap-12 relative z-10 w-full mb-8 md:mb-20">
            {phases.map((phase, i) => (
              <div key={phase} className={`flex flex-col items-center space-y-4 md:space-y-16 transition-all duration-[2s] ${i === currentPhaseIdx ? 'scale-110 md:scale-125 opacity-100' : 'opacity-20'}`}>
                <div className={`w-6 h-6 md:w-14 md:h-14 rounded-full border-2 transition-all duration-1000 ${i === currentPhaseIdx ? 'bg-sky-400 border-white shadow-[0_0_40px_rgba(14,165,233,1)] scale-110' : 'bg-transparent border-slate-800'}`} />
                <div className="text-[7px] md:text-[14px] font-mono text-white uppercase tracking-widest vertical-text h-24 md:h-72 flex items-center justify-center font-bold italic">
                  {phase.replace('_', ' ')}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
            <svg viewBox="0 0 1000 600" className="w-full h-full scale-110 translate-y-8">
              <path 
                d="M 50 550 Q 200 550 300 450 T 500 350 T 750 180 T 950 50" 
                fill="none" 
                stroke="url(#grad_tide_ultra)" 
                strokeWidth="6"
                strokeLinecap="round"
                className="animate-pulse"
                style={{ filter: 'drop-shadow(0 0 20px rgba(14,165,233,0.8))' }}
              />
              <defs>
                <linearGradient id="grad_tide_ultra" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-24">
        <div className="glass p-8 md:p-24 rounded-[1.5rem] md:rounded-[7rem] border border-white/5 flex flex-col justify-center relative group shadow-3xl min-h-[250px] md:min-h-[400px]">
          <div className="absolute top-6 md:top-12 right-6 md:right-12 text-[8px] md:text-[14px] font-mono text-slate-800 tracking-widest uppercase italic">Spillover Prediction</div>
          <h4 className="text-[8px] md:text-[12px] font-mono text-slate-600 mb-6 md:mb-12 uppercase tracking-widest italic font-medium">Adjacent Causal Path</h4>
          <div className="text-xl md:text-4xl font-light text-white tracking-tighter mb-6 md:mb-12 serif-italic leading-tight">{metrics.spilloverPrediction}</div>
          <p className="text-xs md:text-xl text-slate-500 leading-relaxed font-light italic max-w-2xl serif-italic">
            Forecasted structural migration of this current. Where the momentum flows after saturation is reached.
          </p>
        </div>

        <div className="glass p-8 md:p-24 rounded-[1.5rem] md:rounded-[7rem] border border-white/5 relative group shadow-3xl">
          <div className="absolute top-6 md:top-12 right-6 md:right-12 text-[8px] md:text-[14px] font-mono text-slate-800 tracking-widest uppercase italic">Signal Depth</div>
          <h4 className="text-[8px] md:text-[12px] font-mono text-slate-600 mb-6 md:mb-12 uppercase tracking-widest italic font-medium">Resonance Signal Index (SNR)</h4>
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 md:gap-10 mb-8 md:mb-20">
            <div className="text-5xl md:text-[10rem] font-light text-sky-400 font-mono tracking-tighter leading-none">{signalToNoise.toFixed(1)}</div>
            <div className="text-[10px] md:text-[18px] text-slate-700 font-mono mb-1 md:mb-8 uppercase tracking-widest italic leading-none font-bold">dB GAIN</div>
          </div>
          <div className="h-4 md:h-8 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 shadow-inner">
             <div className="h-full bg-gradient-to-r from-sky-600 via-sky-400 to-indigo-600 shadow-[0_0_30px_rgba(14,165,233,1)]" style={{ width: `${Math.min(100, signalToNoise * 10)}%` }} />
          </div>
          <p className="text-[7px] md:text-[12px] text-slate-700 font-mono mt-4 md:mt-10 uppercase tracking-[0.4em] md:tracking-[1.2em] italic text-center font-semibold">STATUS: DEEP RESONANCE SYNCHRONIZED</p>
        </div>
      </div>
    </div>
  );
};

const GaugeCard = ({ label, value, desc, color }: { label: string, value: number, desc: string, color: string }) => (
  <div className="glass p-5 md:p-12 rounded-[1rem] md:rounded-[3rem] border border-white/5 relative group overflow-hidden hover:border-white/40 transition-all duration-[1.5s] shadow-3xl">
    <div className="absolute top-0 left-0 w-full h-1 md:h-3 bg-white/5">
      <div className={`h-full bg-gradient-to-r ${color} transition-all duration-[2.5s] shadow-[0_0_15px_rgba(14,165,233,0.8)]`} style={{ width: `${value * 100}%` }} />
    </div>
    <div className="text-[7px] md:text-[11px] text-slate-600 uppercase tracking-widest mb-4 md:mb-8 font-mono italic">{label}</div>
    <div className="text-3xl md:text-7xl font-bold font-mono text-white mb-2 md:mb-6 tracking-tighter leading-none">{Math.round(value * 100)}<span className="text-xs md:text-2xl opacity-10 font-light ml-1 md:ml-2 font-mono">%</span></div>
    <div className="text-[6px] md:text-[11px] text-slate-700 italic uppercase tracking-widest font-medium leading-relaxed truncate">{desc}</div>
  </div>
);

export default TrendAnalytics;
