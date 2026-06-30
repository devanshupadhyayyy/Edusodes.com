import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Pin, Layers, HelpCircle, Compass, Star, Sparkles, Search } from 'lucide-react';
import { mapPins } from '../data';
import { MapPin } from '../types';

export default function InteractiveMap() {
  const [selectedPin, setSelectedPin] = useState<MapPin | null>(mapPins[0] || null);
  const [mapType, setMapType] = useState<'mineral' | 'soil'>('mineral');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter map pins based on location name (state or description) or mineral type (resourceType)
  const filteredPins = useMemo(() => {
    if (!searchQuery.trim()) return mapPins;
    const query = searchQuery.toLowerCase();
    return mapPins.filter((pin) => {
      return (
        pin.state.toLowerCase().includes(query) ||
        pin.resourceType.toLowerCase().includes(query) ||
        pin.description.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  return (
    <div id="map-section" className="w-full max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT 7 COLUMNS: Geometric glowing India vector map with plotted pins */}
      <div className="lg:col-span-7 glass-panel rounded-2xl p-6 flex flex-col justify-between min-h-[500px]">
        
        {/* Map Header Controls */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
          <div className="flex items-center space-x-2.5">
            <Compass className="w-5 h-5 text-purple-400 animate-spin" style={{ animationDuration: '8s' }} />
            <div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Geography Syllabus</span>
              <h3 className="text-base font-black text-white uppercase tracking-tight">Geographic Map Work</h3>
            </div>
          </div>

          {/* Toggle Layer pills */}
          <div className="flex items-center space-x-1.5 glass-panel-heavy border border-white/10 p-1 rounded-lg">
            <button
              onClick={() => setMapType('mineral')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                mapType === 'mineral'
                  ? 'bg-purple-600 text-white shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              Mineral Hubs
            </button>
            <button
              onClick={() => setMapType('soil')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                mapType === 'soil'
                  ? 'bg-purple-600 text-white shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              Soils & Forest
            </button>
          </div>
        </div>

        {/* Search Input Field */}
        <div className="relative mb-4 flex flex-col gap-2.5">
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQuery(val);
                
                // If a query is entered and the current selected pin is NOT matching the search,
                // auto-select the first matching pin to make the transition natural and immediate!
                const valLower = val.toLowerCase();
                if (val.trim()) {
                  const isCurrentMatch = selectedPin && (
                    selectedPin.state.toLowerCase().includes(valLower) ||
                    selectedPin.resourceType.toLowerCase().includes(valLower) ||
                    selectedPin.description.toLowerCase().includes(valLower)
                  );
                  if (!isCurrentMatch) {
                    const firstMatch = mapPins.find(pin => 
                      pin.state.toLowerCase().includes(valLower) ||
                      pin.resourceType.toLowerCase().includes(valLower) ||
                      pin.description.toLowerCase().includes(valLower)
                    );
                    if (firstMatch) {
                      setSelectedPin(firstMatch);
                    }
                  }
                }
              }}
              placeholder="Search mineral pins by location name (e.g. Odisha) or mineral type (e.g. Bauxite)..."
              className="w-full bg-neutral-900/60 border border-white/10 hover:border-purple-500/30 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl py-2 pl-10 pr-12 text-xs text-white placeholder-zinc-500 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-zinc-400 hover:text-white text-[10px] font-black uppercase tracking-wider cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick matching pill chips under search */}
          {searchQuery.trim() && (
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-900/20 rounded-lg border border-white/5 max-h-20 overflow-y-auto">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest px-1.5">Matches:</span>
              {filteredPins.map((pin) => {
                const isSelected = selectedPin?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    onClick={() => setSelectedPin(pin)}
                    className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-purple-600/20 text-purple-400 border-purple-500/35 shadow-[0_0_8px_rgba(168,85,247,0.15)]'
                        : 'bg-neutral-900/40 text-zinc-400 border-white/5 hover:text-white hover:border-white/10'
                    }`}
                  >
                    {pin.state} ({pin.resourceType.split(' ')[0]})
                  </button>
                );
              })}
              {filteredPins.length === 0 && (
                <span className="text-[9px] font-bold text-red-400/80 uppercase tracking-wider px-1">No matching mineral hubs found.</span>
              )}
            </div>
          )}
        </div>

        {/* Map Stage Container */}
        <div className="relative w-full flex-1 flex items-center justify-center min-h-[380px] p-2 bg-neutral-950/20 rounded-xl border border-white/5 overflow-hidden">
          
          {/* Legend indicator */}
          <div className="absolute bottom-3 left-3 glass-panel-heavy p-2.5 rounded-lg border border-white/10 text-[9px] font-mono tracking-wider space-y-1 z-10">
            <div className="font-bold text-zinc-400 border-b border-white/5 pb-1 mb-1 text-[10px]">LEGEND</div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-zinc-300">Ferrous Ore deposits</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded bg-amber-400" />
              <span className="text-zinc-300">Non-Ferrous Mines</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 transform rotate-45 bg-blue-400" />
              <span className="text-zinc-300">Petroleum reserves</span>
            </div>
          </div>

          {/* Compass Rose icon decoration (Classroom theme) */}
          <div className="absolute top-4 right-4 text-zinc-600 flex flex-col items-center select-none font-mono text-[9px] font-bold opacity-30">
            <span>N</span>
            <div className="w-[1px] h-6 bg-zinc-600 my-0.5 relative">
              <div className="absolute top-1 -left-1 w-2.5 h-2.5 border-t border-r border-zinc-600 transform rotate-45" />
            </div>
            <span>S</span>
          </div>

          {/* Interactive Map Canvas Wrapper that supports dynamic centering & camera zoom */}
          <motion.div 
            className="relative w-[340px] h-[340px] flex items-center justify-center transition-all duration-500 ease-out"
            style={{ 
              transform: selectedPin 
                ? `translate(${50 - selectedPin.x}%, ${50 - selectedPin.y}%) scale(1.35)` 
                : 'translate(0%, 0%) scale(1)',
              transformOrigin: 'center center',
              transition: 'transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          >
            {/* Glowing Outline of India (SVG Vector representation) */}
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full text-zinc-800 drop-shadow-[0_0_15px_rgba(168,85,247,0.05)] transition-all duration-500"
              style={{ filter: mapType === 'soil' ? 'hue-rotate(60deg) saturate(1.2)' : 'none' }}
            >
              {/* Outline path representing India Map borders geometrically */}
              <path
                d="M 33 12 L 35 7 L 38 10 L 42 12 L 44 14 L 46 16 L 47 11 L 49 14 L 54 13 L 52 19 L 55 21 L 52 24 L 54 28 L 57 28 L 58 26 L 63 29 L 68 29 L 72 26 L 74 30 L 78 30 L 81 28 L 86 31 L 91 30 L 92 34 L 88 35 L 88 38 L 85 41 L 88 43 L 86 46 L 81 44 L 80 41 L 76 41 L 76 38 L 73 38 L 71 42 L 71 45 L 68 45 L 67 49 L 71 52 L 67 56 L 69 61 L 65 64 L 62 61 L 60 63 L 56 68 L 54 74 L 52 82 L 50 88 L 52 93 L 50 95 L 48 93 L 47 88 L 47 80 L 45 74 L 44 70 L 41 68 L 38 66 L 39 63 L 36 61 L 34 56 L 36 52 L 34 49 L 29 49 L 25 45 L 26 41 L 21 41 L 18 39 L 21 34 L 27 34 L 28 30 L 25 28 L 29 25 L 34 23 L 33 19 Z"
                fill="none"
                stroke="#a855f7"
                strokeWidth="1"
                strokeOpacity="0.4"
                className="animate-[pulse_4s_infinite]"
                strokeDasharray="200"
                style={{
                  strokeDashoffset: 0,
                  fill: 'rgba(168, 85, 247, 0.03)'
                }}
              />

              {/* Minor decorative interior state nodes */}
              <path d="M 34 23 L 39 30 L 36 34 M 52 24 L 48 28 L 44 28 M 52 38 L 48 45 L 41 45 M 54 52 L 48 60 L 41 62" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" fill="none" />
            </svg>

            {/* PLOTTED GEOGRAPHY MAP PINS OVERLAY */}
            {filteredPins.map((pin) => {
              const isSelected = selectedPin?.id === pin.id;
              return (
                <button
                  key={pin.id}
                  id={`map-pin-${pin.id}`}
                  onClick={() => setSelectedPin(pin)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all duration-300"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  {/* Multiple layering Ring wave pulses for dynamic high-end effects */}
                  <span className={`absolute -inset-2.5 rounded-full border transition-all duration-300 ${
                    isSelected 
                      ? 'border-purple-400 animate-ping opacity-70 scale-110' 
                      : 'border-zinc-500/25 group-hover:border-purple-400/60 group-hover:animate-pulse group-hover:scale-120'
                  }`} />
                  
                  <span className={`absolute -inset-1 rounded-full border transition-all duration-300 ${
                    isSelected 
                      ? 'border-purple-400/40 animate-pulse opacity-50 scale-105' 
                      : 'border-transparent group-hover:border-purple-500/30 group-hover:animate-ping'
                  }`} />

                  {/* Main pin circular point with interactive hover reactions */}
                  <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isSelected
                      ? 'bg-purple-400 border-neutral-950 text-neutral-950 scale-125 shadow-[0_0_15px_rgba(168,85,247,0.8)]'
                      : 'bg-zinc-900 border-zinc-600 text-zinc-300 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:scale-115 group-hover:shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  }`}>
                    <Pin size={10} className={isSelected ? 'animate-bounce' : ''} />
                  </div>

                  {/* Mini Hover Tooltip showing state name */}
                  <div className="absolute top-7 left-1/2 transform -translate-x-1/2 bg-neutral-950 border border-white/10 px-2 py-0.5 rounded text-[8px] font-bold text-white tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20 shadow-xl">
                    {pin.state}
                  </div>
                </button>
              );
            })}
          </motion.div>

        </div>

        <span className="text-[10px] font-mono text-zinc-500 tracking-wider text-center mt-3 block">
          🎯 Click any glowing map node to examine resources details and revision guides
        </span>
      </div>

      {/* RIGHT 5 COLUMNS: Geographic Deep-Dive Slide-Out panel */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {selectedPin ? (
            <motion.div
              key={selectedPin.id}
              className="glass-panel-heavy border-2 border-purple-500/50 rounded-2xl p-6 shadow-2xl space-y-6 relative overflow-hidden h-full flex flex-col justify-between"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Top ambient green blur glow */}
              <div className="absolute -left-12 -bottom-12 w-28 h-28 bg-purple-500/10 rounded-full filter blur-2xl pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest">SST Geography Belt</span>
                    <h4 className="text-xl font-black text-white leading-tight">{selectedPin.state} Hub</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-purple-950/40 text-purple-400 border border-purple-500/20 text-[10px] font-bold uppercase tracking-wider">
                    {selectedPin.resourceType.split(' ')[0]}
                  </span>
                </div>

                {/* Primary Resource highlights */}
                <div className="bg-[#0A0B14]/60 p-4 rounded-xl border border-white/5 space-y-1">
                  <span className="text-[9px] font-black tracking-wider uppercase text-zinc-500">Resource Category</span>
                  <p className="text-sm font-bold text-purple-400 font-sans leading-none">{selectedPin.resourceType}</p>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-normal">{selectedPin.description}</p>
                </div>

                {/* Detailed geographic explanation */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-black tracking-wider uppercase text-zinc-500 flex items-center gap-1">
                    <Layers size={11} className="text-purple-400" /> CBSE Syllabus Pointers
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {selectedPin.details}
                  </p>
                </div>

                {/* Micro Syllabus Map Work Question ( CBSE Class 10 Specific ) */}
                <div className="bg-purple-950/20 border border-purple-500/25 rounded-xl p-4 space-y-2">
                  <h5 className="text-[10px] font-black text-purple-400 uppercase tracking-wider flex items-center gap-1">
                    <HelpCircle size={12} className="text-yellow-400" /> CBSE Map Exam Question
                  </h5>
                  <p className="text-[11px] text-zinc-400 font-medium italic leading-relaxed">
                    "On the given political outline map of India, locate and label the {selectedPin.description.split(' (')[0].split(', ')[0] || selectedPin.state} mines."
                  </p>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-purple-400">
                    <Star size={10} className="text-yellow-400 shrink-0" />
                    <span>Board Tip: Marking yields 1 direct mark. Check Kudremukh slurry export route!</span>
                  </div>
                </div>
              </div>

              {/* Guide completion mark indicator */}
              <div className="pt-4 border-t border-white/5 text-center flex items-center justify-center gap-1.5 text-[10px] text-zinc-500 uppercase font-mono">
                <Sparkles size={12} className="text-yellow-400 animate-bounce" /> Reviewed State minerals
              </div>

            </motion.div>
          ) : (
            <div className="glass-panel rounded-2xl p-8 border border-white/5 text-center flex flex-col items-center justify-center h-full min-h-64 text-zinc-500">
              <Map size={32} className="text-zinc-600 mb-2 animate-bounce" />
              <p className="text-xs">Click any glowing state pin on the India map layout to reveal geographic minerals, soils, and board syllabus cheat-sheets.</p>
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
