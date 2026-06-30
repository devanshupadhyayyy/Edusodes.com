import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Tv, Map, Calendar, Sparkles, Trophy, ShieldAlert, 
  LogIn, Flame, GraduationCap, ChevronRight, BookOpen, Star 
} from 'lucide-react';

import IntroScreen from './components/IntroScreen';
import Header from './components/Header';
import EpisodePlayer from './components/EpisodePlayer';
import HistoryTimeline from './components/HistoryTimeline';
import InteractiveMap from './components/InteractiveMap';
import FlashcardRevision from './components/FlashcardRevision';
import TheVault from './components/TheVault';
import DoubtBox from './components/DoubtBox';
import { curriculumData } from './data';
import { ClassLevel } from './types';

export default function App() {
  const [showIntro, setShowIntro] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassLevel>('10');
  const [activeTab, setActiveTab] = useState<'cinema' | 'timeline' | 'map' | 'revision'>('cinema');
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [theme, setTheme] = useState<'dark-academy' | 'light-paper'>(() => {
    return (localStorage.getItem('edusodes-theme') as 'dark-academy' | 'light-paper') || 'dark-academy';
  });

  useEffect(() => {
    localStorage.setItem('edusodes-theme', theme);
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'light-paper') {
      root.classList.add('light-paper');
      body.classList.add('light-paper');
      root.classList.remove('dark-academy');
      body.classList.remove('dark-academy');
    } else {
      root.classList.add('dark-academy');
      body.classList.add('dark-academy');
      root.classList.remove('light-paper');
      body.classList.remove('light-paper');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark-academy' ? 'light-paper' : 'dark-academy');
  };
  
  // Track study streaks or syllabus completion percent based on Class
  const getSyllabusProgress = (cls: ClassLevel) => {
    switch (cls) {
      case '10': return 64;
      case '11': return 45;
      case '12': return 50;
      default: return 60;
    }
  };

  const activeSeasons = curriculumData[selectedClass] || [];

  const handleClassSelect = (cls: ClassLevel) => {
    setSelectedClass(cls);
    // Smooth scroll down to LMS section when class is clicked
    setTimeout(() => {
      document.getElementById('lms-workspace')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleVaultClick = () => {
    document.getElementById('vault-hub-section')?.scrollIntoView({ behavior: 'smooth' });
    // Simulate clicking the first locked item to open checkout modal
    setTimeout(() => {
      const firstLocked = document.getElementById('vault-item-v1');
      if (firstLocked) {
        firstLocked.click();
      }
    }, 450);
  };

  const handleLoginClick = () => {
    if (userLoggedIn) {
      setUserLoggedIn(false);
      alert("👋 Logged out of student portal successfully.");
    } else {
      setUserLoggedIn(true);
      alert("🎉 Student Login Successful! Welcome back, Edusoder Cadet.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0B14] text-neutral-100 flex flex-col font-sans relative overflow-hidden">
      
      {/* Background Mesh Gradients (Frosted Glass Theme) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/25 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/15 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] bg-orange-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <IntroScreen onEnter={() => setShowIntro(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col relative z-10"
          >
            {/* Minimalist Top Navigation bar */}
            <Header
              selectedClass={selectedClass}
              onClassSelect={setSelectedClass}
              onVaultClick={handleVaultClick}
              onLoginClick={handleLoginClick}
              syllabusProgress={getSyllabusProgress(selectedClass)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              userLoggedIn={userLoggedIn}
              theme={theme}
              onThemeToggle={toggleTheme}
            />

            {/* HERO HERO SECTION (Cinematic Big Screen) */}
            <section className="relative w-full overflow-hidden bg-transparent py-16 md:py-24 border-b border-white/10">
              
              <div className="w-full max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
                <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/30 px-3.5 py-1.5 rounded-full text-xs text-purple-400 font-bold uppercase tracking-wider animate-pulse">
                  <Flame size={13} className="text-orange-500" />
                  <span>SST SEASONS 10, 11 & 12 • OUT NOW</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white font-display max-w-4xl mx-auto leading-none uppercase">
                  Social Science, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-emerald-400">Produced for the Big Screen.</span>
                </h1>
                
                <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                  Ditch the boring textbooks. Revise Class 10-12 Social Studies with high-yield cinematic lectures, vertical chronological timelines, board map markings, and competitive quizzes.
                </p>

                {/* Primary & Secondary Call To Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
                  <button
                    onClick={() => {
                      setActiveTab('cinema');
                      document.getElementById('lms-workspace')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-8 py-3.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(168,85,247,0.35)] hover:shadow-[0_4px_35px_rgba(168,85,247,0.55)] transition-all cursor-pointer"
                  >
                    <Tv size={14} />
                    <span>Start Episode 01</span>
                  </button>
                  <button
                    onClick={handleVaultClick}
                    className="w-full sm:w-auto px-8 py-3.5 backdrop-blur-md bg-white/5 border border-white/20 text-white hover:bg-white/10 rounded-xl text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ShieldAlert size={14} className="text-orange-400 animate-pulse" />
                    <span>Unlock The Vault</span>
                  </button>
                </div>
              </div>
            </section>

            {/* INTERACTIVE CLASS HUBS (Bento Cards layout) */}
            <section className="w-full max-w-7xl mx-auto px-4 py-12 space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest flex items-center justify-center gap-1">
                  <GraduationCap size={14} /> Select Season
                </span>
                <h3 className="text-xl font-black text-white uppercase tracking-tight">CLASSES CHANNELS</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Class 10 Hub */}
                <motion.div 
                  key={`class-10-${selectedClass}`}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0 }}
                  whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleClassSelect('10')}
                  className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-500 cursor-pointer glow-card-purple relative overflow-hidden ${
                    selectedClass === '10'
                      ? 'bg-white/10 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.25)]'
                      : 'bg-white/5 border-white/10 hover:border-purple-500/50'
                  }`}
                >
                  <div className="absolute right-4 top-4 text-xs font-black text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/30 uppercase tracking-widest font-mono">
                    Board Prep
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-2xl font-bold text-purple-400">
                      10
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-white uppercase tracking-tight">Class X Hub</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        Features Satyagraha details, metallic bauxite belts, and Federal power models. Perfect for board preparation.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-purple-400 font-bold uppercase tracking-wider pt-2 group">
                      <span>Enter Channel</span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>

                {/* Class 11 Hub */}
                <motion.div 
                  key={`class-11-${selectedClass}`}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                  whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleClassSelect('11')}
                  className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-500 cursor-pointer glow-card-emerald relative overflow-hidden ${
                    selectedClass === '11'
                      ? 'bg-white/10 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                      : 'bg-white/5 border-white/10 hover:border-emerald-500/50'
                  }`}
                >
                  <div className="absolute right-4 top-4 text-xs font-black text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-widest font-mono">
                    Core Humanities
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-2xl font-bold text-emerald-400">
                      11
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-white uppercase tracking-tight">Class XI Hub</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        Covers Mesopotamia civilization, ancient cuneiform clay script origins, and world physical topography.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold uppercase tracking-wider pt-2 group">
                      <span>Enter Channel</span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>

                {/* Class 12 Hub */}
                <motion.div 
                  key={`class-12-${selectedClass}`}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
                  whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleClassSelect('12')}
                  className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-500 cursor-pointer glow-card-orange relative overflow-hidden ${
                    selectedClass === '12'
                      ? 'bg-white/10 border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.25)]'
                      : 'bg-white/5 border-white/10 hover:border-orange-500/50'
                  }`}
                >
                  <div className="absolute right-4 top-4 text-xs font-black text-orange-400 bg-orange-500/20 px-2 py-0.5 rounded border border-orange-500/30 uppercase tracking-widest font-mono">
                    Advanced Board
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-2xl font-bold text-orange-400">
                      12
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-white uppercase tracking-tight">Class XII Hub</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        Explores the Indus Valley / Harappan planning, beads, steatite seals, and complex human geographies.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-orange-400 font-bold uppercase tracking-wider pt-2 group">
                      <span>Enter Channel</span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>

              </div>
            </section>

            {/* MAIN WORKSPACE SECTION (Cinema / Timeline / Map) */}
            <div id="lms-workspace" className="backdrop-blur-md bg-white/2 border-t border-b border-white/10 py-6">
              <AnimatePresence mode="wait">
                {activeTab === 'cinema' && (
                  <motion.div
                    key="cinema-mode"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <EpisodePlayer seasons={activeSeasons} onUnlockPremium={handleVaultClick} />
                  </motion.div>
                )}

                {activeTab === 'timeline' && (
                  <motion.div
                    key="timeline-mode"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <HistoryTimeline />
                  </motion.div>
                )}

                {activeTab === 'map' && (
                  <motion.div
                    key="map-mode"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <InteractiveMap />
                  </motion.div>
                )}

                {activeTab === 'revision' && (
                  <motion.div
                    key="revision-mode"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <FlashcardRevision />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* THE VAULT HUB (Pricing Modal resides inside) */}
            <div id="vault-hub-section" className="bg-transparent">
              <TheVault 
                vaultUnlocked={vaultUnlocked} 
                onUnlockAll={() => setVaultUnlocked(true)} 
              />
            </div>

            {/* AI CHATBOT DOUBT BOX FLOATER */}
            <DoubtBox />

            {/* PREMIUM FOOTER WITH SEO KEYWORDS AND CLASS LINKS */}
            <footer className="backdrop-blur-md bg-[#0A0B14]/80 border-t border-white/10 px-4 py-12 md:px-8 mt-auto relative z-10">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                
                {/* Brand profile */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center">
                      <Tv size={16} />
                    </div>
                    <span className="font-extrabold tracking-wider text-white">EDUSODES</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">
                    The premium streaming theater for Class 10-12 Social Science (SST) studies. Reinventing lectures with cinematic excellence and CBSE board mapping.
                  </p>
                </div>

                {/* Class Channels */}
                <div className="space-y-3 text-xs font-semibold text-zinc-400">
                  <h5 className="text-[10px] font-black text-white tracking-widest uppercase">Class Seasons</h5>
                  <ul className="space-y-2">
                    <li><button onClick={() => handleClassSelect('10')} className="hover:text-purple-400 text-left">Class 10 SST Notes & Videos</button></li>
                    <li><button onClick={() => handleClassSelect('11')} className="hover:text-purple-400 text-left">Class 11 World History Chapters</button></li>
                    <li><button onClick={() => handleClassSelect('12')} className="hover:text-purple-400 text-left">Class 12 History & Geography</button></li>
                  </ul>
                </div>

                {/* Quick Revision tools */}
                <div className="space-y-3 text-xs font-semibold text-zinc-400">
                  <h5 className="text-[10px] font-black text-white tracking-widest uppercase">Study Tools</h5>
                  <ul className="space-y-2">
                    <li><button onClick={() => setActiveTab('timeline')} className="hover:text-purple-400 text-left">SST Scroll History Timeline</button></li>
                    <li><button onClick={() => setActiveTab('map')} className="hover:text-purple-400 text-left">Geography Interactive Minerals Map</button></li>
                    <li><button onClick={() => handleVaultClick()} className="hover:text-purple-400 text-left">Board Weightage Cheat Sheets</button></li>
                  </ul>
                </div>

                {/* SEO and tags brief */}
                <div className="space-y-3 text-[11px] font-medium text-zinc-500">
                  <h5 className="text-[10px] font-black text-white tracking-widest uppercase">Board Syllabus SEO</h5>
                  <p className="leading-relaxed">
                    Edusodes provides high-yield **Class 10 SST Notes**, **Class 12 History Lectures**, **Edusodes SST study guides**, and **Interactive Social Science Assignments** designed by academic experts to ace state and central board examinations.
                  </p>
                </div>

              </div>

              {/* Lower legal line */}
              <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-zinc-500 font-bold tracking-wider font-mono gap-4 uppercase">
                <span>© {new Date().getFullYear()} Edusodes Inc. All rights reserved.</span>
                <div className="flex items-center space-x-4">
                  <a href="#" className="hover:text-white">Privacy policy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-white">Terms of use</a>
                  <span>•</span>
                  <span className="text-purple-400 flex items-center gap-1">
                    <Star size={10} className="text-yellow-400" /> Produced in high-fidelity
                  </span>
                </div>
              </div>
            </footer>

            {/* Bottom Status Bar from theme */}
            <div className="px-6 md:px-12 py-3.5 bg-black/60 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-gray-500 border-t border-white/10 gap-3 relative z-20">
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                <span className="font-bold">SST 2.0 PROJECT</span>
                <span className="text-zinc-600">•</span>
                <span>EST. 2024</span>
                <span className="text-zinc-600">•</span>
                <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Server: Online
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold">Join the Leaderboard: 1,429 Edusoders Online</span>
                <div className="w-4 h-4 bg-white/10 rounded-full flex items-center justify-center text-[8px] text-white font-bold select-none cursor-help" title="Edusodes Help Portal">?</div>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
