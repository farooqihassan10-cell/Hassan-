import React, { useState } from 'react';
import { 
  Home, 
  User, 
  Code2, 
  FolderGit2, 
  Briefcase, 
  Wrench, 
  MessageSquare, 
  Mail, 
  Download, 
  Linkedin, 
  Instagram, 
  Github, 
  Dribbble,
  Sparkles,
  Award,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { WindowId } from '../types';
import { MusicPlayer } from './MusicPlayer';
import { soundFx } from '../utils/soundEffects';

interface SidebarProps {
  activeWindows: Record<WindowId, boolean>;
  onOpenWindow: (windowId: WindowId) => void;
  onFocusHome: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeWindows,
  onOpenWindow,
  onFocusHome
}) => {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const navItems: { id: WindowId | 'home'; label: string; icon: any }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (id: WindowId | 'home') => {
    soundFx.playClick();
    if (id === 'home') {
      onFocusHome();
    } else {
      onOpenWindow(id);
    }
    setMobileExpanded(false);
  };

  return (
    <aside 
      className={`fixed left-2 sm:left-4 top-2 sm:top-4 bottom-2 sm:bottom-4 z-50 flex flex-col justify-between liquid-glass rounded-3xl p-2.5 sm:p-4 border border-red-500/20 shadow-[0_0_35px_rgba(0,0,0,0.9)] glass-droplets overflow-y-auto no-scrollbar transition-all duration-300 ${
        mobileExpanded ? 'w-64 bg-black/90 backdrop-blur-2xl' : 'w-14 sm:w-16 md:w-64'
      }`}
    >
      {/* Brand & Logo */}
      <div className="flex flex-col gap-3">
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer group flex items-center gap-3 p-1.5 sm:p-2 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-all justify-center md:justify-start"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-900 flex items-center justify-center font-black text-lg sm:text-xl text-white shadow-[0_0_15px_#ff1e38] group-hover:scale-105 transition-transform shrink-0">
            HF
          </div>
          <div className={`hidden ${mobileExpanded ? 'block' : 'md:block'}`}>
            <h1 className="text-sm font-bold tracking-wider text-white group-hover:text-red-400 transition-colors uppercase font-mono leading-tight">
              HASSAN
            </h1>
            <p className="text-[9px] text-gray-400 tracking-widest uppercase">
              UX/UI DESIGNER
            </p>
          </div>
        </div>

        {/* Mobile Toggle Button for small screens */}
        <button
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="md:hidden flex items-center justify-center p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          title="Toggle Navigation Menu"
        >
          {mobileExpanded ? <X className="w-4 h-4 text-red-400" /> : <Menu className="w-4 h-4 text-red-400" />}
        </button>

        {/* Navigation List */}
        <nav className="flex flex-col gap-1.5 mt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isOpen = item.id !== 'home' && activeWindows[item.id as WindowId];

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                title={item.label}
                className={`relative flex items-center justify-center md:justify-between px-2.5 sm:px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  mobileExpanded ? 'justify-between' : ''
                } ${
                  isOpen
                    ? 'bg-red-500/20 text-white border border-red-500/40 shadow-[0_0_15px_rgba(255,30,56,0.2)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 shrink-0 ${
                      isOpen ? 'text-red-400' : 'text-gray-400 group-hover:text-red-400'
                    }`}
                  />
                  <span className={`hidden ${mobileExpanded ? 'inline-block' : 'md:inline-block'}`}>
                    {item.label}
                  </span>
                </div>

                {/* Status Dot for open OS windows */}
                {isOpen && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ff1e38] animate-pulse shrink-0" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Middle/Bottom Accessories */}
      <div className="flex flex-col gap-2.5 mt-3 pt-3 border-t border-white/5">
        {/* Social Icons */}
        <div className={`items-center justify-between px-1 text-gray-400 hidden ${mobileExpanded ? 'flex' : 'md:flex'}`}>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-red-400 hover:bg-white/5 transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-red-400 hover:bg-white/5 transition-all"
            title="Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-red-400 hover:bg-white/5 transition-all"
            title="GitHub"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-red-400 hover:bg-white/5 transition-all"
            title="Dribbble"
          >
            <Dribbble className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Music Player */}
        <MusicPlayer />

        {/* Download CV Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            alert('Downloading Hassan Farooqi - Resume / CV...');
          }}
          title="Download CV"
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-white text-xs font-semibold transition-all group shadow-sm active:scale-95"
        >
          <Download className="w-3.5 h-3.5 text-red-400 group-hover:translate-y-0.5 transition-transform shrink-0" />
          <span className={`hidden ${mobileExpanded ? 'inline' : 'md:inline'}`}>Download CV</span>
        </button>
      </div>
    </aside>
  );
};
