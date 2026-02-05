
import React from 'react';
import { RiskEntry, OptionalityEntry } from '../types';

interface Props {
  risks: RiskEntry[];
  optionality: OptionalityEntry[];
}

const RiskOptionalityTable: React.FC<Props> = ({ risks, optionality }) => {
  return (
    <div className="space-y-8">
      <div className="glass rounded-3xl overflow-hidden border border-red-500/10">
        <div className="bg-red-500/10 px-6 py-4 border-b border-red-500/20">
          <h4 className="text-red-400 font-mono text-[10px] uppercase tracking-[0.4em]">Systemic Risk Matrix</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-gray-500 bg-white/5">
              <tr>
                <th className="px-6 py-4 font-medium">Threat</th>
                <th className="px-6 py-4 font-medium">Potential Impact</th>
                <th className="px-6 py-4 font-medium">Mitigation Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {risks.map((r, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-red-200/80 font-medium">{r.threat}</td>
                  <td className="px-6 py-4 text-gray-400">{r.impact}</td>
                  <td className="px-6 py-4 text-cyan-400/70">{r.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-cyan-500/10">
        <div className="bg-cyan-500/10 px-6 py-4 border-b border-cyan-500/20">
          <h4 className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.4em]">Optionality & Upside Surfaces</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-gray-500 bg-white/5">
              <tr>
                <th className="px-6 py-4 font-medium">Divergence Path</th>
                <th className="px-6 py-4 font-medium">Strategic Upside</th>
                <th className="px-6 py-4 font-medium">Activation Trigger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {optionality.map((o, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-cyan-200/80 font-medium">{o.path}</td>
                  <td className="px-6 py-4 text-gray-400">{o.upside}</td>
                  <td className="px-6 py-4 text-purple-400/70 italic">{o.trigger}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiskOptionalityTable;
