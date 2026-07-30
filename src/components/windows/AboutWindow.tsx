import React from 'react';
import { User, Award, CheckCircle2, Download, Briefcase, MapPin, Mail, Sparkles, Code2, Heart } from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATES } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundEffects';

interface AboutWindowProps {
  onOpenContact: () => void;
}

export const AboutWindow: React.FC<AboutWindowProps> = ({ onOpenContact }) => {
  return (
    <div className="flex flex-col gap-8">
      {/* Hero Bio Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center p-6 rounded-3xl bg-white/[0.03] border border-red-500/20 glass-droplets">
        {/* Photo Card */}
        <div className="relative group overflow-hidden rounded-2xl border border-red-500/30 aspect-square max-w-xs mx-auto md:max-w-none w-full">
          <img
            src={PERSONAL_INFO.heroImage}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-3 left-3 right-3 p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-xs">
            <span className="font-mono font-bold text-red-400 block">{PERSONAL_INFO.name}</span>
            <span className="text-[10px] text-gray-400">{PERSONAL_INFO.title}</span>
          </div>
        </div>

        {/* Bio Text */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-mono font-bold w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Creative Technologist & Product Architect</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Designing Interfaces That Feel Like <span className="text-red-500 underline decoration-red-500/50">Living Software</span>
          </h2>

          <p className="text-sm text-gray-300 leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>

          {/* Key Quick Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 uppercase">Experience</span>
              <div className="text-lg font-extrabold text-white">6+ Years</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 uppercase">Location</span>
              <div className="text-lg font-extrabold text-white">Tokyo / Remote</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 uppercase">Availability</span>
              <div className="text-lg font-extrabold text-red-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Open for Hire</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenContact();
              }}
              className="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs shadow-[0_0_20px_#ff1e38] transition-all hover:scale-105 active:scale-95"
            >
              Get In Touch →
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                alert('Downloading Resume / CV...');
              }}
              className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs transition-all flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-red-400" />
              Download Resume
            </button>
          </div>
        </div>
      </div>

      {/* Certifications & Honors Section */}
      <div>
        <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-red-400 mb-4 flex items-center gap-2">
          <Award className="w-4 h-4" />
          <span>Certifications & Honors</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="p-4 rounded-2xl bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-red-500/20 text-red-400">
                  {cert.badge}
                </span>
                <span className="text-[10px] font-mono text-gray-400">{cert.date}</span>
              </div>
              <h4 className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                {cert.title}
              </h4>
              <p className="text-[11px] text-gray-400 mt-1">{cert.issuer}</p>
              <div className="text-[10px] font-mono text-gray-500 mt-2">ID: {cert.credentialId}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
