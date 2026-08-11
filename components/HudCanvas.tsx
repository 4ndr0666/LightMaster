import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LightVector } from '../App';

interface HudCanvasProps {
  source: any; results: any[]; activeVector: LightVector | null;
  onVectorChange: (v: LightVector | null) => void; isLoading: boolean;
  onReset: () => void;
}

export const HudCanvas: React.FC<HudCanvasProps> = ({ source, results, activeVector, onVectorChange, isLoading, onReset }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragCurrent, setDragCurrent] = useState<{ x: number; y: number } | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const getCoords = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isLoading || !source || results.length > 0) return;
    const c = getCoords(e);
    setDragStart(c); setDragCurrent(c); setIsDragging(true); onVectorChange(null);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isLoading) return;
    setDragCurrent(getCoords(e));
  };

  const handleMouseUp = useCallback(() => {
    if (isDragging && dragStart && dragCurrent) {
      if (Math.sqrt(Math.pow(dragCurrent.x - dragStart.x, 2) + Math.pow(dragCurrent.y - dragStart.y, 2)) > 0.01) {
        onVectorChange({ start: dragStart, end: dragCurrent });
      }
    }
    setIsDragging(false); setDragStart(null); setDragCurrent(null);
  }, [isDragging, dragStart, dragCurrent, onVectorChange]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      return () => window.removeEventListener('mouseup', handleMouseUp);
    }
  }, [isDragging, handleMouseUp]);

  if (!source) return null;

  const currentVector = isDragging ? { start: dragStart!, end: dragCurrent! } : activeVector;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-6">
      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown} onMouseMove={handleMouseMove}
        className={`relative max-w-[90vw] max-h-[75vh] hud-border hud-corner group overflow-hidden transition-all duration-700 bg-black/20 ${isLoading ? 'scale-[0.98] brightness-50' : 'hover:shadow-[0_0_40px_rgba(0,255,255,0.15)]'}`}
      >
        <AnimatePresence mode="wait">
          {results.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-2 p-2 w-full h-full min-w-[600px] min-h-[400px]"
            >
              {results.map((res, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative aspect-video overflow-hidden cursor-zoom-in border border-[#00ffff]/20 hover:border-[#00ffff] transition-all bg-black group/item ${selectedIndex === i ? 'ring-2 ring-[#00ffff]' : ''}`}
                  onClick={() => setSelectedIndex(i)}
                >
                  <img src={`data:${res.mimeType};base64,${res.base64}`} alt={`Result ${i}`} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 text-[8px] text-[#00ffff] font-bold tracking-[0.2em] border border-[#00ffff]/30">SYNC_ID: VAR_0{i+1}</div>
                  <div className="absolute inset-0 bg-[#00ffff]/5 opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="source" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <img src={`data:${source.mimeType};base64,${source.base64}`} alt="Target" className="max-w-full max-h-[75vh] object-contain block pointer-events-none" />
              
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                <defs>
                  <filter id="hud-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {currentVector && (
                  <g filter="url(#hud-glow)">
                    <line x1={`${currentVector.start.x * 100}%`} y1={`${currentVector.start.y * 100}%`} x2={`${currentVector.end.x * 100}%`} y2={`${currentVector.end.y * 100}%`} stroke="#00ffff" strokeWidth="2.5" strokeDasharray={isDragging ? "6,4" : "0"} />
                    <circle cx={`${currentVector.start.x * 100}%`} cy={`${currentVector.start.y * 100}%`} r="14" fill="none" stroke="#00ffff" strokeWidth="1.5" />
                    <circle cx={`${currentVector.start.x * 100}%`} cy={`${currentVector.start.y * 100}%`} r="3" fill="#00ffff" />
                    <circle cx={`${currentVector.end.x * 100}%`} cy={`${currentVector.end.y * 100}%`} r="6" fill="none" stroke="#00ffff" strokeWidth="1" />
                    <path d={`M ${currentVector.end.x * 100 - 10} ${currentVector.end.y * 100} L ${currentVector.end.x * 100 + 10} ${currentVector.end.y * 100} M ${currentVector.end.x * 100} ${currentVector.end.y * 100 - 10} L ${currentVector.end.x * 100} ${currentVector.end.y * 100 + 10}`} stroke="#00ffff" strokeWidth="1.5" />
                  </g>
                )}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TACTICAL OVERLAY INFO */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-1 font-bold text-[8px] text-[#00ffff] hud-text-glow uppercase">
          <div className="flex items-center gap-2">
            <span>SYS_STATUS:</span>
            <span className={isLoading ? 'text-amber-500' : 'text-[#00ffff]'}>{isLoading ? 'BATCH_SYNCHRONIZING' : 'OPERATIONAL'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>COORD_X:</span>
            <span>{currentVector ? (currentVector.start.x * 100).toFixed(1) : '00.0'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>COORD_Y:</span>
            <span>{currentVector ? (currentVector.start.y * 100).toFixed(1) : '00.0'}</span>
          </div>
          <div className="mt-3 py-1 px-2 border border-[#00ffff]/20 bg-black/60 text-[#00ffff]/40">
            VIEW_POLICY: {results.length > 0 ? 'QUAD_SYNC_PRESENTATION' : 'VECTOR_ACQUISITION'}
          </div>
        </div>

        {/* LOADING SHIMMER */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-[4px] z-50">
            <div className="flex flex-col items-center gap-5">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-[#00ffff]/10 rounded-full" />
                <div className="absolute inset-0 border-4 border-t-[#00ffff] rounded-full animate-spin shadow-[0_0_20px_#00ffff]" />
              </div>
              <div className="text-[#00ffff] text-[12px] font-bold tracking-[0.4em] hud-blink uppercase hud-text-glow">
                Synchronizing Quad Batch
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RESET/CONTROLS FOR GRID VIEW */}
      {results.length > 0 && !isLoading && (
        <motion.button
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          onClick={onReset}
          className="hud-border px-8 py-2 bg-black/40 text-[#00ffff] text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-[#00ffff]/10 transition-all flex items-center gap-2 pointer-events-auto"
        >
          <span className="material-symbols-outlined text-[16px]">refresh</span>
          RESET_VIEWPORT
        </motion.button>
      )}

      {/* FULLSCREEN PREVIEW */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-20 cursor-zoom-out"
            onClick={() => setSelectedIndex(null)}
          >
            <div className="relative max-w-full max-h-full">
              <img 
                src={`data:${results[selectedIndex].mimeType};base64,${results[selectedIndex].base64}`} 
                className="max-w-full max-h-full hud-border object-contain shadow-[0_0_100px_rgba(0,255,255,0.15)]" 
              />
              <div className="absolute -top-12 left-0 text-[#00ffff] font-bold tracking-[0.5em] text-[14px] uppercase hud-text-glow">
                PREVIEWING_SYNC_SLOT_0{selectedIndex + 1}
              </div>
              <div className="absolute -bottom-10 right-0 text-[#00ffff]/40 font-bold tracking-[0.2em] text-[10px] uppercase">
                CLICK_ANYWHERE_TO_EXIT_MODAL
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
