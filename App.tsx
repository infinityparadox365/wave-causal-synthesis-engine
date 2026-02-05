
import React, { useState, useEffect, useRef } from 'react';
import { ViewMode, StrategicSynthesis, UserPersona } from './types';
import { generateSynthesis, generateAudioVerdict, generateVisualEvocation, generateKineticSimulation } from './services/geminiService';
import CausalGraph from './components/CausalGraph';
import SynthesisMetrics from './components/SynthesisMetrics';
import ResourceSurfaces from './components/ResourceSurfaces';
import RiskOptionalityTable from './components/RiskOptionalityTable';
import AgentCouncil from './components/AgentCouncil';
import ShadowWorlds from './components/ShadowWorlds';
import PhaseSpaceEngine from './components/PhaseSpaceEngine';
import KineticRippleMonitor from './components/KineticRippleMonitor';
import KairosWindow from './components/KairosWindow';
import IntegrityGuard from './components/IntegrityGuard';
import LiveInterface from './components/LiveInterface';
import BlackBoxProber from './components/BlackBoxProber';
import ActionRoadmap from './components/ActionRoadmap';
import TrendAnalytics from './components/TrendAnalytics';
import LegacyAuditor from './components/LegacyAuditor';
import CustomCursor from './components/CustomCursor';
import IngestionMonitor from './components/IngestionMonitor';
import AlertSystem from './components/AlertSystem';

const ANALYSIS_PHASES = [
  "CALIBRATING CAUSAL FABRIC",
  "DE-NOISING SYSTEMIC STATIC",
  "INVOKING AGENTIC FIELD COUNCIL",
  "MAPPING ATTRACTORS & SINGULARITIES",
  "SIMULATING SHADOW COUNTERFACTUALS",
  "PROBING BLACK-BOX CAUSAL GAPS",
  "FINALIZING SYNTROPIC PATHWAY",
  "WAVE PROTOCOL SYNCHRONIZED"
];

const App: React.FC = () => {
  const [situation, setSituation] = useState(() => localStorage.getItem('wave_last_situation') || '');
  const [horizon, setHorizon] = useState(() => localStorage.getItem('wave_last_horizon') || 'Strategic (10-25 years)');
  const [constraints, setConstraints] = useState(() => localStorage.getItem('wave_last_constraints') || '');
  const [riskTolerance, setRiskTolerance] = useState('Balanced (Syntropic)');
  const [persona, setPersona] = useState<UserPersona>('STRATEGIST');
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [synthesis, setSynthesis] = useState<StrategicSynthesis | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('DASHBOARD');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showInputPanel, setShowInputPanel] = useState(true);

  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    localStorage.setItem('wave_last_situation', situation);
    localStorage.setItem('wave_last_horizon', horizon);
    localStorage.setItem('wave_last_constraints', constraints);
  }, [situation, horizon, constraints]);

  useEffect(() => {
    const saved = localStorage.getItem('wave_active_synthesis');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSynthesis(parsed);
        setShowInputPanel(false);
      } catch (e) { console.error(e); }
    }
  }, []);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) return;
    if (!termsAccepted) return alert("Strategic WAVE Protocols require authorization.");

    setIsAnalyzing(true);
    setErrorState(null);
    setPhaseIdx(0);
    const interval = setInterval(() => {
      setPhaseIdx(p => (p + 1) % ANALYSIS_PHASES.length);
    }, 2500);

    try {
      const result = await generateSynthesis(situation, horizon, constraints, riskTolerance, persona);
      setSynthesis(result);
      localStorage.setItem('wave_active_synthesis', JSON.stringify(result));
      setShowInputPanel(false);
      setViewMode('DASHBOARD');
    } catch (err: any) {
      setErrorState(err.message || "Causal link severed. Frequency misalignment detected.");
      console.error(err);
    } finally {
      clearInterval(interval);
      setIsAnalyzing(false);
    }
  };

  const triggerVisualEvocation = async () => {
    if (!synthesis || isGeneratingImage) return;
    setIsGeneratingImage(true);
    try {
      const url = await generateVisualEvocation(synthesis.executiveSummary);
      setSynthesis(prev => prev ? ({ ...prev, visualEvocationUrl: url }) : null);
    } catch (e) { console.error(e); }
    finally { setIsGeneratingImage(false); }
  };

  const triggerKineticSimulation = async () => {
    if (!synthesis || isGeneratingVideo) return;
    
    if (typeof (window as any).aistudio?.hasSelectedApiKey === 'function') {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }
    }

    setIsGeneratingVideo(true);
    try {
      const url = await generateKineticSimulation(synthesis.executiveSummary);
      setSynthesis(prev => prev ? ({ ...prev, kineticSimulationUrl: url }) : null);
    } catch (e: any) {
      if (e.message?.includes("Requested entity was not found")) {
         await (window as any).aistudio?.openSelectKey();
      }
      console.error(e);
    }
    finally { setIsGeneratingVideo(false); }
  };

  const speakVerdict = async () => {
    if (!synthesis || isPlayingAudio) return;
    setIsPlayingAudio(true);
    try {
      const audioData = await generateAudioVerdict(synthesis.executiveSummary, synthesis.internalModeling);
      if (!audioContextRef.current) audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const ctx = audioContextRef.current;
      const dataInt16 = new Int16Array(audioData);
      const float32Data = new Float32Array(dataInt16.length);
      for (let i = 0; i < dataInt16.length; i++) float32Data[i] = dataInt16[i] / 32768.0;
      const buffer = ctx.createBuffer(1, float32Data.length, 24000);
      buffer.getChannelData(0).set(float32Data);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlayingAudio(false);
      source.start();
    } catch (err) { setIsPlayingAudio(false); }
  };

  const renderContent = () => {
    if (errorState) return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 md:space-y-8 animate-in fade-in duration-1000 p-6">
        <div className="text-5xl md:text-8xl opacity-30">🔌</div>
        <h2 className="text-xl md:text-4xl font-light italic text-red-400 text-center">Protocol Malfunction</h2>
        <p className="text-gray-500 font-mono text-[10px] md:text-xs uppercase tracking-widest text-center max-w-md">{errorState}</p>
        <button onClick={() => setShowInputPanel(true)} className="px-8 py-3 glass rounded-full border border-white/10 hover:border-white/30 transition-all text-[10px] font-mono uppercase tracking-[0.4em] mt-8">Re-Initialize Vector</button>
      </div>
    );

    if (viewMode === 'LIVE') return <LiveInterface />;
    if (!synthesis) return null;
    
    switch (viewMode) {
      case 'PREDICTION':
        return <TrendAnalytics metrics={synthesis.trendAnalysis} signalToNoise={synthesis.metrics.signalToNoiseRatio} />;
      case 'INGESTION':
        return <IngestionMonitor signals={synthesis.ingestionSignals} />;
      case 'SIMULATIONS':
        return (
          <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-24 px-4 md:px-0">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
                <button onClick={triggerVisualEvocation} disabled={isGeneratingImage} className="glass p-6 md:p-12 rounded-[1.5rem] md:rounded-[3.5rem] border border-sky-400/20 hover:border-sky-400/60 transition-all flex flex-col items-center justify-center gap-4 md:gap-6 group relative overflow-hidden oceanic-glow">
                   <div className="absolute inset-0 bg-gradient-to-br from-sky-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <span className="text-4xl md:text-7xl group-hover:scale-110 transition-transform duration-[2s] opacity-80">{isGeneratingImage ? '🫧' : '🌊'}</span>
                   <div className="text-center relative z-10">
                     <span className="text-[9px] md:text-sm font-mono uppercase tracking-[0.4em] text-sky-400">{isGeneratingImage ? 'Crystallizing...' : 'Evoke Vision'}</span>
                     <p className="text-[7px] md:text-xs text-slate-500 mt-1 serif-italic tracking-wide">High-Dimensional Strategy Mapping</p>
                   </div>
                </button>
                <button onClick={triggerKineticSimulation} disabled={isGeneratingVideo} className="glass p-6 md:p-12 rounded-[1.5rem] md:rounded-[3.5rem] border border-indigo-400/20 hover:border-indigo-400/60 transition-all flex flex-col items-center justify-center gap-4 md:gap-6 group relative overflow-hidden oceanic-glow">
                   <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <span className="text-4xl md:text-7xl group-hover:scale-110 transition-transform duration-[2s] opacity-80">{isGeneratingVideo ? '🌀' : '🐚'}</span>
                   <div className="text-center relative z-10">
                     <span className="text-[9px] md:text-sm font-mono uppercase tracking-[0.4em] text-indigo-400">{isGeneratingVideo ? 'Projecting...' : 'Kinetic Flow'}</span>
                     <p className="text-[7px] md:text-xs text-slate-500 mt-1 serif-italic tracking-wide">Simulation of Structural Momentum</p>
                   </div>
                </button>
             </div>
             {(synthesis.visualEvocationUrl || synthesis.kineticSimulationUrl) && (
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-10">
                 {synthesis.visualEvocationUrl && (
                    <div className="glass p-2 rounded-[1.5rem] md:rounded-[3.5rem] border border-white/5 overflow-hidden animate-in zoom-in-95 duration-1000">
                       <img src={synthesis.visualEvocationUrl} className="w-full aspect-square object-cover rounded-[1rem] md:rounded-[3rem]" />
                    </div>
                 )}
                 {synthesis.kineticSimulationUrl && (
                    <div className="glass p-2 rounded-[1.5rem] md:rounded-[3.5rem] border border-white/5 overflow-hidden animate-in zoom-in-95 duration-1000">
                       <video src={synthesis.kineticSimulationUrl} controls className="w-full aspect-video object-cover rounded-[1rem] md:rounded-[3rem]" />
                    </div>
                 )}
               </div>
             )}
             <AgentCouncil agents={synthesis.internalModeling} />
             <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-12">
               <ShadowWorlds scenarios={synthesis.shadowScenarios} />
               <PhaseSpaceEngine data={synthesis.phaseSpace} />
             </div>
          </div>
        );
      case 'AUDIT':
        return (
          <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-24 px-4 md:px-0">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-10">
              <div className="xl:col-span-1">
                <IntegrityGuard confidence={synthesis.internalModeling[0]?.confidence || 0.9} snr={synthesis.metrics.signalToNoiseRatio} />
              </div>
              <div className="xl:col-span-2">
                <LegacyAuditor metrics={synthesis.metrics} pivot={synthesis.narrativePivot} gravity={synthesis.gravityWells} />
              </div>
            </div>
            <RiskOptionalityTable risks={synthesis.riskOptionalityTable.risks} optionality={synthesis.riskOptionalityTable.optionality} />
          </div>
        );
      case 'GEOSPATIAL':
        return (
          <div className="space-y-8 md:space-y-16 animate-in fade-in duration-1000 pb-24 px-4 md:px-0">
            <div className="glass p-6 md:p-12 rounded-[1.5rem] md:rounded-[4rem] border border-white/5 shadow-3xl">
              <div className="flex items-center gap-4 md:gap-10 mb-8 md:mb-16 border-l-2 border-sky-400 pl-4 md:pl-10">
                <div>
                  <h3 className="text-xl md:text-5xl font-light text-white tracking-tighter uppercase italic leading-none">Global Anchors</h3>
                  <p className="text-[8px] md:text-sm font-mono text-sky-400/50 uppercase tracking-[0.4em] mt-2 md:mt-3 italic">Mapping Systemic Confluences</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {synthesis.geospatialHotspots?.map((s, i) => (
                  <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="glass p-6 md:p-10 rounded-[1rem] md:rounded-[3rem] border border-white/5 hover:border-sky-400/40 hover:bg-white/[0.02] transition-all group flex flex-col items-start gap-6 md:gap-8 shadow-2xl">
                    <div className="w-12 h-12 md:w-20 md:h-20 rounded-[0.75rem] md:rounded-[2rem] bg-white/5 flex items-center justify-center text-3xl md:text-5xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-1000">🌎</div>
                    <div>
                      <h4 className="text-lg md:text-2xl font-light text-white mb-1 md:mb-2 serif-italic leading-tight tracking-tight">{s.title}</h4>
                      <p className="text-[8px] md:text-[10px] text-slate-600 uppercase font-mono tracking-[0.4em] italic">Access Causal Node</p>
                    </div>
                  </a>
                ))}
                {!synthesis.geospatialHotspots?.length && (
                   <div className="col-span-full py-12 md:py-20 text-center text-slate-500 font-mono text-xs tracking-widest italic uppercase">No geographical anchors detected.</div>
                )}
              </div>
            </div>
          </div>
        );
      case 'PROBER':
        return <div className="px-4 md:px-0"><BlackBoxProber probes={synthesis.blackBoxProbes} arbitrage={synthesis.sentimentArbitrage} /></div>;
      default:
        return (
          <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-40 max-w-[100rem] mx-auto px-4 md:px-0">
            <AlertSystem alerts={synthesis.alerts} />
            
            <div className="glass p-6 md:p-12 lg:p-24 rounded-[1.5rem] md:rounded-[4.5rem] border border-white/5 relative overflow-hidden shadow-3xl group">
              <div className="absolute top-0 right-0 p-4 md:p-16 opacity-[0.01] group-hover:opacity-[0.05] transition-opacity duration-[5s]">
                <div className="text-[40px] md:text-[150px] font-mono font-bold tracking-tighter vertical-text select-none">WAVE</div>
              </div>
              <h3 className="text-[8px] md:text-xs font-mono text-slate-500 mb-4 md:mb-8 uppercase tracking-[0.5em] md:tracking-[0.8em] border-b border-white/5 pb-3 md:pb-4 inline-block italic">Strategic Synthesis Briefing</h3>
              <div className="prose prose-invert max-w-none">
                {synthesis.executiveSummary.split('\n').map((line, i) => {
                  const headerMatch = line.match(/^\s*(\d)\.\s+(SIGNAL INGESTION|PHASE MAPPING|VELOCITY METRIC|CAUSAL DRIVERS|SOVEREIGNTY SHIELD):(.*)/i);
                  if (headerMatch) {
                    return (
                      <div key={i} className="mt-8 md:mt-12 first:mt-0">
                        <h4 className="text-sky-400 font-mono text-[10px] md:text-xl uppercase tracking-[0.4em] mb-4 md:mb-6 flex items-center gap-4">
                          <span className="w-8 h-8 md:w-12 md:h-12 bg-sky-500/10 rounded-xl flex items-center justify-center text-sky-500">{headerMatch[1]}</span>
                          {headerMatch[2]}
                        </h4>
                        <p className="text-base md:text-3xl lg:text-5xl font-light text-slate-100 leading-snug tracking-tighter serif-italic pl-12 md:pl-16">
                          {headerMatch[3].trim()}
                        </p>
                      </div>
                    );
                  }
                  return line.trim() ? <p key={i} className="text-base md:text-2xl font-light text-slate-400 leading-relaxed italic mb-2 pl-12 md:pl-16 opacity-80">{line}</p> : null;
                })}
              </div>
            </div>
            
            <SynthesisMetrics metrics={synthesis.metrics} />
            <ResourceSurfaces data={synthesis.resourceAllocation} />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-10">
              <div className="glass rounded-[1.5rem] md:rounded-[4.5rem] border border-white/5 p-4 md:p-12 flex flex-col shadow-3xl relative min-h-[300px] md:min-h-[600px]">
                <div className="absolute top-4 md:top-8 right-4 md:right-8 text-[7px] md:text-[8px] font-mono text-slate-800 uppercase tracking-widest">WAVE_FLOW_ID</div>
                <h4 className="text-[8px] md:text-xs font-mono text-slate-500 mb-4 md:mb-8 uppercase tracking-[0.4em] md:tracking-[0.5em] italic leading-none">Causal Infrastructure Matrix</h4>
                <div className="flex-1 min-h-[250px] md:min-h-[300px]">
                  <CausalGraph data={synthesis.decisionTree} />
                </div>
              </div>
              <KairosWindow kairos={synthesis.temporalWindow} />
            </div>

            <KineticRippleMonitor ripples={synthesis.systemicRipples} feed={synthesis.intelligenceFeed} />

            {synthesis.groundingSources && synthesis.groundingSources.length > 0 && (
              <div className="glass p-6 md:p-12 rounded-[1.5rem] md:rounded-[4rem] border border-white/5 shadow-3xl">
                 <h4 className="text-[8px] md:text-xs font-mono text-slate-600 mb-4 md:mb-8 uppercase tracking-[0.3em] md:tracking-[0.4em] italic leading-none">Intelligence Sources</h4>
                 <div className="flex flex-wrap gap-3 md:gap-6 lg:gap-10">
                   {synthesis.groundingSources.map((source, i) => (
                     <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="px-4 md:px-8 py-2 md:py-5 bg-white/[0.01] border border-white/5 rounded-full text-[8px] md:text-xs text-sky-400 hover:text-white hover:bg-sky-400/10 transition-all font-mono tracking-widest flex items-center gap-2 md:gap-4 shadow-inner">
                       <span className="opacity-20 text-sm md:text-lg leading-none">🔱</span> {source.title}
                     </a>
                   ))}
                 </div>
              </div>
            )}
            
            <ActionRoadmap steps={synthesis.actionTimeline} />
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-[#010409] text-slate-200">
      <CustomCursor />
      <aside className="w-full h-14 md:h-full md:w-16 lg:w-24 xl:w-80 glass-rail flex flex-row md:flex-col items-center md:items-stretch p-1 md:p-4 lg:p-6 xl:p-8 z-50 shadow-[0_40px_120px_rgba(0,0,0,0.95)] transition-all duration-700 shrink-0">
        <div className="flex items-center gap-2 md:gap-4 mb-0 md:mb-12 lg:mb-16 px-2 md:px-4 cursor-pointer group shrink-0" onClick={() => setShowInputPanel(true)}>
          <div className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-sky-400 to-indigo-700 rounded-lg md:rounded-[0.75rem] lg:rounded-[1rem] flex items-center justify-center font-bold text-white shadow-2xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-1000 relative overflow-hidden flex-shrink-0">
             <div className="absolute inset-0 bg-white/10 animate-pulse" />
             <span className="text-lg md:text-2xl lg:text-4xl relative z-10 serif-italic leading-none">W</span>
          </div>
          <div className="hidden xl:block">
            <div className="font-bold text-lg md:text-xl lg:text-2xl tracking-widest gradient-text serif-italic leading-none">WAVE</div>
            <div className="text-[8px] lg:text-[10px] font-mono text-slate-600 uppercase tracking-widest mt-1 italic font-medium leading-none">Causal Architect</div>
          </div>
        </div>

        <nav className="flex-1 flex flex-row md:flex-col items-center md:items-stretch justify-around md:justify-start md:space-y-2 lg:space-y-4 overflow-x-auto md:overflow-y-auto no-scrollbar px-2 md:px-0">
          <NavItem icon="💠" label="Hub" active={showInputPanel} onClick={() => setShowInputPanel(true)} />
          <NavItem icon="🔱" label="Nexus" active={!showInputPanel && viewMode === 'DASHBOARD'} onClick={() => { setShowInputPanel(false); setViewMode('DASHBOARD'); }} />
          <NavItem icon="📊" label="Wave" active={!showInputPanel && viewMode === 'PREDICTION'} onClick={() => { setShowInputPanel(false); setViewMode('PREDICTION'); }} />
          <NavItem icon="📡" label="Data" active={!showInputPanel && viewMode === 'INGESTION'} onClick={() => { setShowInputPanel(false); setViewMode('INGESTION'); }} />
          <NavItem icon="🧿" label="Sims" active={!showInputPanel && viewMode === 'SIMULATIONS'} onClick={() => { setShowInputPanel(false); setViewMode('SIMULATIONS'); }} />
          <NavItem icon="⚖️" label="Audit" active={!showInputPanel && viewMode === 'AUDIT'} onClick={() => { setShowInputPanel(false); setViewMode('AUDIT'); }} />
          <NavItem icon="🐚" label="Live" active={!showInputPanel && viewMode === 'LIVE'} onClick={() => { setShowInputPanel(false); setViewMode('LIVE'); }} />
        </nav>

        <div className="hidden md:flex mt-auto pt-4 lg:pt-8 border-t border-white/5 flex-col space-y-4 lg:space-y-6">
          {synthesis && (
            <button onClick={speakVerdict} disabled={isPlayingAudio} className="w-full py-2 lg:py-4 px-3 lg:px-4 rounded-full glass text-[7px] lg:text-[10px] font-mono tracking-widest uppercase text-sky-400 hover:bg-sky-400/10 transition-all border border-sky-400/20 hover:border-sky-400/70 shadow-3xl leading-none">
              {isPlayingAudio ? 'Active' : 'Synthesis'}
            </button>
          )}
          
          <div className="flex flex-col items-center gap-2 lg:gap-4">
             <div className="flex flex-col items-center gap-1">
                <div className="flex items-center justify-center gap-1 lg:gap-3">
                   <div className="w-1 h-1 rounded-full bg-sky-400 animate-pulse shadow-[0_0_10px_#0ea5e9]" />
                   <span className="hidden xl:inline text-[7px] lg:text-[8px] font-mono text-slate-500 uppercase tracking-widest italic font-semibold leading-none">SIGNAL_LOCK_V15.0</span>
                </div>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
             </div>
             <div className="hidden xl:block px-2 text-center">
               <div className="text-[6px] font-mono text-slate-800 leading-relaxed uppercase tracking-[0.05em] opacity-30 italic">
                 CAUSAL FABRIC ENGINE PROBABILISTIC
               </div>
             </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 relative flex flex-col overflow-hidden">
        {showInputPanel && (
          <div className="absolute inset-0 z-40 bg-[#010409]/98 backdrop-blur-3xl p-4 md:p-12 lg:p-16 overflow-y-auto flex flex-col items-center custom-scrollbar">
            <div className="max-w-[70rem] w-full space-y-8 md:space-y-24 animate-in fade-in zoom-in-95 duration-[2s] pb-48 text-center">
              <div className="space-y-4 md:space-y-12 py-8 md:py-16">
                <h1 className="text-[12vw] lg:text-[8rem] font-light tracking-tighter gradient-text leading-none select-none serif-italic">WAVE</h1>
                <p className="text-[8px] md:text-lg font-mono text-slate-600 uppercase tracking-widest opacity-40 italic leading-none">Omni-Reality Engine</p>
              </div>

              <form onSubmit={handleAnalyze} className="space-y-8 md:space-y-16 glass p-6 md:p-16 rounded-[1.5rem] md:rounded-[4rem] border border-white/5 text-left shadow-[0_60px_120px_rgba(0,0,0,1)] hover:border-white/10 transition-all duration-1000 relative oceanic-glow overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[60rem] h-[60rem] bg-sky-500/5 blur-[150px] pointer-events-none rounded-full" />
                <div className="space-y-6 md:space-y-12 relative z-10">
                  <div className="space-y-3 md:space-y-6">
                    <label className="text-[8px] md:text-xs font-mono text-slate-500 uppercase tracking-widest ml-4 md:ml-10 italic font-medium leading-none">Strategic Vector Target</label>
                    <textarea value={situation} onChange={(e) => setSituation(e.target.value)} placeholder="Identify the structural shift..." className="w-full bg-white/[0.01] border border-white/5 rounded-[1rem] md:rounded-[2.5rem] py-4 md:py-8 px-4 md:px-10 focus:border-sky-400/50 outline-none text-base md:text-2xl min-h-[120px] md:min-h-[200px] transition-all placeholder:text-slate-900 font-light leading-snug serif-italic shadow-inner" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
                     <div className="space-y-3 md:space-y-5">
                       <label className="text-[7px] md:text-xs font-mono text-slate-500 uppercase tracking-widest ml-4 md:ml-10 italic font-medium leading-none">User Persona</label>
                       <select value={persona} onChange={(e) => setPersona(e.target.value as UserPersona)} className="w-full bg-white/5 border border-white/5 rounded-full md:rounded-[2rem] p-4 md:p-6 outline-none text-[8px] md:text-sm font-mono tracking-widest appearance-none hover:border-sky-400/50 transition-all cursor-pointer shadow-inner">
                          <option value="MARKETER">MARKETER (Alerts + Viral Score)</option>
                          <option value="TRADER">TRADER (Momentum + Risk)</option>
                          <option value="RESEARCHER">RESEARCHER (Causal + Explainable)</option>
                          <option value="STRATEGIST">STRATEGIST (Omni-Synthesis)</option>
                       </select>
                     </div>
                     <div className="space-y-3 md:space-y-5">
                       <label className="text-[7px] md:text-xs font-mono text-slate-500 uppercase tracking-widest ml-4 md:ml-10 italic font-medium leading-none">Temporal Window</label>
                       <select value={horizon} onChange={(e) => setHorizon(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-full md:rounded-[2rem] p-4 md:p-6 outline-none text-[8px] md:text-sm font-mono tracking-widest appearance-none hover:border-sky-400/50 transition-all cursor-pointer shadow-inner">
                          <option>Tactical (1-5 years)</option>
                          <option>Strategic (10-25 years)</option>
                          <option>Legacy (Multi-Century)</option>
                       </select>
                     </div>
                  </div>
                </div>

                <div className="pt-8 md:pt-16 flex flex-col items-center gap-6 md:gap-10">
                  <label className="flex items-center gap-3 md:gap-6 cursor-pointer group">
                    <div className="relative">
                      <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="w-5 h-5 md:w-6 md:h-6 rounded-full border-white/10 bg-black/40 text-sky-500 focus:ring-sky-500 transition-all cursor-pointer" />
                    </div>
                    <span className="text-[7px] md:text-xs font-mono text-slate-500 uppercase tracking-widest group-hover:text-slate-200 transition-colors italic leading-none">Authorize Omni-Reality activation</span>
                  </label>

                  <button type="submit" disabled={isAnalyzing || !termsAccepted} className="w-full group relative overflow-hidden bg-gradient-to-r from-sky-600 to-indigo-900 py-4 md:py-8 rounded-full font-bold tracking-[0.6em] md:tracking-[1.5em] uppercase shadow-[0_20px_60px_rgba(14,165,233,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-30">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10 text-base md:text-xl serif-italic leading-none">{isAnalyzing ? "Processing Fabric..." : "Invoke Synthesis"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <section className="flex-1 overflow-y-auto p-3 md:p-8 lg:p-10 custom-scrollbar relative">
          {isAnalyzing ? (
            <div className="h-full flex flex-col items-center justify-center space-y-8 md:space-y-16 animate-pulse">
              <div className="relative group">
                <div className="w-[6rem] h-[6rem] md:w-[14rem] md:h-[14rem] lg:w-[20rem] lg:h-[20rem] rounded-full border-t-[3px] md:border-t-[6px] border-sky-400 animate-spin flex items-center justify-center shadow-[0_0_60px_rgba(14,165,233,0.25)]" />
                <div className="absolute inset-0 flex items-center justify-center text-4xl md:text-7xl group-hover:scale-110 transition-transform duration-[4s] grayscale-[0.6] opacity-80 leading-none">🐚</div>
              </div>
              <div className="text-center space-y-6 max-w-4xl">
                <p className="text-sky-300 font-mono tracking-widest uppercase text-[9px] md:text-base italic leading-loose select-none text-glow-cyan px-4">{ANALYSIS_PHASES[phaseIdx]}</p>
                <div className="flex gap-3 md:gap-8 justify-center">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-1 md:w-2 bg-sky-400/50 rounded-full animate-bounce shadow-[0_0_10px_#0ea5e9]" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>
          ) : !showInputPanel && synthesis && renderContent()}
        </section>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: string, label: string, active: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`flex items-center gap-2 md:gap-3 p-2 md:p-3 lg:p-4 xl:p-6 rounded-full lg:rounded-[3rem] transition-all relative group overflow-hidden shrink-0 ${active ? 'bg-sky-500/15 text-white border border-sky-500/50 shadow-2xl scale-[1.06] oceanic-glow' : 'text-slate-700 hover:text-slate-300 hover:bg-white/[0.04]'}`}>
    {active && <div className="absolute left-0 top-0 bottom-0 w-0.5 md:w-1 bg-sky-400 rounded-r-full shadow-[0_0_30px_#0ea5e9] hidden md:block" />}
    <span className={`text-lg md:text-2xl lg:text-3xl xl:text-4xl transition-all duration-[1.5s] ${active ? 'grayscale-0 rotate-0 scale-110' : 'grayscale opacity-15 -rotate-12 group-hover:rotate-0 group-hover:opacity-100 group-hover:grayscale-0'}`}>{icon}</span>
    <span className="hidden xl:block text-[8px] lg:text-[14px] font-bold tracking-widest uppercase text-left leading-none serif-italic font-medium">{label}</span>
  </button>
);

export default App;
