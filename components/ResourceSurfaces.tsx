
import React from 'react';
import { ResourceAllocation } from '../types';

interface Props {
  data: ResourceAllocation;
}

const ResourceSurfaces: React.FC<Props> = ({ data }) => {
  const surfaces = [
    { label: 'Time', val: data.time, color: '#3b82f6', icon: '⏳' },
    { label: 'Capital', val: data.capital, color: '#10b981', icon: '💰' },
    { label: 'Attention', val: data.attention, color: '#a855f7', icon: '👁️' },
    { label: 'Energy', val: data.energy, color: '#f59e0b', icon: '⚡' },
  ];

  return (
    <div className="glass p-8 md:p-16 rounded-[2rem] md:rounded-[5rem] border border-white/5 shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
      <div className="flex justify-between items-center mb-10 md:mb-16">
        <div>
          <h4 className="text-[10px] md:text-[12px] font-mono text-gray-500 uppercase tracking-widest md:tracking-[0.6em] mb-2">Resource Allocation Surface</h4>
          <p className="text-lg md:text-xl font-light text-white italic tracking-tight">Kinetic Sequence Expenditure Calibration</p>
        </div>
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center animate-spin-slow shrink-0">
          <div className="w-0.5 h-3 md:w-1 md:h-4 bg-cyan-500 rounded-full" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
        {surfaces.map((s) => (
          <div key={s.label} className="relative group/surface">
            <div className="flex justify-between items-end mb-4 md:mb-6 relative z-10">
              <div className="flex items-center gap-3 md:gap-4">
                <span className="text-2xl md:text-3xl group-hover/surface:scale-125 transition-transform duration-500">{s.icon}</span>
                <span className="text-[9px] md:text-[11px] uppercase font-mono tracking-widest text-gray-400 group-hover/surface:text-white transition-colors">{s.label}</span>
              </div>
              <span className="text-2xl md:text-3xl font-mono font-bold text-white tracking-tighter">{Math.round(s.val * 100)}%</span>
            </div>
            
            <div className="relative h-32 md:h-48 bg-white/2 rounded-[1rem] md:rounded-[2rem] overflow-hidden border border-white/5 group-hover/surface:border-white/20 transition-all shadow-inner">
               {/* Decision Surface Grid Overlay */}
               <div className="absolute inset-0 opacity-10 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="h-px bg-white/40 w-full" style={{ top: `${i * 12.5}%` }} />
                  ))}
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-px bg-white/40 h-full absolute top-0" style={{ left: `${i * 25}%` }} />
                  ))}
               </div>
               
               {/* Kinetic Liquid Fill */}
               <div 
                 className="absolute bottom-0 left-0 w-full bg-gradient-to-t transition-all duration-1000 ease-out" 
                 style={{ 
                   height: `${s.val * 100}%`, 
                   backgroundColor: `${s.color}22`,
                   borderTop: `2px md:border-top-4 solid ${s.color}`,
                   boxShadow: `0 -5px 20px -5px ${s.color}`
                 }} 
               />
               
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-[7px] md:text-[9px] font-mono text-white/5 tracking-[1em] uppercase vertical-text">CALIBRATING</div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceSurfaces;
