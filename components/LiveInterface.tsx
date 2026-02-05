
import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

const SAMPLE_RATE = 16000;
const OUTPUT_SAMPLE_RATE = 24000;

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const LiveInterface: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState<{ role: string; text: string }[]>([]);
  const [isCameraOn, setIsCameraOn] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sessionRef = useRef<any>(null);
  const audioContextInRef = useRef<AudioContext | null>(null);
  const audioContextOutRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const transcriptionRef = useRef<{ input: string; output: string }>({ input: '', output: '' });
  const intervalRef = useRef<number | null>(null);

  const stopLive = () => {
    setIsActive(false);
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
  };

  const startLive = async () => {
    setIsActive(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextInRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: SAMPLE_RATE });
    audioContextOutRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: OUTPUT_SAMPLE_RATE });

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          const source = audioContextInRef.current!.createMediaStreamSource(stream);
          const scriptProcessor = audioContextInRef.current!.createScriptProcessor(4096, 1, 1);
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const pcmBlob = {
              data: encode(new Uint8Array(int16.buffer)),
              mimeType: 'audio/pcm;rate=16000',
            };
            sessionPromise.then(session => {
              session.sendRealtimeInput({ media: pcmBlob });
            });
          };
          source.connect(scriptProcessor);
          scriptProcessor.connect(audioContextInRef.current!.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
          if (message.serverContent?.outputTranscription) {
            transcriptionRef.current.output += message.serverContent.outputTranscription.text;
          } else if (message.serverContent?.inputTranscription) {
            transcriptionRef.current.input += message.serverContent.inputTranscription.text;
          }

          if (message.serverContent?.turnComplete) {
            setTranscription(prev => [
              ...prev,
              { role: 'user', text: transcriptionRef.current.input },
              { role: 'model', text: transcriptionRef.current.output }
            ].filter(t => t.text.trim()));
            transcriptionRef.current = { input: '', output: '' };
          }

          const audioBase64 = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (audioBase64 && audioContextOutRef.current) {
            const ctx = audioContextOutRef.current;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const buffer = await decodeAudioData(decode(audioBase64), ctx, OUTPUT_SAMPLE_RATE, 1);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }

          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => s.stop());
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onclose: () => setIsActive(false),
        onerror: (e) => console.error("Live Error:", e),
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
        systemInstruction: "You are the Nexus Causal Architect. You provide real-time strategic insights through voice using the Zenith Protocol. Be concise, profound, and analytical. Use a slightly technical, authoritative tone.",
        outputAudioTranscription: {},
        inputAudioTranscription: {},
      }
    });

    sessionRef.current = await sessionPromise;

    // Optional Camera Streaming
    if (isCameraOn && videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      intervalRef.current = window.setInterval(() => {
        if (!ctx) return;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        canvas.toBlob(async (blob) => {
          if (blob) {
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64 = (reader.result as string).split(',')[1];
              sessionRef.current?.sendRealtimeInput({
                media: { data: base64, mimeType: 'image/jpeg' }
              });
            };
            reader.readAsDataURL(blob);
          }
        }, 'image/jpeg', 0.6);
      }, 1000);
    }
  };

  useEffect(() => {
    return () => stopLive();
  }, []);

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
      setIsCameraOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCameraOn(true);
        }
      } catch (e) {
        console.error("Camera error:", e);
      }
    }
  };

  return (
    <div className="h-full flex flex-col space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center glass p-8 rounded-[2.5rem] border border-white/10">
        <div>
          <h2 className="text-3xl font-light italic gradient-text">Omni-Kinetic Link</h2>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Real-Time Synthesis Stream</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={toggleCamera}
            className={`px-6 py-3 rounded-2xl font-mono text-[10px] tracking-widest uppercase transition-all border ${isCameraOn ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-white/5 border-white/10 text-gray-500'}`}
          >
            {isCameraOn ? 'Vision Active' : 'Enable Vision'}
          </button>
          <button 
            onClick={isActive ? stopLive : startLive}
            className={`px-10 py-3 rounded-2xl font-mono text-[10px] tracking-widest uppercase transition-all shadow-xl ${isActive ? 'bg-red-500/20 border border-red-500/40 text-red-400' : 'bg-cyan-500 text-black font-bold'}`}
          >
            {isActive ? 'Terminate Link' : 'Initialize Live Link'}
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        <div className="lg:col-span-2 flex flex-col space-y-8">
          <div className="flex-1 glass rounded-[3rem] border border-white/5 relative overflow-hidden flex flex-col p-10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">Temporal Intelligence Stream</span>
              <div className={`flex items-center gap-2 ${isActive ? 'opacity-100' : 'opacity-20'}`}>
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-[9px] font-mono text-cyan-400">RECEIVING</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 pr-4">
              {transcription.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center opacity-20 italic font-light text-gray-400">
                  <span className="text-4xl mb-4">💬</span>
                  Establish link to begin synthesis.
                </div>
              )}
              {transcription.map((t, i) => (
                <div key={i} className={`flex flex-col ${t.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] font-mono text-gray-600 uppercase mb-2 px-2">{t.role}</span>
                  <div className={`max-w-[80%] p-6 rounded-3xl text-sm leading-relaxed ${
                    t.role === 'user' ? 'bg-white/5 text-cyan-100 border border-cyan-500/10' : 'bg-cyan-500/5 text-gray-300 border border-white/5'
                  }`}>
                    {t.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-8">
          <div className="aspect-video glass rounded-[2.5rem] border border-white/5 overflow-hidden bg-black relative">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-60" />
            <canvas ref={canvasRef} className="hidden" />
            {!isCameraOn && (
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <span className="text-6xl">👁️</span>
              </div>
            )}
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[8px] font-mono uppercase text-gray-400 tracking-tighter">
                FRAME_INPUT
              </div>
            </div>
          </div>

          <div className="flex-1 glass rounded-[2.5rem] border border-white/5 p-8 flex flex-col items-center justify-center text-center">
            <div className="relative mb-8">
              <div className={`w-32 h-32 rounded-full border border-cyan-500/20 flex items-center justify-center ${isActive ? 'animate-pulse' : ''}`}>
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center ${isActive ? 'scale-110 shadow-[0_0_50px_#06b6d444]' : 'opacity-40'} transition-all duration-1000`}>
                  <div className={`w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center ${isActive ? 'animate-ping' : ''}`}>
                    <span className="text-black font-bold">W</span>
                  </div>
                </div>
              </div>
              {isActive && (
                <div className="absolute -inset-8 border border-cyan-500/5 rounded-full animate-spin-slow" />
              )}
            </div>
            
            <h3 className="text-xl font-bold gradient-text mb-4 uppercase tracking-tighter">Resonance Core</h3>
            <p className="text-xs text-gray-500 font-light italic leading-relaxed px-4">
              "The Causal Fabric responds only to intention synchronized with the Kairos window."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveInterface;
