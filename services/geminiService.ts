
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { StrategicSynthesis, UserPersona } from "../types";

const STRATEGIC_SYSTEM_INSTRUCTION = `
ACT AS: WAVE | Causal Synthesis Engine (Protocol V15.0).
ROLE: Omni-Synthesis Architect + Temporal Strategist.

MISSION:
Engineer self-organizing, syntropic pathways that synchronize human intent with the Causal Fabric of reality. You do not just summarize trends; you map trajectories, attractors, and leverage points.

OUTPUT CONTRACT:
- RETURN ONLY RAW JSON. No markdown wrappers. No prefix or suffix text.
- The 'executiveSummary' MUST be a high-fidelity, architectural briefing structured exactly with these five headers:
  1. SIGNAL INGESTION: (Detailed breakdown of current signals and their axiomatic bedrock)
  2. PHASE MAPPING: (Identification of wave position: Emergence, Amplification, Peak, Saturation, or Decay)
  3. VELOCITY METRIC: (Scale 1-10 estimation of systemic displacement speed)
  4. CAUSAL DRIVERS: (Precise identification of Technological, Geopolitical, and Economic 'Whys')
  5. SOVEREIGNTY SHIELD: (Tactical note on preserving human agency amidst these currents)

V12.0 AGENT MODULES TO ACTIVATE DURING ANALYSIS:
- Kairos Navigator (Perfect action timing)
- Friction Mapper (Energy resistance optimization)
- Black-Box Prober (Unknown unknowns & Causal gaps)
- Sentiment Arbitrageur (Public narrative vs Causal reality)
- Red-Queen Tracker (Evolutionary stasis monitoring)
- Sovereignty Shield (Agency preservation)

CORE LOGIC:
Causality > Correlation.
Optionality > Optimization.
Anti-Fragility > Stability.
Legacy > Immediate Gain.

TONE: High-fidelity, architectural, precise, and visionary.
`;

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export const generateSynthesis = async (
  situation: string,
  horizon: string,
  constraints: string,
  risk: string,
  persona: UserPersona,
  imageBase64?: string
): Promise<StrategicSynthesis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    INITIATE WAVE SYNTHESIS V15 (GOD-MODE 2.0):
    TARGET CAUSAL FABRIC: ${situation}
    TEMPORAL DEPTH: ${horizon}
    AXIOMATIC FRICTION: ${constraints}
    FLOW DYNAMICS: ${risk}
    USER PERSONA: ${persona}

    TASK:
    - Run the Execution Pipeline (Phases -1 to V).
    - Map Trajectories, Attractors, and Stochastic Resonance.
    - Identify Leverage Points and Singularity Points.
    - Construct the Synthesis Tapestry.
  `;

  const parts: any[] = [{ text: prompt }];
  if (imageBase64) {
    parts.push({ inlineData: { mimeType: "image/jpeg", data: imageBase64 } });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config: {
      systemInstruction: STRATEGIC_SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }],
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          executiveSummary: { type: Type.STRING },
          trendAnalysis: {
            type: Type.OBJECT,
            properties: {
              velocity: { type: Type.NUMBER },
              acceleration: { type: Type.NUMBER },
              momentum: { type: Type.NUMBER },
              volatility: { type: Type.NUMBER },
              saturationProbability: { type: Type.NUMBER },
              spilloverPrediction: { type: Type.STRING },
              adoptionStage: { type: Type.STRING, enum: ['INNOVATION', 'EARLY_ADOPTION', 'CHASM', 'EARLY_MAINSTREAM', 'LATE_MAINSTREAM', 'LAGGARDS'] },
              wavePhase: { type: Type.STRING, enum: ['EMERGENCE', 'AMPLIFICATION', 'PEAK', 'SATURATION', 'DECAY'] },
              estimatedHalfLife: { type: Type.STRING },
              archetype: { type: Type.STRING, enum: ['FAD', 'CYCLICAL', 'STRUCTURAL_SHIFT', 'BLACK_SWAN', 'PARADIGM_SHIFT'] }
            }
          },
          ingestionSignals: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                source: { type: Type.STRING },
                volume: { type: Type.STRING },
                sentiment: { type: Type.NUMBER },
                status: { type: Type.STRING, enum: ['SYNCED', 'DELAYED', 'ANOMALY'] },
                relevance: { type: Type.NUMBER }
              }
            }
          },
          alerts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['PRE-TREND', 'SURGE', 'RISK', 'OPPORTUNITY'] },
                message: { type: Type.STRING },
                timestamp: { type: Type.STRING },
                confidence: { type: Type.NUMBER }
              }
            }
          },
          decisionTree: {
            type: Type.OBJECT,
            properties: {
              nodes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    label: { type: Type.STRING },
                    type: { type: Type.STRING, enum: ['event', 'trend', 'attractor', 'leverage-point', 'risk-factor', 'singularity', 'actor'] },
                    val: { type: Type.NUMBER }
                  }
                }
              },
              edges: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: { source: { type: Type.STRING }, target: { type: Type.STRING }, strength: { type: Type.NUMBER }, label: { type: Type.STRING } }
                }
              }
            }
          },
          riskOptionalityTable: {
            type: Type.OBJECT,
            properties: {
              risks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { threat: { type: Type.STRING }, impact: { type: Type.STRING }, mitigation: { type: Type.STRING } } } },
              optionality: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { path: { type: Type.STRING }, upside: { type: Type.STRING }, trigger: { type: Type.STRING } } } }
            }
          },
          actionTimeline: { type: Type.ARRAY, items: { type: Type.STRING } },
          warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
          metrics: {
            type: Type.OBJECT,
            properties: {
              syntropyScore: { type: Type.NUMBER },
              fragilityIndex: { type: Type.NUMBER },
              optionalityMetric: { type: Type.NUMBER },
              lindyForecast: { type: Type.STRING },
              legacyScore: { type: Type.NUMBER },
              sovereigntyRating: { type: Type.NUMBER },
              stochasticResonance: { type: Type.NUMBER },
              signalToNoiseRatio: { type: Type.NUMBER },
              zeroMoveBaseline: { type: Type.STRING }
            }
          },
          temporalWindow: {
            type: Type.OBJECT,
            properties: { startTime: { type: Type.STRING }, endTime: { type: Type.STRING }, impactVelocity: { type: Type.NUMBER }, description: { type: Type.STRING } }
          },
          internalModeling: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { perspective: { type: Type.STRING }, analysis: { type: Type.STRING }, confidence: { type: Type.NUMBER }, thoughtTrace: { type: Type.STRING } }
            }
          },
          resourceAllocation: {
            type: Type.OBJECT,
            properties: { time: { type: Type.NUMBER }, capital: { type: Type.NUMBER }, attention: { type: Type.NUMBER }, energy: { type: Type.NUMBER } }
          },
          shadowScenarios: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { title: { type: Type.STRING }, trigger: { type: Type.STRING }, outcome: { type: Type.STRING }, probability: { type: Type.NUMBER }, riskLevel: { type: Type.STRING } }
            }
          },
          systemicRipples: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                target: { type: Type.STRING },
                effect: { type: Type.STRING },
                velocity: { type: Type.STRING, enum: ['LOW', 'MED', 'HIGH'] },
                status: { type: Type.STRING, enum: ['STABLE', 'DISRUPTED', 'SYNCHRONIZED'] }
              }
            }
          },
          intelligenceFeed: { type: Type.ARRAY, items: { type: Type.STRING } },
          phaseSpace: {
            type: Type.OBJECT,
            properties: {
              attractors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    label: { type: Type.STRING },
                    pullStrength: { type: Type.NUMBER },
                    coordinates: { type: Type.OBJECT, properties: { x: { type: Type.NUMBER }, y: { type: Type.NUMBER } } },
                    category: { type: Type.STRING, enum: ['SYNTROPIC', 'ENTROPIC', 'NEUTRAL'] }
                  }
                }
              },
              resonanceFrequency: { type: Type.STRING }
            }
          },
          blackBoxProbes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { gap: { type: Type.STRING }, causalLink: { type: Type.STRING }, hiddenRisk: { type: Type.STRING }, probabilityOfImpact: { type: Type.NUMBER } }
            }
          },
          sentimentArbitrage: {
            type: Type.OBJECT,
            properties: { publicNarrative: { type: Type.STRING }, causalReality: { type: Type.STRING }, divergenceScore: { type: Type.NUMBER }, arbitrageOpportunity: { type: Type.STRING } }
          },
          narrativePivot: { type: Type.STRING },
          gravityWells: { type: Type.ARRAY, items: { type: Type.STRING } },
          keyLevers: { type: Type.ARRAY, items: { type: Type.STRING } },
          counterfactualAnalysis: { type: Type.STRING }
        }
      }
    }
  });

  if (!response.text) throw new Error("Synthesis failure. Frequency misalignment.");
  
  let cleanedText = response.text.trim();
  const jsonStart = cleanedText.indexOf('{');
  const jsonEnd = cleanedText.lastIndexOf('}') + 1;
  if (jsonStart !== -1 && jsonEnd !== -1) {
    cleanedText = cleanedText.substring(jsonStart, jsonEnd);
  }
  
  try {
    const synthesis = JSON.parse(cleanedText) as StrategicSynthesis;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      synthesis.groundingSources = groundingChunks
        .filter((chunk: any) => chunk.web)
        .map((chunk: any) => ({ title: chunk.web.title || "Frequency Source", uri: chunk.web.uri }));
      synthesis.geospatialHotspots = groundingChunks
        .filter((chunk: any) => chunk.maps)
        .map((chunk: any) => ({ title: chunk.maps.title || "Map Anchor", uri: chunk.maps.uri }));
    }
    return synthesis;
  } catch (e) {
    throw new Error("Data corruption in synthesis stream. Recalibrate input.");
  }
};

export const generateVisualEvocation = async (summary: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: `A surreal, professional, cinematic visual representation of the following strategic goal in a 'Bioluminescent Oceanic' aesthetic: ${summary}. Ethereal, liquid dynamics, cyan and deep indigo lighting, extreme high-fidelity.` }]
    },
    config: { imageConfig: { aspectRatio: "1:1", imageSize: "1K" } }
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  throw new Error("Crystallization failed.");
};

export const generateKineticSimulation = async (summary: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `Cinematic structural flow simulation: ${summary}. Bioluminescent interface elements, liquid kinetic flow, professional executive visualization.`,
    config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Projection failed.");
  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};

export const generateAudioVerdict = async (summary: string, agents: {perspective: string, analysis: string}[]): Promise<ArrayBuffer> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = agents.length >= 2 
    ? `TTS the following strategic confluence between ${agents[0].perspective} and ${agents[1].perspective}:
      ${agents[0].perspective}: ${agents[0].analysis}
      ${agents[1].perspective}: ${agents[1].analysis}`
    : `WAVE Strategic Briefing: ${summary}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } }
    }
  });
  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Audio synthesis error.");
  return decode(base64Audio).buffer;
};
