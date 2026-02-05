
import React from 'react';
import { StrategicSynthesis } from '../types';

interface Props {
  metrics: StrategicSynthesis['metrics'];
}

const SynthesisMetrics: React.FC<Props> = ({ metrics }) => {
  return (
    <div className="space-y-8 md:space-y-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
        <MetricCard 
          label="Syntropy Core" 
          value={`${Math.round(metrics.syntropyScore * 100)}%`}
          desc="Causal Order Resonance"
          color="text-sky-400"
          accent="bg-sky-500"
        />
        <MetricCard 
          label="Fragility Index" 
          value={metrics.fragilityIndex.toFixed(2)}
          desc="Structural Exposure"
          color="text-rose-400"
          accent="bg-rose-500"
        />
        <MetricCard 
          label="Resonance Delta" 
          value={metrics.signalToNoiseRatio.toFixed(1)}
          desc="Causal Stability dB"
          color="text-indigo-400"
          accent="bg-indigo-500"
        />
        <MetricCard 
          label="Lindy Horizon" 
          value={metrics.lindyForecast}
          desc="Temporal Half-Life"
          color="text-amber-400"
          accent="bg-amber-500"
        />
      </div>
      
      <div className="glass p-10 md:p-20 rounded-[2rem] md:rounded-[6rem] border border-white/5 relative overflow-hidden group shadow-3xl oceanic-glow">
        <div className="absolute top-0 right-0 p-8 md:p-12 opacity-[0.02] group-hover:opacity-10 transition-opacity duration-1000">
          <div className="text-[60px] md:text-[120px] font-mono font-bold tracking-tighter vertical-text leading-none select-none">STATIC</div>
        </div>
        <h4 className="text-[12px] md:text-[14px] font-mono text-slate-500 mb-6 md:mb-10 uppercase tracking-widest md:tracking-[1em] italic">Zero-Move Inaction Baseline</h4>
        <p className="text-2xl md:text-5xl font-light text-slate-200 serif-italic leading-tight max-w-6xl">
          "{metrics.zeroMoveBaseline}"
        </p>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, desc, color, accent }: { label: string, value: string, desc: string, color: string, accent: string }) => (
  <div className="glass p-10 md:p-16 rounded-[1.5rem] md:rounded-[4.5rem] border border-white/5 hover:border-white/20 transition-all duration-1000 shadow-2xl relative overflow-hidden group">
    <div className={`absolute top-0 left-0 w-full h-1 md:h-1.5 ${accent} opacity-10 group-hover:opacity-40 transition-opacity`} />
    <div className="text-[10px] md:text-[13px] text-slate-600 uppercase tracking-widest md:tracking-[0.6em] mb-6 md:mb-10 font-mono relative z-10 italic">{label}</div>
    <div className={`text-5xl md:text-7xl font-bold font-mono tracking-tighter ${color} relative z-10 group-hover:scale-105 transition-transform duration-1000 leading-none`}>{value}</div>
    <div className="text-[10px] md:text-[13px] text-slate-700 mt-6 md:mt-10 italic uppercase tracking-widest md:tracking-[0.3em] relative z-10 leading-relaxed font-medium">{desc}</div>
  </div>
);

export default SynthesisMetrics;
