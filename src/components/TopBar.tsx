import React, { useState, useEffect } from 'react';
import { Search, Volume2, VolumeX, Battery, Wifi, Sparkles, Clock } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface TopBarProps {
  onOpenSearch: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenSearch,
  soundEnabled,
  onToggleSound
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-4 left-72 right-4 z-40 h-14 liquid-glass rounded-2xl px-4 flex items-center justify-between border border-red-500/20 shadow-lg glass-droplets">
      {/* Search Input Trigger */}
      <button
        onClick={() => {
          soundFx.playClick();
          onOpenSearch();
        }}
        className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all text-xs font-mono group"
      >
        <Search className="w-3.5 h-3.5 text-red-400 group-hover:scale-110 transition-transform" />
        <span className="hidden sm:inline">Search OS & Projects...</span>
        <kbd className="hidden sm:inline px-1.5 py-0.5 text-[9px] bg-black/40 border border-white/10 rounded text-gray-400">
          ⌘K
        </kbd>
      </button>

      {/* Center OS Tagline */}
      <div className="hidden md:flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-red-400">
        <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
        <span>HASSAN OS v2.6 · LIQUID GLASS ENVIRONMENT</span>
      </div>

      {/* Right Controls & Clock */}
      <div className="flex items-center gap-4 text-xs font-mono">
        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 text-gray-300 hover:text-white transition-all"
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-red-400" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-gray-500" />
          )}
        </button>

        {/* System Indicators */}
        <div className="hidden lg:flex items-center gap-3 text-gray-400 text-[10px]">
          <span className="flex items-center gap-1">
            <Wifi className="w-3 h-3 text-emerald-400" /> 5G
          </span>
          <span className="flex items-center gap-1">
            <Battery className="w-3 h-3 text-red-400" /> 100%
          </span>
        </div>

        {/* Digital Clock */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/40 border border-red-500/30 text-red-400 font-bold shadow-[0_0_10px_rgba(255,30,56,0.2)]">
          <Clock className="w-3 h-3" />
          <span>{currentTime || '12:00:00 PM'}</span>
        </div>
      </div>
    </header>
  );
};
