
import React from 'react';
import { AlertNotification } from '../types';

interface Props {
  alerts: AlertNotification[];
}

const AlertSystem: React.FC<Props> = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="space-y-6 mb-12 md:mb-16">
      <div className="flex items-center gap-4 mb-6 md:mb-8">
        <div className="w-1 h-6 md:h-8 bg-sky-500 rounded-full" />
        <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest md:tracking-[0.6em] italic">Active Signal Notifications</h3>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {alerts.map((alert) => (
          <div key={alert.id} className="glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[3rem] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8 group hover:border-sky-400/30 transition-all shadow-3xl overflow-hidden relative">
            <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shrink-0 shadow-inner ${
              alert.type === 'PRE-TREND' ? 'bg-sky-500/10 text-sky-400' :
              alert.type === 'SURGE' ? 'bg-rose-500/10 text-rose-400' :
              alert.type === 'RISK' ? 'bg-amber-500/10 text-amber-400' : 'bg-indigo-500/10 text-indigo-400'
            }`}>
              {alert.type === 'PRE-TREND' ? '🔱' : alert.type === 'SURGE' ? '⚡' : alert.type === 'RISK' ? '⚠️' : '🎯'}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] md:text-[10px] font-mono text-slate-600 uppercase tracking-widest">{alert.type}</span>
                <span className="text-[8px] md:text-[9px] font-mono text-slate-800">{alert.timestamp}</span>
              </div>
              <p className="text-sm text-slate-200 font-light italic leading-snug break-words">{alert.message}</p>
            </div>

            <div className="text-right sm:shrink-0">
              <div className="text-[8px] md:text-[10px] text-slate-600 font-mono uppercase tracking-tighter">Confidence</div>
              <div className="text-base md:text-lg font-mono font-bold text-sky-400 tracking-tighter">{Math.round(alert.confidence * 100)}%</div>
            </div>

            <div className="absolute -bottom-2 -right-2 w-16 h-16 md:w-24 md:h-24 bg-white/[0.01] rounded-full group-hover:scale-150 transition-transform duration-1000" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertSystem;
