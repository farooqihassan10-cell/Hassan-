import React from 'react';
import { ArrowRight, Download, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { WindowId } from '../types';
import { soundFx } from '../utils/soundEffects';

interface HeroSectionProps {
  onOpenWindow: (windowId: WindowId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWindow }) => {
  return (
    <section className="relative w-full min-h-[calc(100vh-6rem)] flex flex-col justify-between pt-16 pb-8 px-4 md:px-8">
      {/* Background Central Anime Hero Character Artwork */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <div className="relative w-full max-w-2xl h-[85vh] flex items-center justify-center">
          {/* Neon Glow Aura */}
          <div className="absolute w-96 h-96 rounded-full bg-red-600/20 blur-[100px] animate-pulse" />

          {/* Hero Anime Character Image */}
          <img
            src={PERSONAL_INFO.heroImage}
            alt={PERSONAL_INFO.name}
            className="h-full object-contain filter drop-shadow-[0_0_35px_rgba(255,30,56,0.35)] transform scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Hero Foreground Content & Surrounding Floating Glass Cards */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Hero Column - Main Headline & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-4 pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_12px_rgba(255,30,56,0.2)]">
            <span>HI, I'M</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.95] uppercase font-mono">
            HASSAN <br />
            <span className="text-red-500 text-glow-red">FAROOQI</span>
          </h1>

          <p className="text-sm md:text-base text-gray-300 font-sans max-w-md leading-relaxed">
            {PERSONAL_INFO.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenWindow('projects');
              }}
              className="px-6 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs shadow-[0_0_25px_#ff1e38] transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                alert('Downloading Hassan Farooqi - Resume / CV...');
              }}
              className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs transition-all flex items-center gap-2 active:scale-95"
            >
              <Download className="w-4 h-4 text-red-400" />
              <span>Download CV</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400 pt-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>Interactive OS Environment · Click elements to launch windows</span>
          </div>
        </div>

        {/* Right Floating Glass Cards */}
        <div className="lg:col-span-6 flex flex-col gap-6 items-end">
          {/* Top Right Anime Character Card (Geto Suguru / Grade Master) */}
          <div className="w-full sm:w-64 liquid-glass rounded-3xl p-4 border border-red-500/30 glass-droplets shadow-2xl transition-all duration-300 hover:border-red-500/60 hover:scale-105">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-red-500/50 shadow-[0_0_15px_#ff1e38]">
                <img
                  src={PERSONAL_INFO.avatarImage}
                  alt="Geto Suguru"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Geto Suguru</h4>
                <p className="text-[10px] text-gray-400 font-mono">Curse User</p>
                <span className="text-[9px] font-mono font-bold text-red-400 uppercase">
                  Grade Master 咒
                </span>
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className="w-full sm:w-60 liquid-glass rounded-3xl p-4 border border-red-500/20 glass-droplets shadow-xl">
            <span className="text-red-500 text-lg font-serif">“</span>
            <p className="text-xs font-semibold text-gray-200 italic -mt-2">
              The only limit is the one you set yourself.
            </p>
            <div className="text-[9px] font-mono text-red-400 text-right mt-1">~ Goto A.I.</div>
          </div>

          {/* Interactive Expandable Web Development Card */}
          <div
            onClick={() => {
              soundFx.playClick();
              onOpenWindow('experience');
            }}
            className="w-full sm:w-80 liquid-glass rounded-3xl p-5 border border-red-500/30 glass-droplets shadow-2xl cursor-pointer hover:border-red-500/60 hover:scale-[1.02] transition-all group"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono font-extrabold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-4 h-4" /> Web Development
              </span>
              <span className="text-[10px] font-mono text-gray-400">2019 - Present</span>
            </div>

            <p className="text-xs text-gray-300 mt-2.5 leading-relaxed">
              Building responsive and high performance websites with modern technologies.
            </p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'Git', 'Vercel'].map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-white/5 border border-white/10 text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10 text-xs font-bold text-red-400 group-hover:translate-x-1 transition-transform">
              <span>View Experience Details</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
