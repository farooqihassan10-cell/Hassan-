import React from 'react';
import { PenTool, Code, Smartphone, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundEffects';

interface ServicesWindowProps {
  onOpenContact: () => void;
}

export const ServicesWindow: React.FC<ServicesWindowProps> = ({ onOpenContact }) => {
  const iconMap: Record<string, any> = {
    PenTool: PenTool,
    Code: Code,
    Smartphone: Smartphone,
    Layers: Layers
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((srv) => {
          const Icon = iconMap[srv.icon] || Code;

          return (
            <div
              key={srv.id}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-red-500/40 transition-all flex flex-col justify-between group hover:bg-red-500/5 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/30 group-hover:scale-110 transition-transform shadow-[0_0_15px_#ff1e38]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
                    From {srv.startingPrice}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-white group-hover:text-red-400 transition-colors">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">{srv.fullDesc}</p>

                {/* Deliverables */}
                <div className="mt-4 flex flex-col gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                    Key Deliverables
                  </span>
                  {srv.deliverables.map((del, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400">Est. Timeline: {srv.timeline}</span>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    onOpenContact();
                  }}
                  className="flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-white transition-colors"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
