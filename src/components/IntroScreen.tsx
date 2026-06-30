import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Power, Radio } from 'lucide-react';

interface IntroScreenProps {
  onEnter: () => void;
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [isActivating, setIsActivating] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);

  const playTVOnSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      // Retro hum rising & gliding
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.5);
      
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
      
      // High frequency spark chime
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        osc2.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3); // C6
        
        gain2.gain.setValueAtTime(0.08, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.4);
      }, 100);
    } catch (e) {
      console.warn("AudioContext blocked or failed: ", e);
    }
  };

  const handleResume = () => {
    if (hasClicked) return;
    setHasClicked(true);
    playTVOnSound();
    setIsActivating(true);
    
    // Zoom in and hold before entering homepage
    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <div id="intro-screen" className="relative w-screen h-screen bg-[#0A0B14] flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Dynamic Background Grid and Lights */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-950/20 via-neutral-950/90 to-[#0A0B14]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      
      {/* Background Mesh Gradients (Frosted Theme) */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/15 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <motion.div 
        className="relative z-10 flex flex-col items-center"
        animate={isActivating ? { scale: 5.5, filter: "blur(4px)", opacity: 0 } : { scale: 1 }}
        transition={{ duration: 1.1, ease: [0.85, 0, 0.15, 1] }}
      >
        {/* Retro 2D TV Shell */}
        <div className="relative w-80 h-64 md:w-96 md:h-76 bg-zinc-800 rounded-3xl p-5 border-4 border-zinc-700 shadow-[0_0_50px_rgba(99,102,241,0.15)] flex flex-col justify-between">
          
          {/* TV Screen Framing */}
          <div className="relative flex-1 bg-zinc-950 rounded-2xl border-4 border-zinc-900 overflow-hidden shadow-inner flex items-center justify-center">
            
            {/* Ambient CRT glow inside screen */}
            <div className="absolute inset-0 bg-emerald-500/5 mix-blend-color-dodge pointer-events-none" />

            {/* Glowing Scanlines Effect */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />
            <div className="absolute inset-0 pointer-events-none z-10 opacity-15" style={{
              backgroundImage: `repeating-linear-gradient(0deg, #000, #000 2px, transparent 2px, transparent 4px)`
            }} />
            
            {/* Screen static/grain simulation */}
            <div className="absolute inset-0 pointer-events-none z-10 animate-[pulse_0.15s_infinite] opacity-[0.03] bg-white" />

            {/* Neon Green CRT Scanline & Text */}
            <div className="flex flex-col items-center justify-center text-center space-y-1">
              <span className="text-xs text-emerald-400/60 tracking-[0.3em] font-mono animate-pulse">SYSTEM ONLINE</span>
              
              <div className="relative">
                <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-400 font-mono tracking-wider filter drop-shadow-[0_0_8px_rgba(52,211,153,0.7)] animate-[flicker_2s_infinite]">
                  EDUSODES
                </h1>
                {/* Horizontal scanning light bar */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-300 opacity-50 animate-[scan_3s_linear_infinite]" />
              </div>
              
              <span className="text-[10px] text-emerald-500/40 font-mono tracking-widest mt-1">SST SEASONS 10-12</span>
            </div>
          </div>

          {/* TV Bottom Bezel and Controls */}
          <div className="h-10 mt-3 flex items-center justify-between px-2 text-zinc-500">
            {/* Left vents */}
            <div className="flex space-x-1.5">
              <div className="w-1.5 h-6 bg-zinc-900 rounded-full" />
              <div className="w-1.5 h-6 bg-zinc-900 rounded-full" />
              <div className="w-1.5 h-6 bg-zinc-900 rounded-full" />
              <div className="w-1.5 h-6 bg-zinc-900 rounded-full" />
              <div className="w-1.5 h-6 bg-zinc-900 rounded-full" />
            </div>

            {/* Middle logo stamp */}
            <div className="text-[9px] font-mono tracking-widest uppercase text-zinc-600 flex items-center gap-1 font-bold">
              <Radio size={10} className="text-indigo-500 animate-pulse" /> SST TRON 2000
            </div>

            {/* Right rotary dials and power button mockup */}
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center animate-spin" style={{ animationDuration: '10s' }}>
                <div className="w-1 h-2 bg-zinc-600 rounded-full origin-bottom" />
              </div>
              <div className="w-4 h-4 rounded-full bg-red-800/80 border border-red-700 flex items-center justify-center shadow-[0_0_5px_rgba(239,68,68,0.4)] animate-pulse" />
            </div>
          </div>
        </div>

        {/* TV Stands legs */}
        <div className="w-64 h-3 flex justify-between px-8">
          <div className="w-5 h-full bg-zinc-700 rounded-b-xl origin-top transform -rotate-12 border-b-2 border-zinc-900" />
          <div className="w-5 h-full bg-zinc-700 rounded-b-xl origin-top transform rotate-12 border-b-2 border-zinc-900" />
        </div>
      </motion.div>

      {/* Pulsing RESUME/TURN ON Button below */}
      <AnimatePresence>
        {!isActivating && (
          <motion.div 
            className="absolute bottom-20 z-10 flex flex-col items-center space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-zinc-400 text-sm font-sans tracking-wide">Ready to produce SST on the big screen?</p>
            
            <button
              id="tv-resume-btn"
              onClick={handleResume}
              disabled={hasClicked}
              className="group relative px-8 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 text-white rounded-full font-bold text-lg tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_rgba(168,85,247,0.8)] flex items-center gap-3 cursor-pointer"
            >
              {/* Pulsing external wave ring */}
              <div className="absolute inset-0 rounded-full border-2 border-purple-400 animate-ping opacity-25 scale-105 pointer-events-none" />
              
              <Power className="w-5 h-5 text-purple-200 group-hover:rotate-45 transition-transform" />
              <span>RESUME SHOW</span>
            </button>

            <span className="text-[10px] text-zinc-600 font-mono tracking-widest mt-2 uppercase">
              Click to power up the theater
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styled inline animation states for flickering/scanning */}
      <style>{`
        @keyframes flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
            opacity: 1;
            text-shadow: 0 0 10px rgba(52, 211, 153, 0.8), 0 0 20px rgba(52, 211, 153, 0.4);
          }
          20%, 24%, 55% {
            opacity: 0.75;
            text-shadow: none;
          }
        }
        @keyframes scan {
          0% {
            transform: translateY(-20px);
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(120px);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}
