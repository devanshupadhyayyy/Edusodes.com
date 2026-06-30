import { motion } from 'motion/react';
import { ClassLevel } from '../types';
import { ShieldAlert, LogIn, Award, Tv, Map, Calendar, ChevronDown, User, Sun, Moon, BookOpen } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  selectedClass: ClassLevel;
  onClassSelect: (cls: ClassLevel) => void;
  onVaultClick: () => void;
  onLoginClick: () => void;
  syllabusProgress: number; // 0 to 100
  activeTab: 'cinema' | 'timeline' | 'map' | 'revision';
  setActiveTab: (tab: 'cinema' | 'timeline' | 'map' | 'revision') => void;
  userLoggedIn: boolean;
  theme: 'dark-academy' | 'light-paper';
  onThemeToggle: () => void;
}

export default function Header({
  selectedClass,
  onClassSelect,
  onVaultClick,
  onLoginClick,
  syllabusProgress,
  activeTab,
  setActiveTab,
  userLoggedIn,
  theme,
  onThemeToggle
}: HeaderProps) {
  const [showProgressTooltip, setShowProgressTooltip] = useState(false);

  // SVG parameters for Syllabus Completed Ring
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (syllabusProgress / 100) * circumference;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 py-3.5 md:px-8 flex items-center justify-between shadow-lg">
      
      {/* Brand Logo */}
      <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('cinema')}>
        <div className="w-9 h-9 rounded-lg bg-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          <Tv className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-wider text-white font-sans flex items-center gap-1">
            EDUSODES
          </span>
          <span className="text-[9px] text-purple-400 font-mono tracking-widest leading-none font-bold">
            SST FOR BIG SCREEN
          </span>
        </div>
      </div>
 
      {/* Main Core Navigation Links (Class Selector) */}
      <nav className="hidden lg:flex items-center space-x-1 glass-panel-heavy p-1 rounded-full border border-white/10">
        {(['10', '11', '12'] as ClassLevel[]).map((cls) => (
          <button
            key={cls}
            id={`nav-class-${cls}`}
            onClick={() => onClassSelect(cls)}
            className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              selectedClass === cls
                ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Class {cls}
          </button>
        ))}
      </nav>
 
      {/* Center Interactive Tab Switcher for different Learning Modes */}
      <div className="flex items-center space-x-1 glass-panel-heavy border border-white/10 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('cinema')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'cinema'
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
          title="Cinema Episodes"
        >
          <Tv size={14} />
          <span className="hidden sm:inline">Episodes</span>
        </button>
        
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'timeline'
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
          title="History Timeline"
        >
          <Calendar size={14} />
          <span className="hidden sm:inline">Timeline</span>
        </button>
 
        <button
          onClick={() => setActiveTab('map')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'map'
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
          title="Geography Map"
        >
          <Map size={14} />
          <span className="hidden sm:inline">Map Pins</span>
        </button>

        <button
          onClick={() => setActiveTab('revision')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'revision'
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
          title="Flashcard Revision"
        >
          <BookOpen size={14} />
          <span className="hidden sm:inline">Revision</span>
        </button>
      </div>
 
      {/* Right Side Options: Vault, Login, Syllabus Progress Ring */}
      <div className="flex items-center space-x-4">
        
        {/* The Vault CTA (Premium Lock Highlight) */}
        <button
          id="header-vault-btn"
          onClick={onVaultClick}
          className="relative px-3 md:px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400 text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all cursor-pointer animate-pulse"
        >
          <ShieldAlert className="w-3.5 h-3.5 animate-bounce" />
          <span className="hidden md:inline">The Vault</span>
          <span className="md:hidden">Vault</span>
        </button>
 
        {/* Syllabus Completed Ring Container */}
        <div 
          className="relative flex items-center space-x-2 cursor-pointer"
          onMouseEnter={() => setShowProgressTooltip(true)}
          onMouseLeave={() => setShowProgressTooltip(false)}
          onClick={() => setShowProgressTooltip(!showProgressTooltip)}
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Background circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="20"
                cy="20"
                r={radius}
                className="stroke-neutral-800"
                strokeWidth="3.5"
                fill="transparent"
              />
              {/* Progress circle */}
              <motion.circle
                cx="20"
                cy="20"
                r={radius}
                className="stroke-purple-400"
                strokeWidth="3.5"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-purple-400">
              {syllabusProgress}%
            </div>
          </div>
          <span className="hidden xl:inline text-xs font-semibold text-zinc-300">Completed</span>
 
          {/* Interactive Syllabus Details Tooltip */}
          {showProgressTooltip && (
            <div className="absolute top-12 right-0 w-64 glass-panel border border-white/15 rounded-xl p-4 shadow-2xl z-50 text-left backdrop-blur-xl">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1">
                <Award size={14} className="text-yellow-400" /> Syllabus Milestone
              </h4>
              <p className="text-[11px] text-zinc-400 mb-3">You completed {syllabusProgress}% of Class {selectedClass} Social Science syllabus. Keep going!</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-zinc-500">History:</span>
                  <span className="text-purple-400 font-bold">2/3 Episodes</span>
                </div>
                <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-purple-400 h-full w-[66%]" />
                </div>
 
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-zinc-500">Geography:</span>
                  <span className="text-purple-400 font-bold">1/2 Episodes</span>
                </div>
                <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-purple-400 h-full w-[50%]" />
                </div>
              </div>
            </div>
          )}
        </div>
 
        {/* Theme Switcher */}
        <button
          id="theme-switcher-btn"
          onClick={onThemeToggle}
          className="p-2 rounded-lg border border-white/10 glass-panel-heavy hover:bg-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
          title={theme === 'dark-academy' ? "Switch to Light Paper" : "Switch to Dark Academy"}
        >
          {theme === 'dark-academy' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-purple-600" />
          )}
          <span className="hidden sm:inline text-[10px] font-black tracking-wider uppercase">
            {theme === 'dark-academy' ? 'Dark' : 'Light'}
          </span>
        </button>

        {/* User Login Dashboard Status */}
        <button
          onClick={onLoginClick}
          className="p-2 rounded-lg border border-white/10 glass-panel-heavy hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          title={userLoggedIn ? "View Dashboard" : "Student Login"}
        >
          {userLoggedIn ? (
            <div className="flex items-center space-x-1">
              <div className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-[9px] text-white font-bold">
                E
              </div>
              <ChevronDown size={12} className="text-zinc-400" />
            </div>
          ) : (
            <LogIn className="w-4 h-4" />
          )}
        </button>
 
      </div>
    </header>
  );
}
