import React, { useState } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { ExperienceOverviewCards } from './components/ExperienceOverviewCards';
import { FeaturedProjectsCarousel } from './components/FeaturedProjectsCarousel';
import { BottomStatsBar } from './components/BottomStatsBar';
import { OsWindowModal } from './components/OsWindowModal';

// Window content views
import { AboutWindow } from './components/windows/AboutWindow';
import { SkillsWindow } from './components/windows/SkillsWindow';
import { ProjectsWindow } from './components/windows/ProjectsWindow';
import { ExperienceWindow } from './components/windows/ExperienceWindow';
import { ServicesWindow } from './components/windows/ServicesWindow';
import { TestimonialsWindow } from './components/windows/TestimonialsWindow';
import { ContactWindow } from './components/windows/ContactWindow';
import { ProjectDetailModal } from './components/windows/ProjectDetailModal';

import { WindowId, OsWindow, Project } from './types';
import { soundFx } from './utils/soundEffects';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // OS Windows state map
  const [windows, setWindows] = useState<Record<WindowId, OsWindow>>({
    about: { id: 'about', title: 'About Hassan Farooqi', iconName: 'User', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    skills: { id: 'skills', title: 'Skills & Tech Stack Matrix', iconName: 'Code', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    projects: { id: 'projects', title: 'Projects Portfolio Workspace', iconName: 'Folder', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    experience: { id: 'experience', title: 'Work Experience & History', iconName: 'Briefcase', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    services: { id: 'services', title: 'Design & Development Services', iconName: 'Wrench', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    testimonials: { id: 'testimonials', title: 'Client Reviews & Endorsements', iconName: 'MessageSquare', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    contact: { id: 'contact', title: 'Contact & Project Inquiries', iconName: 'Mail', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    certificates: { id: 'certificates', title: 'Certifications & Credentials', iconName: 'Award', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    timeline: { id: 'timeline', title: 'Career Journey Timeline', iconName: 'Clock', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    pricing: { id: 'pricing', title: 'Services Pricing & Packages', iconName: 'DollarSign', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    projectDetail: { id: 'projectDetail', title: 'Project Case Study', iconName: 'ExternalLink', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 }
  });

  const [highestZIndex, setHighestZIndex] = useState(20);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.enabled = next;
  };

  const handleOpenWindow = (windowId: WindowId, data?: any) => {
    soundFx.playWindowOpen();
    setHighestZIndex((prev) => prev + 1);
    setWindows((prev) => ({
      ...prev,
      [windowId]: {
        ...prev[windowId],
        isOpen: true,
        isMinimized: false,
        zIndex: highestZIndex + 1,
        data: data || prev[windowId].data
      }
    }));
  };

  const handleCloseWindow = (windowId: WindowId) => {
    soundFx.playClick();
    setWindows((prev) => ({
      ...prev,
      [windowId]: {
        ...prev[windowId],
        isOpen: false
      }
    }));
  };

  const handleMinimizeWindow = (windowId: WindowId) => {
    soundFx.playClick();
    setWindows((prev) => ({
      ...prev,
      [windowId]: {
        ...prev[windowId],
        isMinimized: true
      }
    }));
  };

  const handleMaximizeWindow = (windowId: WindowId) => {
    soundFx.playClick();
    setWindows((prev) => ({
      ...prev,
      [windowId]: {
        ...prev[windowId],
        isMaximized: !prev[windowId].isMaximized
      }
    }));
  };

  const handleFocusWindow = (windowId: WindowId) => {
    setHighestZIndex((prev) => prev + 1);
    setWindows((prev) => ({
      ...prev,
      [windowId]: {
        ...prev[windowId],
        zIndex: highestZIndex + 1
      }
    }));
  };

  const handleFocusHome = () => {
    soundFx.playClick();
    // Minimize or close all windows so hero is visible
    setWindows((prev) => {
      const updated = { ...prev };
      (Object.keys(updated) as WindowId[]).forEach((key) => {
        updated[key] = { ...updated[key], isMinimized: true };
      });
      return updated;
    });
  };

  const activeWindowsMap = (Object.keys(windows) as WindowId[]).reduce((acc, key) => {
    acc[key] = windows[key].isOpen && !windows[key].isMinimized;
    return acc;
  }, {} as Record<WindowId, boolean>);

  return (
    <div className="relative min-h-screen bg-[#030305] text-white selection:bg-red-500 selection:text-white font-sans overflow-x-hidden">
      {/* Background Interactive Canvas */}
      <BackgroundCanvas />

      {/* Custom Particle Cursor */}
      <CustomCursor />

      {/* Left Fixed Glass Sidebar */}
      <Sidebar
        activeWindows={activeWindowsMap}
        onOpenWindow={handleOpenWindow}
        onFocusHome={handleFocusHome}
      />

      {/* Top Floating Glass Bar */}
      <TopBar
        onOpenSearch={() => setSearchOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Single Page Operating System View */}
      <main className="pl-0 md:pl-64 pt-16 min-h-screen relative z-10">
        {/* Center Hero Section with Anime Artwork & Floating Widgets */}
        <HeroSection onOpenWindow={handleOpenWindow} />

        {/* Experience Overview Cards */}
        <ExperienceOverviewCards onOpenWindow={handleOpenWindow} />

        {/* Featured Projects Horizontal Snap Carousel */}
        <FeaturedProjectsCarousel
          onSelectProject={(p) => setSelectedProject(p)}
          onOpenAllProjects={() => handleOpenWindow('projects')}
        />

        {/* Bottom Stats & Work Together CTA Bar */}
        <BottomStatsBar onOpenContact={() => handleOpenWindow('contact')} />
      </main>

      {/* OS Windows Modals */}
      <OsWindowModal
        id="about"
        title={windows.about.title}
        isOpen={windows.about.isOpen}
        isMinimized={windows.about.isMinimized}
        isMaximized={windows.about.isMaximized}
        zIndex={windows.about.zIndex}
        onClose={() => handleCloseWindow('about')}
        onMinimize={() => handleMinimizeWindow('about')}
        onMaximize={() => handleMaximizeWindow('about')}
        onFocus={() => handleFocusWindow('about')}
      >
        <AboutWindow onOpenContact={() => handleOpenWindow('contact')} />
      </OsWindowModal>

      <OsWindowModal
        id="skills"
        title={windows.skills.title}
        isOpen={windows.skills.isOpen}
        isMinimized={windows.skills.isMinimized}
        isMaximized={windows.skills.isMaximized}
        zIndex={windows.skills.zIndex}
        onClose={() => handleCloseWindow('skills')}
        onMinimize={() => handleMinimizeWindow('skills')}
        onMaximize={() => handleMaximizeWindow('skills')}
        onFocus={() => handleFocusWindow('skills')}
      >
        <SkillsWindow />
      </OsWindowModal>

      <OsWindowModal
        id="projects"
        title={windows.projects.title}
        isOpen={windows.projects.isOpen}
        isMinimized={windows.projects.isMinimized}
        isMaximized={windows.projects.isMaximized}
        zIndex={windows.projects.zIndex}
        onClose={() => handleCloseWindow('projects')}
        onMinimize={() => handleMinimizeWindow('projects')}
        onMaximize={() => handleMaximizeWindow('projects')}
        onFocus={() => handleFocusWindow('projects')}
      >
        <ProjectsWindow onSelectProject={(p) => setSelectedProject(p)} />
      </OsWindowModal>

      <OsWindowModal
        id="experience"
        title={windows.experience.title}
        isOpen={windows.experience.isOpen}
        isMinimized={windows.experience.isMinimized}
        isMaximized={windows.experience.isMaximized}
        zIndex={windows.experience.zIndex}
        onClose={() => handleCloseWindow('experience')}
        onMinimize={() => handleMinimizeWindow('experience')}
        onMaximize={() => handleMaximizeWindow('experience')}
        onFocus={() => handleFocusWindow('experience')}
      >
        <ExperienceWindow />
      </OsWindowModal>

      <OsWindowModal
        id="services"
        title={windows.services.title}
        isOpen={windows.services.isOpen}
        isMinimized={windows.services.isMinimized}
        isMaximized={windows.services.isMaximized}
        zIndex={windows.services.zIndex}
        onClose={() => handleCloseWindow('services')}
        onMinimize={() => handleMinimizeWindow('services')}
        onMaximize={() => handleMaximizeWindow('services')}
        onFocus={() => handleFocusWindow('services')}
      >
        <ServicesWindow onOpenContact={() => handleOpenWindow('contact')} />
      </OsWindowModal>

      <OsWindowModal
        id="testimonials"
        title={windows.testimonials.title}
        isOpen={windows.testimonials.isOpen}
        isMinimized={windows.testimonials.isMinimized}
        isMaximized={windows.testimonials.isMaximized}
        zIndex={windows.testimonials.zIndex}
        onClose={() => handleCloseWindow('testimonials')}
        onMinimize={() => handleMinimizeWindow('testimonials')}
        onMaximize={() => handleMaximizeWindow('testimonials')}
        onFocus={() => handleFocusWindow('testimonials')}
      >
        <TestimonialsWindow />
      </OsWindowModal>

      <OsWindowModal
        id="contact"
        title={windows.contact.title}
        isOpen={windows.contact.isOpen}
        isMinimized={windows.contact.isMinimized}
        isMaximized={windows.contact.isMaximized}
        zIndex={windows.contact.zIndex}
        onClose={() => handleCloseWindow('contact')}
        onMinimize={() => handleMinimizeWindow('contact')}
        onMaximize={() => handleMaximizeWindow('contact')}
        onFocus={() => handleFocusWindow('contact')}
      >
        <ContactWindow />
      </OsWindowModal>

      {/* Project Case Study Deep-Dive Popup */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Command Palette Search Modal */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenWindow={handleOpenWindow}
      />
    </div>
  );
}
