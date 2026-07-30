import React from 'react';
import { PenTool, Code, Smartphone, Layers } from 'lucide-react';
import { WindowId } from '../types';
import { soundFx } from '../utils/soundEffects';

interface ExperienceOverviewCardsProps {
  onOpenWindow: (windowId: WindowId) => void;
}

export const ExperienceOverviewCards: React.FC<ExperienceOverviewCardsProps> = ({ onOpenWindow }) => {
  const cards = [
    {
      id: 'ui-ux',
      title: 'UI/UX DESIGN',
      desc: 'Designing intuitive and engaging user interfaces.',
      icon: PenTool,
      window: 'services' as WindowId
    },
    {
      id: 'web-dev',
      title: 'WEB DEVELOPMENT',
      desc: 'Building fast and responsive websites with modern tech.',
      icon: Code,
      window: 'services' as WindowId
    },
    {
      id: 'mobile-design',
      title: 'MOBILE DESIGN',
      desc: 'Creating seamless mobile experiences that users love.',
      icon: Smartphone,
      window: 'services' as WindowId
    },
    {
      id: 'branding',
      title: 'BRANDING',
      desc: 'Crafting unique brand identities that stand out.',
      icon: Layers,
      window: 'services' as WindowId
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 my-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-red-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ff1e38]" />
          <span>SERVICES & EXPERTISE CARDS</span>
        </h3>
        <span className="text-[10px] font-mono text-gray-400">Click any card to launch detailed OS window</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              onClick={() => {
                soundFx.playClick();
                onOpenWindow(card.window);
              }}
              className="cursor-pointer liquid-glass rounded-3xl p-5 border border-red-500/20 glass-droplets hover:border-red-500/60 hover:scale-105 transition-all duration-300 group shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 mb-4 group-hover:scale-110 transition-transform shadow-[0_0_15px_#ff1e38]">
                  <Icon className="w-6 h-6" />
                </div>

                <h4 className="text-sm font-extrabold text-white group-hover:text-red-400 transition-colors uppercase font-mono tracking-wider">
                  {card.title}
                </h4>

                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono font-bold text-red-400 group-hover:translate-x-1 transition-transform">
                <span>Expand Service →</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
