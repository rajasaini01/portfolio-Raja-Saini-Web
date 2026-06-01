import React, { useState } from "react";
import { Terminal, Cpu, Volume2, VolumeX, Radio, Layers, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { sfx } from "./WebAudioSFX";

interface ConsoleHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  onScanTrigger: () => void;
}

export default function ConsoleHeader({
  activeTab,
  setActiveTab,
  isMuted,
  setIsMuted,
  onScanTrigger,
}: ConsoleHeaderProps) {
  const [isScanning, setIsScanning] = useState(false);

  const toggleSound = () => {
    const newMuted = !isMuted;
    sfx.setMute(newMuted);
    setIsMuted(newMuted);
    if (!newMuted) {
      sfx.playSuccess();
    }
  };

  const handleTabClick = (tab: string) => {
    sfx.playTick();
    setActiveTab(tab);
  };

  const runDiagnostic = () => {
    if (isScanning) return;
    sfx.playCompile();
    setIsScanning(true);
    onScanTrigger();
    setTimeout(() => {
      setIsScanning(false);
      sfx.playSuccess();
    }, 1800);
  };

  return (
    <header id="console_navbar" className="sticky top-0 z-50 border-b border-[#e2cfad]/40 bg-white/95 backdrop-blur-md shadow-2xs">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-3 sm:flex-row md:px-8">
        
        {/* Profile Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-classic-royal font-display text-xs font-bold text-classic-amber shadow-md border border-classic-amber/45">
            RS
            <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-classic-amber border border-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-base font-bold tracking-tight text-classic-royal">Raja Saini</h1>
              <span className="rounded-full bg-[#fef8eb] px-2 py-0.5 font-mono text-[9px] font-bold text-classic-gold border border-classic-amber/30 uppercase tracking-widest">
                Stable
              </span>
            </div>
          </div>
        </div>

        {/* Minimalist Navigation Tabs */}
        <nav className="flex flex-wrap items-center justify-center gap-0.5 rounded-full bg-slate-50 p-1 border border-[#e2cfad]/30">
          {[
            { id: "profile", label: "Overview", icon: Cpu },
            { id: "projects", label: "Projects", icon: Terminal },
            { id: "skills", label: "Skills Matrix", icon: Layers },
            { id: "experience", label: "Experience", icon: GraduationCap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-bold tracking-tight transition-all duration-300 relative overflow-hidden cursor-pointer ${
                  isActive
                    ? "bg-classic-royal text-white border border-classic-amber/35 shadow-xs"
                    : "text-slate-600 hover:text-classic-indigo hover:bg-slate-100"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-classic-amber" : "text-slate-400"}`} />
                {isActive && (
                  <motion.span 
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 bg-gradient-to-r from-classic-royal via-classic-royal/90 to-classic-indigo opacity-10 z-[-1]"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Telemetry Actions & Options */}
        <div className="flex items-center gap-2">
          
          {/* Environment pulse */}
          <div className="hidden items-center gap-1.5 rounded-full bg-slate-50 pl-2 pr-3 py-1 border border-slate-200 lg:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-classic-amber"></span>
            </span>
            <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase font-bold">
              Live
            </span>
          </div>

        </div>

      </div>
    </header>
  );
}
