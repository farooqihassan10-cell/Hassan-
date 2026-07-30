import React from 'react';
import { X, Minus, Maximize2 } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface OsWindowModalProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}

export const OsWindowModal: React.FC<OsWindowModalProps> = ({
  id,
  title,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children
}) => {
  if (!isOpen || isMinimized) return null;

  return (
    <div
      onClick={onFocus}
      style={{ zIndex }}
      className={`fixed transition-all duration-300 ease-out flex flex-col liquid-glass rounded-3xl border border-red-500/40 shadow-[0_0_50px_rgba(0,0,0,0.9)] glass-droplets overflow-hidden ${
        isMaximized
          ? 'inset-4 md:inset-8'
          : 'top-20 left-4 right-4 md:left-72 md:right-12 md:top-24 max-h-[calc(100vh-8rem)]'
      }`}
    >
      {/* OS Window Title Bar Header */}
      <div className="h-11 px-4 flex items-center justify-between border-b border-white/10 bg-black/40 cursor-grab active:cursor-grabbing select-none">
        {/* Left - Window Controls (Apple / Cyberpunk style) */}
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playClick();
              onClose();
            }}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center group shadow-[0_0_8px_#ff1e38]"
            title="Close Window"
          >
            <X className="w-2 h-2 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playClick();
              onMinimize();
            }}
            className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center group shadow-[0_0_8px_#f59e0b]"
            title="Minimize Window"
          >
            <Minus className="w-2 h-2 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playClick();
              onMaximize();
            }}
            className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-colors flex items-center justify-center group shadow-[0_0_8px_#10b981]"
            title="Maximize Window"
          >
            <Maximize2 className="w-2 h-2 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Center - Window Title */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-wider font-bold text-white uppercase">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ff1e38]" />
          <span>{title}</span>
        </div>

        {/* Right - OS Badge */}
        <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest hidden sm:block">
          SYS.MOD_{id.toUpperCase()}
        </div>
      </div>

      {/* OS Window Content Body */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 text-gray-200">
        {children}
      </div>
    </div>
  );
};
