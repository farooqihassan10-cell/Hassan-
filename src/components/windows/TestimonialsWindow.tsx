import React from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolioData';

export const TestimonialsWindow: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-red-500/40 transition-all flex flex-col justify-between group hover:bg-red-500/5 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-red-500/40" />
              </div>

              <p className="text-xs text-gray-200 italic leading-relaxed mb-6">
                "{t.content}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover border border-red-500/40"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                  {t.name}
                </h4>
                <p className="text-[10px] text-gray-400">{t.role} · {t.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
