import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HudDropdown, HudSlider, HudButton, HudToggle } from './HudPrimitives';
import { 
  CAMERA_BODY_MANIFEST, 
  LENS_MANIFEST, 
  APERTURE_MANIFEST, 
  LIGHTING_PHYSICS_MANIFEST, 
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
  RAY_TRACING_MANIFEST
} from '../constants';

interface HudPanelProps {
  id: string;
  onClose: () => void;
  enabled: boolean;
  onToggleEnabled: () => void;
  config: any;
}

export const HudPanel: React.FC<HudPanelProps> = ({ id, onClose, enabled, onToggleEnabled, config }) => {
  const isModule = ['photometrics', 'optics', 'atmosphere', 'artistry'].includes(id);
  const [logViewMode, setLogViewMode] = useState<'modular' | 'full'>('modular');

  const renderContent = () => {
    switch (id) {
      case 'input':
        return (
          <div className="flex flex-col gap-4">
            <HudButton onClick={config.onSelect} icon="add_photo_alternate">LOAD STREAM</HudButton>
            <div className="p-3 border border-[#00ffff]/10 bg-[#00ffff]/5 text-[8px] text-[#00ffff]/60 tracking-widest leading-relaxed uppercase">
              Awaiting signal data. Upload source image to begin photonic vector acquisition.
            </div>
          </div>
        );
      case 'photometrics':
        return (
          <div className="flex flex-col gap-5 overflow-y-auto max-h-[55vh] pr-2 dark-scrollbar">
            <div className="flex flex-col gap-4">
              <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">LUMINANCE_CONTROL</div>
              <HudSlider label="BEAM INTENSITY" value={config.intensity} min={1} max={100} onChange={config.setIntensity} />
              <HudSlider label="PHOTONIC_KELVIN" value={config.kelvins} min={1800} max={12000} onChange={config.setKelvins} />
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">RAY_TRACING_CORE</div>
              <HudDropdown label="RT_SOURCE" value={config.rtSource} options={Object.keys(RAY_TRACING_MANIFEST.light_sources)} onChange={config.setRtSource} />
              <HudDropdown label="RT_FALLOFF" value={config.rtFalloff} options={Object.keys(RAY_TRACING_MANIFEST.falloff)} onChange={config.setRtFalloff} />
              <HudDropdown label="RT_BOUNCE" value={config.rtBounce} options={Object.keys(RAY_TRACING_MANIFEST.bounce_logic)} onChange={config.setRtBounce} />
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">LIGHTING_ARCHITECTURE</div>
              <HudDropdown label="PATTERN_SCHEMA" value={config.keyPhysics} options={Object.keys(LIGHTING_PHYSICS_MANIFEST)} onChange={config.setKeyPhysics} />
            </div>
          </div>
        );
      case 'optics':
        return (
          <div className="flex flex-col gap-4 overflow-y-auto max-h-[55vh] pr-2 dark-scrollbar">
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">HARDWARE_SIMULATION</div>
            <HudDropdown label="SENSOR_UNIT" value={config.cameraBody} options={Object.keys(CAMERA_BODY_MANIFEST)} onChange={config.setCameraBody} />
            <HudDropdown label="OPTICAL_GLASS" value={config.lensChoice} options={Object.keys(LENS_MANIFEST)} onChange={config.setLensChoice} />
            <HudDropdown label="APERTURE_VAL" value={config.apertureChoice} options={Object.keys(APERTURE_MANIFEST)} onChange={config.setApertureChoice} />
            
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2 mt-2">LENS_PHYSICS</div>
            <HudDropdown label="CHROMATIC_ABERRATION" value={config.aberration} options={Object.keys(ABERRATION_MANIFEST)} onChange={config.setAberration} />
            <HudDropdown label="OPTICAL_COATING" value={config.coating} options={Object.keys(COATING_MANIFEST)} onChange={config.setCoating} />
          </div>
        );
      case 'atmosphere':
        return (
          <div className="flex flex-col gap-4 overflow-y-auto max-h-[55vh] pr-2 dark-scrollbar">
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">SPATIAL_ENVIRONMENT</div>
            <HudDropdown label="ENVIRONMENT_VOID" value={config.environmentSetting} options={Object.keys(ENVIRONMENT_MANIFEST)} onChange={config.setEnvironmentSetting} />
            
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2 mt-2">PARTICULATE_PHYSICS</div>
            <HudDropdown label="ATMOSPHERIC_SCATTER" value={config.particulate} options={Object.keys(PARTICULATE_MANIFEST)} onChange={config.setParticulate} />
            <HudDropdown label="WIND_DYNAMICS" value={config.wind} options={Object.keys(WIND_MANIFEST)} onChange={config.setWind} />
            
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2 mt-2">PHOTON_CALCULATION</div>
            <HudDropdown label="ENERGY_MODEL" value={config.photonicEnergy} options={Object.keys(PHOTONIC_ENERGY_MANIFEST)} onChange={config.setPhotonicEnergy} />
          </div>
        );
      case 'artistry':
        return (
          <div className="flex flex-col gap-4 overflow-y-auto max-h-[55vh] pr-2 dark-scrollbar">
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2">EDITORIAL_DIRECTION</div>
            <HudDropdown label="STYLING_MANIFEST" value={config.stylingChoice} options={Object.keys(STYLING_MANIFEST)} onChange={config.setStylingChoice} />
            
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2 mt-2">COLOR_SCIENCE</div>
            <HudDropdown label="LOG_CURVE" value={config.cinemaProfile} options={Object.keys(CINEMA_LOG_MANIFEST)} onChange={config.setCinemaProfile} />
            <HudDropdown label="COLOR_SPACE" value={config.colorSpace} options={Object.keys(COLOR_SPACE_MANIFEST)} onChange={config.setColorSpace} />
            <HudDropdown label="EMULSION_GRAIN" value={config.emulsion} options={Object.keys(EMULSION_MANIFEST)} onChange={config.setEmulsion} />
            
            <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase opacity-80 border-l-2 border-[#00ffff] pl-2 mt-2">NEURAL_RECONSTRUCTION</div>
            <HudDropdown label="CORE_MODEL" value={config.model} options={['🍌 Nano Banana Pro', '🍌 Nano Banana 2', '🍌 Nano Banana 2 Lite']} onChange={config.setModel} />
          </div>
        );
      case 'log':
        return (
          <div className="flex flex-col gap-4 overflow-y-auto max-h-[55vh] pr-2 dark-scrollbar">
             <div className="flex items-center justify-between border-b border-[#00ffff]/20 pb-2">
               <div className="text-[9px] font-bold text-[#00ffff] tracking-[0.2em] uppercase">SYSTEM_SCHEMA_LOG</div>
               <div className="flex gap-2">
                 <button 
                   onClick={() => setLogViewMode('modular')}
                   className={`text-[7px] font-bold px-2 py-0.5 border ${logViewMode === 'modular' ? 'bg-[#00ffff] text-black border-[#00ffff]' : 'text-[#00ffff]/40 border-[#00ffff]/20'} tracking-widest transition-all`}
                 >MODULAR</button>
                 <button 
                   onClick={() => setLogViewMode('full')}
                   className={`text-[7px] font-bold px-2 py-0.5 border ${logViewMode === 'full' ? 'bg-[#00ffff] text-black border-[#00ffff]' : 'text-[#00ffff]/40 border-[#00ffff]/20'} tracking-widest transition-all`}
                 >WHOLE</button>
               </div>
             </div>

             <div className="flex flex-col gap-4">
               {logViewMode === 'modular' ? (
                 <>
                   {Object.entries(config.liveSchema).map(([key, value]) => (
                     <div key={key} className="flex flex-col gap-1">
                       <div className="flex items-center justify-between">
                         <span className="text-[8px] font-bold text-[#00ffff] tracking-[0.3em]">{key}</span>
                         <button 
                           onClick={() => navigator.clipboard.writeText(JSON.stringify(value, null, 2))}
                           className="text-[7px] text-[#00ffff]/40 hover:text-[#00ffff] uppercase font-bold"
                         >COPY_SEGMENT</button>
                       </div>
                       <pre className="text-[8px] text-[#00ffff]/60 bg-black/40 p-2 border border-[#00ffff]/10 overflow-x-auto font-mono">
                         {JSON.stringify(value, null, 2)}
                       </pre>
                     </div>
                   ))}
                 </>
               ) : (
                 <div className="flex flex-col gap-2">
                   <pre className="text-[8px] text-[#00ffff]/60 bg-black/40 p-3 border border-[#00ffff]/20 overflow-x-auto font-mono">
                     {JSON.stringify(config.liveSchema, null, 2)}
                   </pre>
                   <HudButton onClick={() => navigator.clipboard.writeText(JSON.stringify(config.liveSchema, null, 2))} icon="content_copy">
                     COPY_FULL_PROTOCOL
                   </HudButton>
                 </div>
               )}
             </div>
          </div>
        );
      case 'execute':
        return (
          <div className="flex flex-col gap-4">
            <HudButton variant="solid" onClick={config.onApply} icon="bolt" disabled={config.isLoading || !config.hasSource}>
              {config.isLoading ? `BATCHING... ${config.progress}%` : 'EXECUTE RELIGHT BATCH'}
            </HudButton>
            
            {config.results?.length > 0 && (
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-[#00ffff]/20">
                <div className="text-[9px] font-bold text-[#00ffff] mb-1 tracking-[0.2em] uppercase">SYNC_BUFFER_GALLERY</div>
                <div className="grid grid-cols-2 gap-2">
                  {config.results.map((_: any, i: number) => (
                    <HudButton key={i} onClick={() => config.onDownload(i)} icon="download">
                      DL_VAR_{i+1}
                    </HudButton>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className="w-[360px] max-h-[90vh] bg-black/95 backdrop-blur-3xl hud-border p-6 flex flex-col gap-5 shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00ffff]" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00ffff]/40" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00ffff]/40" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00ffff]" />

      <div className="flex flex-col gap-2 border-b border-[#00ffff]/20 pb-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <span className="hud-heading text-[16px] font-bold tracking-[0.5em] text-[#00ffff] hud-text-glow uppercase">{id}</span>
          <button onClick={onClose} className="text-[#00ffff]/40 hover:text-[#00ffff] transition-colors p-1">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        {isModule && (
          <div className="flex items-center justify-between mt-1">
             <span className="text-[9px] text-[#00ffff]/40 font-bold tracking-widest uppercase">MODULE_LINK: {enabled ? 'ESTABLISHED' : 'BYPASSED'}</span>
             <HudToggle value={enabled} onChange={onToggleEnabled} />
          </div>
        )}
      </div>
      
      <div className={`flex-1 overflow-hidden transition-opacity duration-300 ${isModule && !enabled ? 'opacity-20 pointer-events-none' : ''}`}>
        {renderContent()}
      </div>

      {isModule && (
        <div className="mt-auto pt-4 border-t border-[#00ffff]/10 flex-shrink-0">
          <HudButton variant="solid" onClick={config.onApply} icon="bolt" disabled={config.isLoading || !config.hasSource}>
            {config.isLoading ? 'SYNCHRONIZING...' : `EXECUTE ${id.toUpperCase()}`}
          </HudButton>
        </div>
      )}
    </motion.div>
  );
};
