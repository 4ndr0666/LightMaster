import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { Flow } from 'flow-sdk';
import { motion, AnimatePresence } from 'motion/react';
import { HudCanvas } from './components/HudCanvas';
import { HudPanel } from './components/HudPanel';
import { HudStatus } from './components/HudStatus';
import { 
  LIGHTING_PHYSICS_MANIFEST, 
  CAMERA_BODY_MANIFEST, 
  LENS_MANIFEST, 
  APERTURE_MANIFEST, 
  ENVIRONMENT_MANIFEST,
  STYLING_MANIFEST,
  CINEMA_LOG_MANIFEST,
  COLOR_SPACE_MANIFEST,
  EMULSION_MANIFEST,
  ABERRATION_MANIFEST,
  COATING_MANIFEST,
  PARTICULATE_MANIFEST,
  WIND_MANIFEST,
  PHOTONIC_ENERGY_MANIFEST,
  RAY_TRACING_MANIFEST,
  LIGHTING_PRESETS
} from './constants';

const DEFAULT_MODEL = '🍌 Nano Banana Pro';
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export interface LightVector {
  start: { x: number; y: number };
  end: { x: number; y: number };
}

export default function App() {
  const [sourceMedia, setSourceMedia] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [detectedRatio, setDetectedRatio] = useState<AspectRatio>('1:1');
  const [lastExecutedPrompt, setLastExecutedPrompt] = useState<string>("");
  
  // UI State
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const leftSidebarRef = useRef<HTMLDivElement>(null);
  const rightSidebarRef = useRef<HTMLDivElement>(null);

  // Segment State (Control Independence)
  const [enabledSegments, setEnabledSegments] = useState<Record<string, boolean>>({
    photometrics: true,
    optics: true,
    atmosphere: true,
    artistry: true
  });

  const toggleSegment = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEnabledSegments(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Photometric Settings
  const [activeVector, setActiveVector] = useState<LightVector | null>(null);
  const [model, setModel] = useState(DEFAULT_MODEL);
  
  // Decoupled Identity Logic
  const [coreIdentity, setCoreIdentity] = useState("dramatic_studio_lighting_camera_left");
  const [keyPhysics, setKeyPhysics] = useState("dramatic_studio_lighting_camera_left");
  
  const [intensity, setIntensity] = useState(70);
  const [kelvins, setKelvins] = useState(5600);
  
  // Ray Tracing Settings
  const [rtSource, setRtSource] = useState('SINGLE_CONICAL_SPOTLIGHT');
  const [rtFalloff, setRtFalloff] = useState('AGGRESSIVE_INVERSE_SQUARE');
  const [rtBounce, setRtBounce] = useState('SINGLE_BOUNCE_GLOBAL_ILLUMINATION');

  // Optics Settings
  const [cameraBody, setCameraBody] = useState('Canon EOS 5D Mark IV');
  const [lensChoice, setLensChoice] = useState('Canon EF 100mm f/2.8L Macro');
  const [apertureChoice, setApertureChoice] = useState('f/2.8');
  const [aberration, setAberration] = useState('NONE');
  const [coating, setCoating] = useState('MULTI_COATED_MODERN');

  // Atmosphere Settings
  const [environmentSetting, setEnvironmentSetting] = useState('STUDIO_DARKNESS');
  const [particulate, setParticulate] = useState('CLEAR_ATMOSPHERE');
  const [wind, setWind] = useState('wind_velocity_zero');
  const [photonicEnergy, setPhotonicEnergy] = useState('SUBSURFACE_SCATTERING');

  // Artistry Settings
  const [stylingChoice, setStylingChoice] = useState('NEUTRAL_STUDIO');
  const [cinemaProfile, setCinemaProfile] = useState('NEUTRAL');
  const [colorSpace, setColorSpace] = useState('Rec_709_Broadcast');
  const [emulsion, setEmulsion] = useState('digital_sensor_clean');

  // Apply Lighting Preset
  const applyPreset = (settings: any) => {
    if (settings.keyPhysics) {
      setCoreIdentity(settings.keyPhysics); // Set the permanent identity for the session/preset
      setKeyPhysics(settings.keyPhysics);   // Set the initial physics state
    }
    if (settings.intensity !== undefined) setIntensity(settings.intensity);
    if (settings.kelvins !== undefined) setKelvins(settings.kelvins);
    if (settings.stylingChoice) setStylingChoice(settings.stylingChoice);
    if (settings.rtSource) setRtSource(settings.rtSource);
    
    // Auto-open Photometrics panel on preset apply
    setActivePanel('photometrics');
  };

  // Live Schema Calculation for Log View
  const liveSchema = useMemo(() => {
    const schema: any = {
      "!SYSTEM_INIT": { "BIOMETRIC_LOCK": "TRUE", "STRUCTURAL_NON_DEVIATION": "MAXIMUM" }
    };

    if (enabledSegments.photometrics) {
      schema["!PHOTOMETRIC_PROTOCOL"] = {
        "CORE_IDENTIFIER": coreIdentity.toUpperCase(),
        "BRAND_SPECIFICATION": LIGHTING_PHYSICS_MANIFEST[coreIdentity],
        "LUMINANCE_INTENSITY": `${intensity}%`,
        "KELVIN_TARGET": `${kelvins}K`,
        "VECTOR_LOCK": activeVector ? `COORD_${Math.round(activeVector.start.x * 100)}_${Math.round(activeVector.start.y * 100)}` : "AMBIENT",
        "SYSTEM_RAY_TRACING": {
          "EMITTER": rtSource,
          "FALLOFF_LOGIC": rtFalloff,
          "BOUNCE_DEPTH": rtBounce,
          "PATTERN_SCHEMA": keyPhysics.toUpperCase() // Sub-tuning identifier
        }
      };
    }

    if (enabledSegments.optics) {
      schema["!OPTICAL_ENGINE"] = {
        "HARDWARE_IDENTIFIER": {
          "BODY": cameraBody, 
          "OPTIC": lensChoice, 
          "DIAPHRAGM": apertureChoice
        },
        "PHYSICAL_ANOMALIES": ABERRATION_MANIFEST[aberration],
        "GLASS_COATING": coating
      };
    }

    if (enabledSegments.atmosphere) {
      schema["!SPATIAL_DYNAMICS"] = {
        "ENVIRONMENT_CORE": environmentSetting,
        "PARTICULATE_DATA": particulate,
        "WIND_VECTORS": wind,
        "PHOTONIC_MODEL": photonicEnergy
      };
    }

    if (enabledSegments.artistry) {
      schema["!EDITORIAL_PROTOCOL"] = {
        "STYLING_CORE": stylingChoice,
        "COLOR_SCIENCE": {
          "TRANSFER_LOG": cinemaProfile,
          "CHROMA_SPACE": colorSpace,
          "EMULSION_GRAIN": emulsion
        },
        "PROCESSING_KERNEL": model
      };
    }

    return schema;
  }, [enabledSegments, coreIdentity, rtSource, rtFalloff, rtBounce, activeVector, intensity, kelvins, keyPhysics, cameraBody, lensChoice, apertureChoice, aberration, coating, environmentSetting, particulate, wind, photonicEnergy, stylingChoice, cinemaProfile, colorSpace, emulsion, model]);

  // Global Outside Click Handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activePanel) {
        const isPanelClick = panelRef.current?.contains(event.target as Node);
        const isLeftSidebarClick = leftSidebarRef.current?.contains(event.target as Node);
        const isRightSidebarClick = rightSidebarRef.current?.contains(event.target as Node);
        const isDropdownMenu = (event.target as HTMLElement).closest('.hud-dropdown-menu');
        
        if (!isPanelClick && !isLeftSidebarClick && !isRightSidebarClick && !isDropdownMenu) {
          setActivePanel(null);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activePanel]);

  useEffect(() => {
    const id = 'hud-styling-css';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Roboto+Mono:wght@400;500;700&display=swap');
      
      :root {
        --cyan-glow: #00ffff;
        --cyan-dark: #008b8b;
        --hud-bg: rgba(14, 14, 14, 0.85);
      }

      body {
        background-color: #0e0e0e;
        color: white;
        font-family: 'Roboto Mono', monospace;
        overflow: hidden;
      }

      .hud-heading { font-family: 'Cinzel Decorative', serif; }
      .hud-mono { font-family: 'Roboto Mono', monospace; }
      .hud-border { border: 1px solid rgba(0, 255, 255, 0.3); box-shadow: 0 0 10px rgba(0, 255, 255, 0.1); }
      .hud-text-glow { text-shadow: 0 0 8px rgba(0, 255, 255, 0.6); }
      .hud-scanline { background: linear-gradient(to bottom, transparent 50%, rgba(0, 255, 255, 0.05) 50%); background-size: 100% 4px; pointer-events: none; }
      .hud-corner { clip-path: polygon(0 10px, 10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%); }

      input[type=range] { -webkit-appearance: none; appearance: none; background: transparent; width: 100%; cursor: pointer; padding: 8px 0; }
      input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 2px; background: rgba(0, 255, 255, 0.2); }
      input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 12px; height: 12px; background: var(--cyan-glow); box-shadow: 0 0 10px var(--cyan-glow); margin-top: -5px; cursor: grab; }
      
      .dark-scrollbar::-webkit-scrollbar { width: 4px; }
      .dark-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .dark-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 255, 255, 0.3); }

      @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      .hud-blink { animation: blink 1s infinite; }

      .animate-in { animation: hud-fade-in 0.3s ease-out forwards; }
      @keyframes hud-fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

      .progress-bar-fill {
        background: linear-gradient(90deg, #00ffff, #008b8b);
        box-shadow: 0 0 15px #00ffff;
        transition: width 0.3s ease-out;
      }
    `;
    document.head.appendChild(style);
  }, []);

  const handleSelectMedia = async () => {
    try {
      const media = await Flow.media.select({ filter: 'image' });
      const img = new Image();
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight;
        const targets: { label: AspectRatio; value: number }[] = [
          { label: '16:9', value: 16 / 9 }, { label: '4:3', value: 4 / 3 },
          { label: '1:1', value: 1 }, { label: '3:4', value: 3 / 4 }, { label: '9:16', value: 9 / 16 },
        ];
        setDetectedRatio(targets.reduce((prev, curr) => Math.abs(curr.value - ratio) < Math.abs(prev.value - ratio) ? curr : prev).label);
        setSourceMedia(media);
        setResults([]);
        setActiveVector(null);
        setActivePanel('photometrics');
      };
      img.src = `data:${media.mimeType};base64,${media.base64}`;
    } catch (err) { console.error(err); }
  };

  const handleApplyRelight = useCallback(async () => {
    if (!sourceMedia || isLoading) return;
    setIsLoading(true);
    setError(null);
    setProgress(0);
    setResults([]);

    const basePrompt = `LIGHT_MASTER_PROTOCOL_v3.1_APPROVED:\n${JSON.stringify(liveSchema, null, 2)}`;
    setLastExecutedPrompt(basePrompt);

    try {
      const batchRequests = Array.from({ length: 4 }).map((_, i) => 
        Flow.generate.image({
          prompt: `${basePrompt}\n[PARALLEL_SYNC_SLOT: ${i + 1}]`,
          modelDisplayName: model,
          referenceImageMediaIds: [sourceMedia.mediaId],
          aspectRatio: detectedRatio,
        }).then(res => {
          setProgress(prev => prev + 25);
          return res;
        })
      );

      const generatedResults = await Promise.all(batchRequests);
      setResults(generatedResults);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.message || "HUD ERROR: ENGINE CRITICAL FAILURE");
      setIsLoading(false);
    }
  }, [sourceMedia, liveSchema, isLoading, model, detectedRatio]);

  return (
    <div className="relative h-screen w-screen bg-[#0e0e0e] overflow-hidden">
      <div className="hud-scanline absolute inset-0 z-0 opacity-20" />
      
      <HudStatus 
        isLoading={isLoading} 
        ratio={detectedRatio} 
        intensity={intensity} 
        kelvins={kelvins}
        activeVector={activeVector}
        activeSegments={enabledSegments}
      />

      {/* LEFT SIDEBAR: CORE UTILITIES */}
      <div ref={leftSidebarRef} className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
        <div className="text-[7px] font-bold text-[#00ffff]/40 tracking-[0.4em] mb-2 uppercase">ENGINE_MODULES</div>
        {[
          { id: 'input', icon: 'upload_file', label: 'INPUT' },
          { id: 'photometrics', icon: 'flare', label: 'LIGHT' },
          { id: 'optics', icon: 'photo_camera', label: 'OPTIC' },
          { id: 'atmosphere', icon: 'air', label: 'PHYSIC' },
          { id: 'artistry', icon: 'palette', label: 'STYLE' },
          { id: 'log', icon: 'terminal', label: 'LOG' },
          { id: 'execute', icon: 'bolt', label: 'RUN' },
        ].map(item => {
          const isModule = ['photometrics', 'optics', 'atmosphere', 'artistry'].includes(item.id);
          const isBypassed = isModule && !enabledSegments[item.id];
          
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => setActivePanel(activePanel === item.id ? null : item.id)}
                className={`w-12 h-12 flex flex-col items-center justify-center hud-corner hud-border transition-all ${activePanel === item.id ? 'bg-[#00ffff] text-black shadow-[0_0_15px_#00ffff]' : 'bg-black/40 text-[#00ffff] hover:bg-[#00ffff]/10'} ${isBypassed ? 'opacity-40 grayscale-[0.5]' : ''}`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span className="text-[7px] font-bold mt-0.5 tracking-tighter">{item.label}</span>
              </button>
              
              {isModule && (
                <button 
                  onClick={(e) => toggleSegment(item.id, e)}
                  className={`absolute -right-2 top-0 w-4 h-4 rounded-full border border-black/80 flex items-center justify-center transition-all shadow-[0_0_5px_rgba(0,0,0,0.5)] z-10 ${enabledSegments[item.id] ? 'bg-[#00ffff]' : 'bg-red-500'}`}
                >
                  <span className="material-symbols-outlined text-[10px] text-black font-bold">
                    {enabledSegments[item.id] ? 'check' : 'power_settings_new'}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* RIGHT SIDEBAR: LIGHTING PRESET BANKS */}
      <div ref={rightSidebarRef} className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
        <div className="text-[7px] font-bold text-[#00ffff]/40 tracking-[0.4em] mb-2 text-right uppercase">LIGHTING_BANKS</div>
        {Object.entries(LIGHTING_PRESETS).map(([id, preset]) => (
          <div key={id} className="relative group">
            <button
              onClick={() => applyPreset(preset.settings)}
              className="w-12 h-12 flex flex-col items-center justify-center hud-corner hud-border bg-black/40 text-[#00ffff] hover:bg-[#00ffff]/20 transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">{preset.icon}</span>
              <span className="text-[6px] font-bold mt-0.5 tracking-tighter text-center leading-none px-1">{preset.label}</span>
            </button>
            
            {/* Context Tooltip */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 w-48 px-3 py-2 bg-black/90 backdrop-blur-xl hud-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100]">
              <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] mb-1">{preset.label}</div>
              <div className="text-[7px] text-[#00ffff]/60 leading-relaxed uppercase tracking-widest">{preset.description}</div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {activePanel && (
          <div ref={panelRef} className="absolute left-24 top-1/2 -translate-y-1/2 z-50">
            <HudPanel 
              id={activePanel}
              onClose={() => setActivePanel(null)}
              enabled={enabledSegments[activePanel] ?? true}
              onToggleEnabled={() => toggleSegment(activePanel)}
              config={{
                model, setModel, cameraBody, setCameraBody, lensChoice, setLensChoice,
                apertureChoice, setApertureChoice, keyPhysics, setKeyPhysics, intensity, setIntensity,
                kelvins, setKelvins,
                environmentSetting, setEnvironmentSetting, stylingChoice, setStylingChoice,
                cinemaProfile, setCinemaProfile, colorSpace, setColorSpace, emulsion, setEmulsion,
                aberration, setAberration, coating, setCoating, particulate, setParticulate, wind, setWind,
                photonicEnergy, setPhotonicEnergy, rtSource, setRtSource, rtFalloff, setRtFalloff, rtBounce, setRtBounce,
                lastExecutedPrompt, liveSchema, progress,
                onSelect: handleSelectMedia, onApply: handleApplyRelight, 
                onDownload: async (idx: number) => results[idx] && await Flow.download({ base64: results[idx].base64, mimeType: results[idx].mimeType, filename: `hud_relight_v${idx+1}_${Date.now()}.png` }),
                hasSource: !!sourceMedia, results, activeVector, isLoading
              }}
            />
          </div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
        <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
          <HudCanvas 
            source={sourceMedia} 
            results={results} 
            activeVector={activeVector} 
            onVectorChange={setActiveVector} 
            isLoading={isLoading} 
            onReset={() => { setResults([]); setActiveVector(null); }}
          />
          
          {!sourceMedia && !isLoading && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#00ffff]/20 blur-2xl rounded-full" />
                <div className="relative w-24 h-24 border-2 border-[#00ffff]/40 rounded-full flex items-center justify-center hud-blink">
                  <span className="material-symbols-outlined text-[#00ffff] text-[48px] hud-text-glow">radar</span>
                </div>
              </div>
              <div className="text-center">
                <h1 className="hud-heading text-[#00ffff] font-bold text-4xl tracking-[0.25em] hud-text-glow uppercase">Light Master</h1>
                <p className="text-[#00ffff]/40 text-xs tracking-[0.4em] mt-4 uppercase font-bold">Awaiting Visual Input Stream</p>
              </div>
              
              <button 
                onClick={handleSelectMedia}
                className="group relative px-12 h-14 hud-corner overflow-hidden transition-all active:scale-95"
              >
                <div className="absolute inset-0 bg-black/40 backdrop-blur-xl border border-[#00ffff]/50 group-hover:bg-[#00ffff]/10 group-hover:border-[#00ffff] transition-all" />
                <span className="relative text-[#00ffff] font-bold text-sm tracking-[0.3em] uppercase hud-text-glow">
                  Initiate Scan
                </span>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[400px] flex flex-col gap-2 items-center z-50"
          >
            <div className="flex justify-between w-full text-[9px] font-bold text-[#00ffff] tracking-[0.3em] uppercase">
              <span>BATCH_SYNCING</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-black/60 border border-[#00ffff]/20 hud-corner overflow-hidden">
              <motion.div 
                className="h-full progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-[7px] text-[#00ffff]/40 font-bold tracking-[0.5em] mt-1 animate-pulse">
              EXECUTING PARALLEL PHOTONIC CALCULATIONS
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 hud-border bg-red-950/80 border-red-500 text-red-500 text-[10px] font-bold tracking-widest uppercase z-[100]"
          >
            [ ALERT ]: {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
