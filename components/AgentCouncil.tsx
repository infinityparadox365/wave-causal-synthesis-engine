
import React from 'react';
import { StrategicSynthesis } from '../types';

interface Props {
  agents: StrategicSynthesis['internalModeling'];
}

const getAgentIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('navigator')) return '🧭';
  if (n.includes('mapper')) return '🗺️';
  if (n.includes('prober')) return '🔍';
  if (n.includes('arbitrageur')) return '⚖️';
  if (n.includes('tracker')) return '📈';
  if (n.includes('shield')) return '🛡️';
  if (n.includes('analyst')) return '🔬';
  if (n.includes('archaeologist')) return '🏺';
  if (n.includes('guard')) return '⛩️';
  if (n.includes('strategist')) return '🧠';
  return '🤖';
};

const AgentCouncil: React.FC<Props> = ({ agents }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {agents.map((member, i) => (
        <div key={i} className="glass p-10 rounded-[3.5rem] border border-white/5 flex flex-col hover:border-cyan-500/30 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all" />
          
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all duration-500 shadow-xl">
                <span className="text-3xl">{getAgentIcon(member.perspective)}</span>
              </div>
              <div>
                <h4 className="font-bold text-white tracking-widest uppercase text-xs group-hover:text-cyan-400 transition-colors">{member.perspective}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-1 w-12 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: `${member.confidence * 100}%` }} />
                  </div>
                  <p className="text-[9px] text-gray-500 font-mono uppercase">Resonance: {Math.round(member.confidence * 100)}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative z-10">
            <p className="text-gray-300 font-light leading-relaxed italic text-lg opacity-80 group-hover:opacity-100 transition-opacity">
              "{member.analysis}"
            </p>
          </div>
          
          <div className="mt-10 pt-8 border-t border-white/5 flex justify-between items-center relative z-10">
             <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">Agentic Field V12.0</span>
             <div className="w-2 h-2 rounded-full bg-cyan-500 group-hover:animate-ping" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default AgentCouncil;
