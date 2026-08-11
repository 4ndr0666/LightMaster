import React from 'react';

interface HudStatusProps {
  isLoading: boolean;
  ratio: string;
  intensity: number;
  kelvins: number;
  activeVector: any;
  activeSegments: Record<string, boolean>;
}

export const HudStatus: React.FC<HudStatusProps> = ({ isLoading, ratio, intensity, kelvins, activeVector, activeSegments }) => {
  return (
    <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-[60] pointer-events-none">
      <div className="flex flex-col gap-1 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-amber-500 animate-pulse' : 'bg-[#00ffff]'} shadow-[0_0_8px_currentColor]`} />
          <span className="hud-heading text-[13px] font-bold tracking-[0.2em] text-[#00ffff] hud-text-glow uppercase">Light Master v2.1</span>
        </div>
        <div className="text-[8px] text-[#00ffff]/40 ml-5 tracking-widest font-bold">
          [ STATUS: {isLoading ? 'CALCULATING_VECTORS' : 'SYSTEM_STABLE'} ]
        </div>
      </div>

      <div className="flex gap-10 text-[9px] font-bold text-[#00ffff]/60 tracking-widest uppercase">
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff]/20">SYNC_RATIO</span>
          <span>{ratio}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff]/20">PHOTON_PWR</span>
          <span>{intensity}%</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff]/20">PHOTON_TEMP</span>
          <span>{kelvins}K</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff]/20">MODULE_LINKS</span>
          <div className="flex gap-1.5 mt-0.5">
            {['photometrics', 'optics', 'atmosphere', 'artistry'].map(id => (
              <div key={id} className={`w-1.5 h-1.5 ${activeSegments[id] ? 'bg-[#00ffff]' : 'bg-red-500/20'} transition-colors`} title={id.toUpperCase()} />
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff]/20">VECTOR_LOCK</span>
          <span className={activeVector ? 'text-[#00ffff]' : 'text-[#00ffff]/40'}>{activeVector ? 'LOCKED' : 'AMBIENT'}</span>
        </div>
      </div>
    </div>
  );
};
