import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Award, BookOpen, Star, AlertCircle, Sparkles, Filter } from 'lucide-react';
import { timelineEvents } from '../data';
import { TimelineEvent } from '../types';

export default function HistoryTimeline() {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(timelineEvents[2] || timelineEvents[0]);
  const [filterCategory, setFilterCategory] = useState<'All' | 'History' | 'Civics'>('All');

  const filteredEvents = timelineEvents.filter(ev => 
    filterCategory === 'All' ? true : ev.category === filterCategory
  );

  return (
    <div id="timeline-section" className="w-full max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Left 2 Columns: Vertical Timeline Stream */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1">
              <Calendar size={14} /> Time-Machine revision
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-1">
              SST HISTORIC CHRONOLOGY
            </h2>
          </div>

          {/* Filter pill controls */}
          <div className="flex items-center space-x-1.5 glass-panel-heavy border border-white/10 p-1 rounded-xl shrink-0">
            {(['All', 'History', 'Civics'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider transition-all cursor-pointer ${
                  filterCategory === cat
                    ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Timeline Stream */}
        <div className="relative pl-6 md:pl-10 space-y-8 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
          
          {/* Vertical central stem line */}
          <div className="absolute left-[29px] md:left-[45px] top-4 bottom-4 w-1 bg-gradient-to-b from-purple-500 via-orange-500 to-emerald-500 rounded-full" />

          {filteredEvents.map((ev, index) => {
            const isSelected = selectedEvent?.id === ev.id;
            const borderColors = 
              ev.category === 'History' ? 'border-purple-500/30' : 
              ev.category === 'Civics' ? 'border-orange-500/30' : 'border-emerald-500/30';
            
            const badgeGlow = 
              ev.category === 'History' ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]' : 
              ev.category === 'Civics' ? 'bg-orange-600 text-white shadow-[0_0_12px_rgba(249,115,22,0.5)]' : 
              'bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.5)]';

            return (
              <motion.div
                key={ev.id}
                id={`timeline-event-${ev.id}`}
                onClick={() => setSelectedEvent(ev)}
                className={`relative p-5 rounded-2xl border-2 backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col sm:flex-row gap-4 items-start ${
                  isSelected 
                    ? 'bg-purple-950/25 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.15)]' 
                    : `glass-panel border-white/5 hover:border-white/15`
                }`}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                {/* Node Year Indicator */}
                <div className="absolute -left-[35px] md:-left-[51px] top-6 z-10">
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs font-black font-mono border-2 border-neutral-950 ${badgeGlow}`}>
                    {ev.year.substring(2)}
                  </div>
                </div>

                {/* Content Side */}
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-white font-mono tracking-tight">{ev.year}</span>
                    <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                      ev.category === 'History' ? 'bg-purple-950/50 text-purple-400 border border-purple-500/20' : 'bg-orange-950/50 text-orange-400 border border-orange-500/20'
                    }`}>
                      {ev.category}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-zinc-100 group-hover:text-indigo-400 leading-tight">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Right Column: Pro Revision Board Study card */}
      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {selectedEvent ? (
            <motion.div
              key={selectedEvent.id}
              className="glass-panel-heavy border-2 border-purple-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              {/* Background accent glow */}
              <div className="absolute -right-12 -top-12 w-28 h-28 bg-purple-500/10 rounded-full filter blur-2xl" />

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Award size={14} className="text-yellow-400" /> High-Yield Revision
                  </span>
                  <span className="text-xl font-black text-white font-mono">{selectedEvent.year} A.D.</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white tracking-tight border-b border-white/10 pb-2.5">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {selectedEvent.description}
                  </p>
                </div>

                {/* Key study points representation (Board Syllabus aligned) */}
                <div className="space-y-3 bg-[#0A0B14]/60 p-4 rounded-xl border border-white/5">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                    <BookOpen size={12} className="text-purple-400" /> Syllabus Highlights
                  </h4>
                  <ul className="space-y-2.5 text-[11px] text-zinc-400 font-medium pl-1">
                    <li className="flex items-start gap-1.5">
                      <Star size={10} className="text-yellow-400 shrink-0 mt-1" />
                      <span><strong>Board Weightage:</strong> Highly recurring in Class 10/12 Long Answers (5 Marks).</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Star size={10} className="text-yellow-400 shrink-0 mt-1" />
                      <span><strong>Key Figures:</strong> Mahatma Gandhi, JL Nehru, Sardar Patel (Civics focus).</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Star size={10} className="text-yellow-400 shrink-0 mt-1" />
                      <span><strong>Core Cause:</strong> British imperial oppression, salt tax monopoly, and civil liberty curbs.</span>
                    </li>
                  </ul>
                </div>

                {/* Flash Revision Tip */}
                <div className="p-3.5 rounded-xl bg-orange-950/20 border border-orange-500/25 flex items-start gap-2.5">
                  <AlertCircle size={16} className="text-orange-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <h5 className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">Exam Trap Alert</h5>
                    <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">
                      Do not confuse the Rowlatt Satyagraha (1919) with the larger Non-Cooperation Movement (1921). Both had different triggers!
                    </p>
                  </div>
                </div>

                {/* Animated revision checklist */}
                <div className="text-center pt-2">
                  <span className="text-[10px] font-mono text-zinc-500 flex items-center justify-center gap-1 uppercase">
                    <Sparkles size={12} className="text-purple-400 animate-spin" style={{ animationDuration: '4s' }} /> Click timeline node to revise another year
                  </span>
                </div>
              </div>

            </motion.div>
          ) : (
            <div className="glass-panel rounded-2xl p-6 border border-white/5 text-center flex flex-col items-center justify-center h-full min-h-64 text-zinc-500">
              <Calendar size={32} className="text-zinc-600 mb-2" />
              <p className="text-xs">Click any timeline milestone to launch deep-dive revision checklist.</p>
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
