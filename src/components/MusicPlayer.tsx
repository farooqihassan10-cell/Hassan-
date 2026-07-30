import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';
import { AUDIO_TRACKS } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(40); // Default 0:40 like reference image
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  const track = AUDIO_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= track.duration) {
            return 0;
          }
          // Play subtle synth frequency note while playing
          if (Math.random() > 0.6) {
            soundFx.playSynthTone(150 + Math.random() * 200, 0.15);
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, track.duration]);

  const togglePlay = () => {
    soundFx.playClick();
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    soundFx.playClick();
    setCurrentTrackIndex((prev) => (prev + 1) % AUDIO_TRACKS.length);
    setCurrentTime(0);
  };

  const handlePrev = () => {
    soundFx.playClick();
    setCurrentTrackIndex((prev) => (prev - 1 + AUDIO_TRACKS.length) % AUDIO_TRACKS.length);
    setCurrentTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="liquid-glass rounded-2xl p-3 border border-red-500/20 glass-droplets shadow-lg transition-all duration-300 hover:border-red-500/40">
      {/* Album Info */}
      <div className="flex items-center gap-3 mb-2.5">
        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-red-500/30 group">
          <img
            src={track.cover}
            alt={track.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isPlaying ? 'scale-110 animate-pulse' : ''
            }`}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-red-950/40 backdrop-blur-[1px] flex items-center justify-center">
              <div className="flex items-end gap-0.5 h-4">
                <span className="w-1 bg-red-400 animate-[bounce_0.6s_infinite_100ms] rounded-full h-full" />
                <span className="w-1 bg-red-500 animate-[bounce_0.6s_infinite_300ms] rounded-full h-2/3" />
                <span className="w-1 bg-red-300 animate-[bounce_0.6s_infinite_200ms] rounded-full h-4/5" />
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-semibold text-white truncate group-hover:text-red-400 transition-colors">
            {track.title}
          </h4>
          <p className="text-[10px] text-gray-400 truncate">{track.artist}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-[9px] text-red-400 uppercase tracking-wider font-mono">
              {track.genre}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Slider */}
      <div className="mb-2">
        <input
          type="range"
          min="0"
          max={track.duration}
          value={currentTime}
          onChange={(e) => setCurrentTime(Number(e.target.value))}
          className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-red-500"
        />
        <div className="flex justify-between text-[9px] font-mono text-gray-400 mt-0.5">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(track.duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-1 border-t border-white/5">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-gray-400 hover:text-red-400 transition-colors p-1"
          title="Mute / Unmute"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="text-gray-400 hover:text-white transition-colors p-1 hover:scale-110 active:scale-95"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={togglePlay}
            className="w-7 h-7 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-all shadow-[0_0_12px_#ff1e38] hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={handleNext}
            className="text-gray-400 hover:text-white transition-colors p-1 hover:scale-110 active:scale-95"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        <Music className={`w-3.5 h-3.5 ${isPlaying ? 'text-red-400 animate-spin' : 'text-gray-600'}`} />
      </div>
    </div>
  );
};
