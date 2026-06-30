import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Sparkles, RotateCw, Check, AlertCircle, 
  HelpCircle, ChevronLeft, ChevronRight, Shuffle, Star, GraduationCap
} from 'lucide-react';

interface Flashcard {
  id: string;
  term: string;
  definition: string;
  subject: 'History' | 'Geography' | 'Civics' | 'Economics';
  classLevel: '10' | '11' | '12';
  exampleOrFact?: string;
}

const initialFlashcards: Flashcard[] = [
  // History Class 10
  {
    id: 'fc1',
    term: 'Satyagraha',
    definition: "Mahatma Gandhi's philosophy of non-violent resistance, emphasizing the moral force of truth (Ahimsa) to appeal to the oppressor's conscience.",
    subject: 'History',
    classLevel: '10',
    exampleOrFact: 'First successfully tested in South Africa, then launched in Champaran (1917) and Kheda.'
  },
  {
    id: 'fc2',
    term: 'Rowlatt Act (1919)',
    definition: 'An oppressive British law passed in 1919 that authorized the government to detain political activists for up to two years without trial.',
    subject: 'History',
    classLevel: '10',
    exampleOrFact: 'Led to widespread nationwide protests, culminating in the tragic Jallianwala Bagh massacre.'
  },
  {
    id: 'fc3',
    term: 'Plebiscite',
    definition: 'A direct vote by which all the people of a region are asked to accept or reject a political proposal, such as sovereignty changes.',
    subject: 'History',
    classLevel: '10',
    exampleOrFact: 'Extensively used in 19th-century Europe to determine statehood and regional integration.'
  },
  // Geography Class 10
  {
    id: 'fc4',
    term: 'Agenda 21',
    definition: 'A comprehensive, non-binding action plan of the United Nations signed at the 1992 Earth Summit (Rio de Janeiro) to combat environmental damage, poverty, and disease.',
    subject: 'Geography',
    classLevel: '10',
    exampleOrFact: 'The core objective is that every local government should draw its own local Agenda 21.'
  },
  {
    id: 'fc5',
    term: 'Magnetite vs Hematite',
    definition: 'Magnetite is the finest iron ore with up to 70% iron and excellent magnetic qualities. Hematite has 50-60% iron content but is mined in larger industrial quantities.',
    subject: 'Geography',
    classLevel: '10',
    exampleOrFact: 'Major iron ore deposits in India are concentrated along the Odisha-Jharkhand and Bellary belts.'
  },
  // Civics Class 10
  {
    id: 'fc6',
    term: 'Community Government',
    definition: 'A power-sharing arrangement in Belgium where representatives are elected by people belonging to one language group (Dutch, French, or German), regardless of where they live.',
    subject: 'Civics',
    classLevel: '10',
    exampleOrFact: 'This government has exclusive powers regarding cultural, educational, and linguistic issues.'
  },
  // History Class 11
  {
    id: 'fc7',
    term: 'Cuneiform',
    definition: 'One of the earliest systems of writing, invented by the Sumerians in ancient Mesopotamia, characterized by wedge-shaped marks on clay tablets.',
    subject: 'History',
    classLevel: '11',
    exampleOrFact: 'The epic of Gilgamesh was originally recorded in cuneiform script around 2100 BCE.'
  },
  // History Class 12
  {
    id: 'fc8',
    term: 'Epigraphy',
    definition: 'The scholarly study and analysis of ancient inscriptions engraved on stone, metal, pottery, or wooden tablets.',
    subject: 'History',
    classLevel: '12',
    exampleOrFact: 'Deciphering the Brahmi script by James Prinsep in 1837 unlocked Emperor Ashoka’s imperial edicts.'
  },
  // Geography Class 12
  {
    id: 'fc9',
    term: 'Humid Geography / Environmental Determinism',
    definition: 'A philosophical approach stating that the physical environment, particularly climate and geography, directly controls and shapes human history, culture, and societal development.',
    subject: 'Geography',
    classLevel: '12',
    exampleOrFact: 'Later challenged by "Possibilism," which highlights human agency in adapting and transforming nature.'
  },
  // Economics
  {
    id: 'fc10',
    term: 'Liberalisation',
    definition: 'The strategic removal of state-imposed barriers, tariffs, quotas, or license restrictions on trade and industrial activity by the government.',
    subject: 'Economics',
    classLevel: '10',
    exampleOrFact: 'India adopted landmark liberalisation policies in 1991, integrating its economy with global markets.'
  }
];

export default function FlashcardRevision() {
  const [cards, setCards] = useState<Flashcard[]>(initialFlashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<'All' | 'History' | 'Geography' | 'Civics' | 'Economics'>('All');
  const [selectedClass, setSelectedClass] = useState<'All' | '10' | '11' | '12'>('All');
  
  // Track study stats
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [reviewLaterIds, setReviewLaterIds] = useState<Set<string>>(new Set());

  // Filtered list of cards
  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      const subjectMatch = selectedSubject === 'All' || card.subject === selectedSubject;
      const classMatch = selectedClass === 'All' || card.classLevel === selectedClass;
      return subjectMatch && classMatch;
    });
  }, [cards, selectedSubject, selectedClass]);

  // Adjust index if out of bounds of current filtered list
  const activeIndex = currentIndex >= filteredCards.length ? 0 : currentIndex;
  const currentCard = filteredCards[activeIndex];

  const handleNext = () => {
    setIsFlipped(false);
    // Add small timeout to allow flip-back animation before changing content if possible
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      setCards(shuffled);
      setCurrentIndex(0);
    }, 150);
  };

  const toggleMastered = (id: string) => {
    setMasteredIds(prev => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
        // Remove from review later if marking as mastered
        setReviewLaterIds(rPrev => {
          const rUpdated = new Set(rPrev);
          rUpdated.delete(id);
          return rUpdated;
        });
      }
      return updated;
    });
  };

  const toggleReviewLater = (id: string) => {
    setReviewLaterIds(prev => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
        // Remove from mastered if marking as review later
        setMasteredIds(mPrev => {
          const mUpdated = new Set(mPrev);
          mUpdated.delete(id);
          return mUpdated;
        });
      }
      return updated;
    });
  };

  const masteredCount = useMemo(() => {
    return cards.filter(c => masteredIds.has(c.id)).length;
  }, [cards, masteredIds]);

  const reviewLaterCount = useMemo(() => {
    return cards.filter(c => reviewLaterIds.has(c.id)).length;
  }, [cards, reviewLaterIds]);

  const progressPercent = Math.round((masteredCount / cards.length) * 100);

  return (
    <div id="flashcard-revision-section" className="w-full max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
            <GraduationCap size={15} /> Active Active Study Mode
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight mt-1 uppercase">
            SST Flashcard Revision Hub
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Tap cards to flip. Test your knowledge on key terminologies, historical events, and geographic concepts.
          </p>
        </div>

        {/* Mini stats cards */}
        <div className="flex items-center gap-3">
          <div className="glass-panel px-4 py-2 rounded-xl text-center flex flex-col items-center justify-center min-w-[90px]">
            <span className="text-xs font-black text-emerald-400">{masteredCount}/{cards.length}</span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Mastered</span>
          </div>
          <div className="glass-panel px-4 py-2 rounded-xl text-center flex flex-col items-center justify-center min-w-[90px]">
            <span className="text-xs font-black text-orange-400">{reviewLaterCount}</span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Review</span>
          </div>
          <div className="glass-panel px-4 py-2 rounded-xl text-center flex flex-col items-center justify-center min-w-[90px]">
            <span className="text-xs font-black text-purple-400">{progressPercent}%</span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Progress</span>
          </div>
        </div>
      </div>

      {/* Filter and Shuffle bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-3.5 rounded-2xl border border-white/5">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Subject Filter */}
          <div className="flex items-center space-x-1 glass-panel-heavy p-1 rounded-xl border border-white/5 text-[11px]">
            {(['All', 'History', 'Geography', 'Civics', 'Economics'] as const).map(subj => (
              <button
                key={subj}
                onClick={() => { setSelectedSubject(subj); setCurrentIndex(0); }}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-purple-600 text-white shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          {/* Class Filter */}
          <div className="flex items-center space-x-1 glass-panel-heavy p-1 rounded-xl border border-white/5 text-[11px]">
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest px-1.5 font-bold">Class:</span>
            {(['All', '10', '11', '12'] as const).map(cls => (
              <button
                key={cls}
                onClick={() => { setSelectedClass(cls); setCurrentIndex(0); }}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedClass === cls
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cls === 'All' ? 'All' : `${cls}`}
              </button>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <button
          onClick={handleShuffle}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-zinc-300 hover:text-white transition-all text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          title="Shuffle cards"
        >
          <Shuffle size={14} className="text-purple-400 animate-spin-slow" />
          <span>Shuffle Pile</span>
        </button>
      </div>

      {/* Main Flashcard Display Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-center">
        
        {/* Left spacing/decor */}
        <div className="hidden lg:col-span-2 lg:flex flex-col items-center justify-center gap-6 text-center">
          <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <BookOpen size={20} />
          </div>
          <div className="h-24 w-0.5 bg-gradient-to-b from-purple-500/20 to-transparent" />
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold font-mono">
            Focus Mode
          </p>
        </div>

        {/* Center Flashcard Board */}
        <div className="lg:col-span-8 flex flex-col items-center space-y-6">
          {filteredCards.length > 0 && currentCard ? (
            <div className="w-full max-w-md">
              
              {/* Card Container with 3D perspective */}
              <div 
                className="perspective-1000 w-full h-[320px] cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div 
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  
                  {/* FRONT FACE */}
                  <div className="absolute inset-0 w-full h-full backface-hidden glass-panel rounded-3xl p-8 flex flex-col justify-between border-2 border-purple-500/15 relative overflow-hidden bg-gradient-to-br from-neutral-900/90 to-neutral-950/95 shadow-2xl">
                    {/* Background seal effect */}
                    <div className="absolute right-[-10px] top-[-10px] opacity-10 select-none pointer-events-none">
                      <GraduationCap size={160} className="text-purple-400" />
                    </div>

                    {/* Badge and info */}
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-2.5 py-1 rounded-md text-[9px] font-black tracking-widest uppercase bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        {currentCard.subject}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 font-bold">
                        Class {currentCard.classLevel} • Card {activeIndex + 1}/{filteredCards.length}
                      </span>
                    </div>

                    {/* Question / Term */}
                    <div className="text-center my-auto px-4 relative z-10">
                      <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug drop-shadow-md">
                        {currentCard.term}
                      </h3>
                      <div className="flex items-center justify-center gap-1.5 text-zinc-500 hover:text-purple-400 text-[10px] font-bold tracking-widest uppercase mt-4 transition-colors">
                        <RotateCw size={11} className="animate-pulse" />
                        <span>Tap to Reveal Definition</span>
                      </div>
                    </div>

                    {/* Footer instructions */}
                    <div className="flex items-center justify-between text-[10px] text-zinc-500 font-medium relative z-10">
                      <span className="flex items-center gap-1">
                        <Star size={11} className={masteredIds.has(currentCard.id) ? "text-amber-400 fill-amber-400" : ""} />
                        {masteredIds.has(currentCard.id) ? 'Mastered' : 'Unlearnt'}
                      </span>
                      <span className="text-[9px] font-mono">EDUSODES CHRONO</span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 glass-panel rounded-3xl p-8 flex flex-col justify-between border-2 border-emerald-500/25 relative overflow-hidden bg-gradient-to-br from-neutral-900/95 to-neutral-950/95 shadow-2xl">
                    
                    {/* Background watermark */}
                    <div className="absolute left-[-20px] bottom-[-20px] opacity-5 select-none pointer-events-none">
                      <BookOpen size={200} className="text-emerald-400" />
                    </div>

                    {/* Badge and state header */}
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-2.5 py-1 rounded-md text-[9px] font-black tracking-widest uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        DEFINITION
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 font-bold flex items-center gap-1">
                        <Check size={12} className="text-emerald-400" /> Active study
                      </span>
                    </div>

                    {/* Explanation / Definition content */}
                    <div className="my-auto space-y-4 px-2 relative z-10">
                      <p className="text-sm md:text-base text-zinc-200 font-medium leading-relaxed text-center">
                        {currentCard.definition}
                      </p>
                      
                      {currentCard.exampleOrFact && (
                        <div className="p-3 rounded-xl bg-white/2 border border-white/5 text-[11px] text-zinc-400 font-medium leading-relaxed italic">
                          <strong className="text-emerald-400 uppercase font-mono tracking-wider text-[9px] block mb-0.5">High-Yield Fact:</strong>
                          {currentCard.exampleOrFact}
                        </div>
                      )}
                    </div>

                    {/* Flip back instruction */}
                    <div className="flex items-center justify-center gap-1 text-zinc-500 hover:text-emerald-400 text-[9px] font-bold tracking-widest uppercase relative z-10">
                      <RotateCw size={11} />
                      <span>Tap to Flip Back</span>
                    </div>

                  </div>

                </div>
              </div>

              {/* Status tagging controls under card */}
              <div className="flex items-center gap-3 mt-5 w-full">
                <button
                  onClick={() => toggleReviewLater(currentCard.id)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    reviewLaterIds.has(currentCard.id)
                      ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                      : 'bg-white/2 border-white/5 hover:bg-orange-500/5 hover:border-orange-500/15 text-zinc-400 hover:text-orange-400'
                  }`}
                >
                  <AlertCircle size={14} />
                  <span>{reviewLaterIds.has(currentCard.id) ? 'Review Later Flagged' : 'Needs Practice'}</span>
                </button>

                <button
                  onClick={() => toggleMastered(currentCard.id)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    masteredIds.has(currentCard.id)
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]'
                      : 'bg-white/2 border-white/5 hover:bg-emerald-500/5 hover:border-emerald-500/15 text-zinc-400 hover:text-emerald-400'
                  }`}
                >
                  <Check size={14} />
                  <span>{masteredIds.has(currentCard.id) ? 'Mastered!' : 'Mark as Mastered'}</span>
                </button>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between mt-6 px-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Previous card"
                >
                  <ChevronLeft size={18} />
                </button>

                <span className="text-xs font-mono font-bold text-zinc-500">
                  {activeIndex + 1} of {filteredCards.length}
                </span>

                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Next card"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

            </div>
          ) : (
            <div className="text-center py-16 px-6 glass-panel rounded-3xl border border-white/5 max-w-md w-full">
              <HelpCircle size={40} className="text-zinc-500 mx-auto mb-4" />
              <h4 className="text-lg font-black text-white uppercase tracking-wider">No cards match filters</h4>
              <p className="text-xs text-zinc-500 mt-2">
                Try selecting a different Subject or Class level to resume your revision session.
              </p>
              <button
                onClick={() => { setSelectedSubject('All'); setSelectedClass('All'); }}
                className="mt-6 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer"
              >
                Reset Study Filters
              </button>
            </div>
          )}
        </div>

        {/* Right spacing/decor */}
        <div className="hidden lg:col-span-2 lg:flex flex-col items-center justify-center gap-6 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Sparkles size={20} />
          </div>
          <div className="h-24 w-0.5 bg-gradient-to-b from-emerald-500/20 to-transparent" />
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold font-mono">
            Interactive
          </p>
        </div>

      </div>

      {/* High-yield Study Tips */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden bg-gradient-to-r from-purple-950/15 to-emerald-950/15">
        <h4 className="text-sm font-black text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <GraduationCap size={16} className="text-purple-400" />
          <span>Active Active Recall study advice</span>
        </h4>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Flashcards work best when utilizing **Active Recall** and **Spaced Repetition**. Before flipping the card, try to formulate the exact answer aloud or sketch key terms on scratch paper. Tag cards you struggle with as <span className="text-orange-400 font-bold">Needs Practice</span> to review them more frequently during daytime study sessions.
        </p>
      </div>

    </div>
  );
}
