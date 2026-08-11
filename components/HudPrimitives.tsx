import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export const HudButton: React.FC<{
  icon?: string; children: React.ReactNode; variant?: 'outline' | 'solid'; 
  onClick?: () => void; disabled?: boolean;
}> = ({ icon, children, variant = 'outline', onClick, disabled }) => {
  const base = "w-full h-9 hud-corner flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed uppercase";
  const styles = variant === 'solid' 
    ? "bg-[#00ffff] text-black shadow-[0_0_15px_#00ffff] hover:scale-[1.02]" 
    : "border border-[#00ffff]/40 text-[#00ffff] hover:bg-[#00ffff]/10";
    
  return (
    <button className={`${base} ${styles}`} onClick={onClick} disabled={disabled}>
      {icon && <span className="material-symbols-outlined text-[16px]">{icon}</span>}
      {children}
    </button>
  );
};

export const HudToggle: React.FC<{
  value: boolean; onChange: () => void;
}> = ({ value, onChange }) => (
  <button 
    onClick={onChange}
    className={`relative w-8 h-4 hud-border transition-all flex items-center ${value ? 'bg-[#00ffff]/20 border-[#00ffff]' : 'bg-red-500/20 border-red-500/40'}`}
  >
    <div className={`absolute w-2 h-2 hud-corner transition-all ${value ? 'left-5 bg-[#00ffff] shadow-[0_0_8px_#00ffff]' : 'left-1 bg-red-500 shadow-[0_0_8px_#ef4444]'}`} />
  </button>
);

export const HudDropdown: React.FC<{
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      updatePosition();
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);
      const handleClickOutside = (e: MouseEvent) => {
        if (!buttonRef.current?.contains(e.target as Node) && !menuRef.current?.contains(e.target as Node)) {
          setIsOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen, updatePosition]);

  const menuContent = (
    <div 
      ref={menuRef}
      className="hud-dropdown-menu fixed z-[9999] bg-black/95 backdrop-blur-2xl border border-[#00ffff]/40 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-in fade-in slide-in-from-top-2 duration-200"
      style={{ 
        top: `${coords.top + 4}px`, 
        left: `${coords.left}px`, 
        width: `${Math.max(coords.width, 240)}px`,
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)'
      }}
    >
      <div className="max-h-60 overflow-y-auto dark-scrollbar py-1">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => { onChange(opt); setIsOpen(false); }}
            className={`w-full text-left px-4 py-3 text-[9px] font-bold tracking-[0.2em] hover:bg-[#00ffff]/20 transition-all border-b border-[#00ffff]/5 last:border-0 uppercase ${value === opt ? 'text-[#00ffff] bg-[#00ffff]/10' : 'text-[#00ffff]/50'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <div className="text-[8px] text-[#00ffff]/30 mb-1 tracking-[0.3em] uppercase font-bold">{label}</div>
      <button 
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-9 border bg-black/40 px-3 flex items-center justify-between text-[10px] text-[#00ffff] font-bold transition-all hover:bg-black/60 ${isOpen ? 'border-[#00ffff] shadow-[0_0_10px_rgba(0,255,255,0.2)]' : 'border-[#00ffff]/20'}`}
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)' }}
      >
        <span className="truncate mr-2 text-left tracking-widest">{value}</span>
        <span className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>
      
      {isOpen && createPortal(menuContent, document.body)}
    </div>
  );
};

export const HudSlider: React.FC<{
  label: string; value: number; min: number; max: number; onChange: (v: number) => void;
}> = ({ label, value, min, max, onChange }) => {
  const isKelvin = label.includes('KELVIN');
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-[8px] text-[#00ffff]/30 mb-1 tracking-[0.3em] uppercase font-bold">
        <span>{label}</span>
        <span className="text-[#00ffff]">{value}{isKelvin ? 'K' : '%'}</span>
      </div>
      <input 
        type="range" min={min} max={max} value={value} 
        onChange={(e) => onChange(Number(e.target.value))} 
      />
    </div>
  );
};
