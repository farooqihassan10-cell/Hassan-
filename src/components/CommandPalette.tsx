import React, { useState, useEffect } from 'react';
import { Search, X, Folder, Code, User, Briefcase, Mail, Sparkles, ExternalLink } from 'lucide-react';
import { WindowId } from '../types';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (windowId: WindowId, data?: any) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenWindow
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundFx.playClick();
        if (isOpen) onClose();
        else {
          // Open
          setQuery('');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.techStack.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  const quickWindows: { id: WindowId; title: string; desc: string; icon: any }[] = [
    { id: 'about', title: 'About Hassan Farooqi', desc: 'Bio, philosophy & journey', icon: User },
    { id: 'skills', title: 'Skills & Tech Stack', desc: 'Interactive skill levels & tools', icon: Code },
    { id: 'projects', title: 'Featured Projects', desc: 'Case studies & live demos', icon: Folder },
    { id: 'experience', title: 'Work Experience', desc: 'Roles, timeline & achievements', icon: Briefcase },
    { id: 'contact', title: 'Contact & Inquiries', desc: 'Send message or request quote', icon: Mail }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl liquid-glass rounded-3xl border border-red-500/40 shadow-[0_0_50px_rgba(255,30,56,0.2)] glass-droplets overflow-hidden"
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
          <Search className="w-5 h-5 text-red-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project name, or technology..."
            autoFocus
            className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder-gray-500"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 flex flex-col gap-3">
          {/* Windows / Main Pages */}
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 px-2">
              System Modules
            </span>
            <div className="flex flex-col gap-1 mt-1">
              {quickWindows.map((win) => {
                const Icon = win.icon;
                return (
                  <button
                    key={win.id}
                    onClick={() => {
                      soundFx.playClick();
                      onOpenWindow(win.id);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-red-500/15 border border-transparent hover:border-red-500/30 text-left transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-red-500/20 text-red-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-red-400">
                          {win.title}
                        </div>
                        <div className="text-[10px] text-gray-400">{win.desc}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 group-hover:text-white">Open →</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div className="pt-2 border-t border-white/5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 px-2">
                Projects ({filteredProjects.length})
              </span>
              <div className="flex flex-col gap-1 mt-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      soundFx.playClick();
                      onOpenWindow('projectDetail', p);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 text-left transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-10 h-10 rounded-lg object-cover border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-red-400">
                          {p.title}
                        </div>
                        <div className="text-[10px] text-gray-400">{p.category}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-white/10 bg-black/40 flex items-center justify-between text-[10px] text-gray-400 font-mono">
          <span>Navigate with ⌘K / ESC to close</span>
          <span className="text-red-400 font-bold">HASSAN OS v3.0</span>
        </div>
      </div>
    </div>
  );
};
