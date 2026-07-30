import React from 'react';
import { Award, Briefcase, CheckCircle, Users, ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface BottomStatsBarProps {
  onOpenContact: () => void;
}

export const BottomStatsBar: React.FC<BottomStatsBarProps> = ({ onOpenContact }) => {
  const stats = [
    { label: 'Years Experience', value: '6+', icon: Briefcase },
    { label: 'Projects Completed', value: '25+', icon: CheckCircle },
    { label: 'Happy Clients', value: '15+', icon: Users },
    { label: 'Awards Won', value: '5', icon: Award }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left 4 Stats Cards */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="liquid-glass rounded-2xl p-4 border border-red-500/20 glass-droplets hover:border-red-500/40 transition-all flex items-center gap-3 group"
              >
                <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 group-hover:scale-110 transition-transform shadow-[0_0_12px_#ff1e38]">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xl font-black text-white font-mono group-hover:text-red-400 transition-colors">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono leading-tight">
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right CTA Card */}
        <div className="lg:col-span-4 liquid-glass rounded-2xl p-4 border border-red-500/30 glass-droplets flex items-center justify-between gap-4 shadow-xl">
          <div>
            <h4 className="text-sm font-extrabold text-white">Let's work together</h4>
            <p className="text-[10px] text-gray-400 font-mono">Available for new projects</p>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onOpenContact();
            }}
            className="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs shadow-[0_0_20px_#ff1e38] transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shrink-0"
          >
            <span>Hire Me</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center text-[10px] font-mono text-gray-500 mt-8">
        © 2026 <span className="text-red-400 font-bold">Hassan Farooqi</span>. All rights reserved. Built with React 19, TypeScript & Liquid Glass OS Architecture.
      </div>
    </section>
  );
};
