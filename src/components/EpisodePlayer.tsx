import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Play, Lock, FileText, Send, HelpCircle, Trophy, 
  Timer, RotateCcw, CheckCircle, UploadCloud, Search, 
  ZoomIn, ZoomOut, Highlighter, Download, Eye, ExternalLink 
} from 'lucide-react';
import { Episode, Season, QuizQuestion, LeaderboardUser } from '../types';
import { practiceQuizzes, defaultQuestions, mockLeaderboard } from '../data';

interface EpisodePlayerProps {
  seasons: Season[];
  onUnlockPremium: () => void;
}

export default function EpisodePlayer({ seasons, onUnlockPremium }: EpisodePlayerProps) {
  // Curriculum tracking
  const [activeSeasonIndex, setActiveSeasonIndex] = useState(0);
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState(0);

  const activeSeason = seasons[activeSeasonIndex] || seasons[0];
  const activeEpisode = activeSeason?.episodes[activeEpisodeIndex] || activeSeason?.episodes[0];

  // Active Tab
  const [activeTab, setActiveTab] = useState<'notes' | 'assignment' | 'quiz'>('notes');

  // Notes PDF viewer states
  const [zoomLevel, setZoomLevel] = useState(100);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightMode, setHighlightMode] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Assignment states
  const [assignmentText, setAssignmentText] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);

  // Quiz Arena States
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>(mockLeaderboard);

  // Ref for timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load quiz questions based on active episode
  useEffect(() => {
    const questions = practiceQuizzes[activeEpisode?.id] || defaultQuestions;
    setQuizQuestions(questions);
    resetQuizState();
  }, [activeEpisode]);

  // Quiz Timer implementation
  useEffect(() => {
    if (quizStarted && !quizCompleted && !answerRevealed) {
      setTimerSeconds(30);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            // Time out!
            setAnswerRevealed(true);
            setSelectedAnswer(-1); // indicating missed
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizStarted, currentQuestionIndex, answerRevealed, quizCompleted]);

  const resetQuizState = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizCompleted(false);
    setScore(0);
    setTimerSeconds(30);
    setAnswerRevealed(false);
    setQuizStarted(false);
  };

  const startQuiz = () => {
    resetQuizState();
    setQuizStarted(true);
  };

  const handleSelectAnswer = (optionIdx: number) => {
    if (answerRevealed) return;
    setSelectedAnswer(optionIdx);
    setAnswerRevealed(true);
    if (timerRef.current) clearInterval(timerRef.current);

    const currentQ = quizQuestions[currentQuestionIndex];
    if (optionIdx === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setAnswerRevealed(false);
      setTimerSeconds(30);
    } else {
      setQuizCompleted(true);
      
      // Celebrate quiz completion with a spectacular multi-burst confetti effect!
      confetti({
        particleCount: 150,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#10b981', '#f97316', '#3b82f6', '#eab308']
      });
      
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.8 },
          colors: ['#a855f7', '#10b981', '#f97316', '#3b82f6', '#eab308']
        });
      }, 250);

      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.8 },
          colors: ['#a855f7', '#10b981', '#f97316', '#3b82f6', '#eab308']
        });
      }, 500);

      // Update leaderboard dynamically with user score
      const finalScorePoints = score * 100;
      const userExists = leaderboard.some(u => u.name === 'You (Edusoder)');
      if (!userExists && finalScorePoints > 0) {
        const updated = [
          ...leaderboard,
          { rank: 6, name: 'You (Edusoder)', score: finalScorePoints, badge: 'Active Cadet' }
        ].sort((a, b) => b.score - a.score);
        // Re-assign ranks
        const ranked = updated.map((u, idx) => ({ ...u, rank: idx + 1 }));
        setLeaderboard(ranked);
      }
    }
  };

  // Drag and Drop simulated upload
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
    }
  };

  const triggerFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.jpg,.png';
    input.onchange = (e: any) => {
      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        setUploadedFile({
          name: file.name,
          size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
        });
      }
    };
    input.click();
  };

  const submitAssignment = () => {
    if (!assignmentText && !uploadedFile) return;
    setAssignmentSubmitted(true);
  };

  // Helper to change active episode safely
  const handleEpisodeClick = (seasonIdx: number, epIdx: number, isFree: boolean) => {
    if (!isFree) {
      onUnlockPremium();
      return;
    }
    setActiveSeasonIndex(seasonIdx);
    setActiveEpisodeIndex(epIdx);
    setAssignmentSubmitted(false);
    setAssignmentText('');
    setUploadedFile(null);
  };

  return (
    <section id="lms-section" className="w-full max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT & CENTER: Cinematic Video Player and Interactive Tabs */}
      <div className="lg:col-span-2 flex flex-col space-y-6">
        
        {/* Cinematic Video Player Bezel */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 shadow-2xl group">
          {activeEpisode ? (
            <iframe
              id="cinematic-iframe"
              src={`${activeEpisode.videoUrl}?autoplay=0&rel=0&modestbranding=1`}
              title={activeEpisode.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-zinc-500">
              <Play className="w-16 h-16 text-purple-500/55 animate-pulse mb-3" />
              <span>No episode selected</span>
            </div>
          )}
          
          {/* Bezel Overlay Info (Cinema Feel) */}
          <div className="absolute top-4 left-4 pointer-events-none bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center space-x-2 text-xs text-purple-400 font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
            <span>SEASON {activeSeasonIndex + 1} • EPISODE {activeEpisode?.episodeNumber}</span>
          </div>
        </div>

        {/* Title and Subject Tags */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">{activeSeason?.subject} Section</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-1">
              {activeEpisode?.title}
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-bold">
              {activeEpisode?.duration} Length
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
              Auto-saved
            </span>
          </div>
        </div>

        {/* LMS Sub-Tabs Switcher */}
        <div className="flex items-center border-b border-white/10 space-x-2">
          <button
            id="tab-notes"
            onClick={() => setActiveTab('notes')}
            className={`px-5 py-3 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'notes'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <FileText size={16} />
            Notes (PDF)
          </button>
          <button
            id="tab-assignment"
            onClick={() => setActiveTab('assignment')}
            className={`px-5 py-3 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'assignment'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <Send size={16} />
            Assignment
          </button>
          <button
            id="tab-quiz"
            onClick={() => setActiveTab('quiz')}
            className={`px-5 py-3 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'quiz'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <HelpCircle size={16} />
            Take Quiz
          </button>
        </div>

        {/* TAB CORE CONTENT CONTAINER (Frosted Glassmorphic layout) */}
        <div className="glass-panel rounded-2xl p-6 min-h-[350px]">
          <AnimatePresence mode="wait">
            
            {/* 1. NOTES (PDF) COMPONENT */}
            {activeTab === 'notes' && (
              <motion.div
                key="notes-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* Simulated PDF Toolbar */}
                <div className="glass-panel-heavy p-3 rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-3 text-zinc-300">
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => setZoomLevel(prev => Math.max(75, prev - 25))}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
                      title="Zoom Out"
                    >
                      <ZoomOut size={16} />
                    </button>
                    <span className="text-xs font-bold font-mono min-w-12 text-center">{zoomLevel}%</span>
                    <button 
                      onClick={() => setZoomLevel(prev => Math.min(200, prev + 25))}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
                      title="Zoom In"
                    >
                      <ZoomIn size={16} />
                    </button>
                  </div>

                  {/* Highlighter and Search Controls */}
                  <div className="flex items-center space-x-4 flex-1 max-w-xs px-2">
                    <div className="relative w-full">
                      <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="Search key terms..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-neutral-900/90 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50"
                      />
                    </div>
                    <button
                      onClick={() => setHighlightMode(!highlightMode)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${highlightMode ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'hover:bg-white/10 text-zinc-400'}`}
                      title="Toggle Highlight Mode"
                    >
                      <Highlighter size={16} />
                    </button>
                  </div>

                  {/* Download PDF button */}
                  <button
                    onClick={() => {
                      setDownloaded(true);
                      setTimeout(() => setDownloaded(false), 3000);
                    }}
                    className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download size={14} />
                    <span>{downloaded ? 'Downloaded!' : 'Get PDF'}</span>
                  </button>
                </div>

                {/* Simulated PDF Board Container */}
                <div className="bg-white/95 backdrop-blur-md rounded-xl p-8 border border-white/20 text-neutral-800 max-h-[500px] overflow-y-auto shadow-2xl leading-relaxed select-text" style={{ fontSize: `${(zoomLevel / 100) * 14}px` }}>
                  {/* Highlight text indicator */}
                  {highlightMode && (
                    <div className="text-[10px] font-bold text-purple-600 uppercase tracking-widest bg-purple-50 px-2 py-1 rounded mb-4 inline-block">
                      ✍️ Highlight Mode Active
                    </div>
                  )}

                  <div className="prose max-w-none text-zinc-900">
                    {/* Rendered Notes text with highlight logic representation */}
                    {activeEpisode?.notesContent.split('\n').map((line, i) => {
                      if (line.startsWith('###')) {
                        return <h3 key={i} className="text-xl font-extrabold text-purple-900 border-b border-purple-100 pb-1 mt-4 mb-2">{line.replace('###', '')}</h3>;
                      }
                      if (line.startsWith('**')) {
                        return <p key={i} className="font-bold text-purple-950 mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>;
                      }
                      if (line.startsWith('- ')) {
                        // Highlight matched search term if found
                        let content = line.substring(2);
                        if (searchQuery && content.toLowerCase().includes(searchQuery.toLowerCase())) {
                          const parts = content.split(new RegExp(`(${searchQuery})`, 'gi'));
                          return (
                            <ul key={i} className="list-disc pl-5 my-1 text-zinc-800">
                              <li>
                                {parts.map((p, idx) => 
                                  p.toLowerCase() === searchQuery.toLowerCase() 
                                    ? <mark key={idx} className="bg-yellow-200 text-black px-0.5 rounded font-medium">{p}</mark>
                                    : p
                                )}
                              </li>
                            </ul>
                          );
                        }
                        return (
                          <ul key={i} className="list-disc pl-5 my-1 text-zinc-800">
                            <li>{content}</li>
                          </ul>
                        );
                      }
                      return <p key={i} className="text-zinc-700 my-2">{line}</p>;
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. ASSIGNMENT SUBMISSION MODULE */}
            {activeTab === 'assignment' && (
              <motion.div
                key="assignment-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Question Card */}
                <div className="bg-purple-500/10 p-5 rounded-xl border border-purple-500/20">
                  <h4 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-1">PRO-GRADE PROMPT</h4>
                  <p className="text-sm font-medium text-white italic">
                    "{activeEpisode?.assignmentQuestion}"
                  </p>
                </div>

                {/* Submission Form */}
                {!assignmentSubmitted ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Your Response</label>
                      <textarea
                        rows={4}
                        value={assignmentText}
                        onChange={(e) => setAssignmentText(e.target.value)}
                        placeholder="Write your analytical answer here (minimum 100 words recommendation)..."
                        className="w-full bg-neutral-950/80 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    {/* Drag and Drop Uploader */}
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-all cursor-pointer ${
                        dragOver 
                          ? 'border-purple-500 bg-purple-500/10' 
                          : uploadedFile 
                            ? 'border-emerald-500 bg-emerald-500/5' 
                            : 'border-white/10 hover:border-white/20 bg-neutral-950/20'
                      }`}
                      onClick={triggerFileSelect}
                    >
                      {uploadedFile ? (
                        <div className="text-center space-y-2">
                          <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                          <div>
                            <p className="text-xs font-bold text-white font-mono">{uploadedFile.name}</p>
                            <p className="text-[10px] text-zinc-500 font-mono">{uploadedFile.size}</p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUploadedFile(null);
                            }}
                            className="text-[10px] text-red-400 hover:underline font-bold"
                          >
                            Remove file
                          </button>
                        </div>
                      ) : (
                        <div className="text-center space-y-2">
                          <UploadCloud className="w-8 h-8 text-zinc-500 mx-auto group-hover:text-white" />
                          <p className="text-xs font-bold text-zinc-300">Drag & Drop notes, scans, or answers</p>
                          <p className="text-[10px] text-zinc-500">Supports PDF, DOC, JPG or PNG (Max 10MB)</p>
                        </div>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={submitAssignment}
                      disabled={!assignmentText && !uploadedFile}
                      className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 disabled:text-zinc-500 text-white text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(168,85,247,0.2)]"
                    >
                      <Send size={14} />
                      <span>Submit Assignment</span>
                    </button>
                  </div>
                ) : (
                  <motion.div 
                    className="text-center py-10 space-y-4"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold text-white">SUBMISSION RECEIVED</h3>
                      <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                        Your assignment has been submitted to your Class teacher for grading. You will get review comments in the Board Hub soon!
                      </p>
                    </div>

                    <button
                      onClick={() => setAssignmentSubmitted(false)}
                      className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      Submit Another Response
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* 3. GAMIFIED QUIZ ARENA COMPONENT */}
            {activeTab === 'quiz' && (
              <motion.div
                key="quiz-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {!quizStarted ? (
                  <div className="text-center py-8 space-y-6">
                    <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full flex items-center justify-center mx-auto">
                      <HelpCircle size={32} />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-black text-white uppercase tracking-wider">QUIZ ARENA: EPISODE 0{activeEpisode?.episodeNumber}</h3>
                      <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                        Test your concepts against other Edusoders. Every question has a 30-second ticking timer. Finish fast to climb the leaderboard!
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 font-medium">
                      <div className="flex items-center gap-1.5">
                        <FileText size={14} className="text-purple-400" />
                        <span>{quizQuestions.length} Questions</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Timer size={14} className="text-orange-400" />
                        <span>30s Per Question</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Trophy size={14} className="text-yellow-400" />
                        <span>Instant Feedback</span>
                      </div>
                    </div>

                    <button
                      onClick={startQuiz}
                      className="px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-[0_4px_20px_rgba(234,88,12,0.3)] hover:shadow-[0_4px_30px_rgba(234,88,12,0.5)] cursor-pointer"
                    >
                      Enter Arena
                    </button>
                  </div>
                ) : !quizCompleted ? (
                  <div className="space-y-6">
                    
                    {/* Header Info: Q. Progress, Timer */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Question</span>
                        <div className="text-white font-black text-lg">
                          {currentQuestionIndex + 1} <span className="text-zinc-500 text-sm">of {quizQuestions.length}</span>
                        </div>
                      </div>

                      {/* Animated Timer Pill */}
                      <div className={`px-3 py-1.5 rounded-lg border flex items-center space-x-1.5 text-xs font-black font-mono transition-colors ${
                        timerSeconds <= 5 
                          ? 'bg-red-950/40 text-red-400 border-red-500/30 animate-pulse' 
                          : 'bg-[#0A0B14] text-orange-400 border-white/10'
                      }`}>
                        <Timer size={14} className={timerSeconds <= 5 ? 'animate-bounce' : ''} />
                        <span>00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}</span>
                      </div>
                    </div>

                    {/* Dynamic Progress Bar */}
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        className="bg-purple-500 h-full transition-all duration-300" 
                        style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
                      />
                    </div>

                    {/* Question Statement */}
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {quizQuestions[currentQuestionIndex]?.question}
                    </h3>

                    {/* Answer Options Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {quizQuestions[currentQuestionIndex]?.options.map((option, idx) => {
                        const isCorrect = idx === quizQuestions[currentQuestionIndex].correctAnswer;
                        const isSelected = idx === selectedAnswer;
                        
                        let optionStyle = 'border-white/10 hover:border-white/20 bg-neutral-950/20 text-zinc-300 hover:bg-neutral-900/50';
                        if (answerRevealed) {
                          if (isCorrect) {
                            optionStyle = 'border-emerald-500/40 bg-emerald-950/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
                          } else if (isSelected) {
                            optionStyle = 'border-red-500/40 bg-red-950/40 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]';
                          } else {
                            optionStyle = 'border-white/5 bg-neutral-950/10 text-zinc-600 cursor-not-allowed';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(idx)}
                            disabled={answerRevealed}
                            className={`p-4 rounded-xl border text-left text-xs font-semibold tracking-wide transition-all ${optionStyle} ${!answerRevealed ? 'cursor-pointer' : ''}`}
                          >
                            <span className="inline-block w-6 h-6 rounded bg-neutral-800 text-zinc-400 text-center leading-6 mr-3 text-[10px] font-bold">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanations Display */}
                    <AnimatePresence>
                      {answerRevealed && (
                        <motion.div 
                          className="p-4 bg-zinc-950 rounded-xl border border-white/5 space-y-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold text-purple-400">
                            <HelpCircle size={14} />
                            <span>EXPLANATION BRIEF</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 leading-relaxed font-medium">
                            {quizQuestions[currentQuestionIndex]?.explanation}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Next Action Button */}
                    {answerRevealed && (
                      <button
                        onClick={handleNextQuestion}
                        className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>{currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'Complete Arena'}</span>
                      </button>
                    )}
                  </div>
                ) : (
                  // QUIZ COMPLETE RESULTS / SCOREBOARD
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                    
                    {/* Score summary */}
                    <div className="space-y-6 text-center md:text-left flex flex-col justify-center">
                      <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto md:mx-0 shadow-[0_0_35px_rgba(16,185,129,0.2)]">
                        <Trophy size={32} />
                      </div>
                      
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">ARENA COMPLETE</h3>
                        <p className="text-xs text-zinc-400">
                          Awesome effort! You scored <span className="text-emerald-400 font-bold">{score}</span> out of <span className="text-white font-bold">{quizQuestions.length}</span> correct answers.
                        </p>
                      </div>

                      <div className="bg-neutral-950 p-4 rounded-xl border border-white/5 space-y-1">
                        <div className="text-[10px] text-zinc-500 font-bold uppercase">Points Earned</div>
                        <div className="text-2xl font-black text-yellow-400 font-mono">{score * 100} XP</div>
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={startQuiz}
                          className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <RotateCcw size={14} />
                          <span>Retry Arena</span>
                        </button>
                      </div>
                    </div>

                    {/* Micro-Leaderboard */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <h4 className="text-xs font-extrabold text-white tracking-widest uppercase flex items-center gap-1.5">
                          <Trophy size={14} className="text-yellow-400 animate-pulse" />
                          <span>EPISODE LEADERBOARD</span>
                        </h4>
                        <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase font-bold">LIVELY</span>
                      </div>

                      <div className="space-y-2 max-h-[220px] overflow-y-auto">
                        {leaderboard.map((user, idx) => {
                          const isMe = user.name.includes('You');
                          return (
                            <div 
                              key={idx}
                              className={`p-3 rounded-lg flex items-center justify-between text-xs transition-colors ${
                                isMe 
                                  ? 'bg-purple-500/20 border border-purple-500/30' 
                                  : 'bg-[#0A0B14]/60 border border-white/5'
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <span className={`w-5 h-5 rounded text-[10px] font-extrabold text-center leading-5 ${
                                  user.rank === 1 ? 'bg-yellow-500 text-neutral-950' : 
                                  user.rank === 2 ? 'bg-zinc-400 text-neutral-950' : 
                                  user.rank === 3 ? 'bg-amber-700 text-white' : 
                                  'bg-neutral-800 text-zinc-400'
                                }`}>
                                  #{user.rank}
                                </span>
                                <span className={`font-bold ${isMe ? 'text-purple-400' : 'text-zinc-300'}`}>{user.name}</span>
                              </div>
                              <div className="flex items-center space-x-2 font-mono">
                                <span className="text-[10px] text-zinc-500 font-semibold uppercase">{user.badge}</span>
                                <span className="font-bold text-yellow-400">{user.score}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

      {/* RIGHT SIDEBAR: Curriculum Episodes Playlist */}
      <div className="space-y-6">
        
        {/* Hub Title card */}
        <div className="glass-panel rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <h3 className="text-sm font-black text-white tracking-widest uppercase">
              Curriculum Season
            </h3>
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">Netflix Format</span>
          </div>

          {/* Season List Toggle */}
          <div className="space-y-2">
            {seasons.map((season, sIdx) => (
              <button
                key={season.id}
                onClick={() => {
                  setActiveSeasonIndex(sIdx);
                  setActiveEpisodeIndex(0);
                }}
                className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  activeSeasonIndex === sIdx
                    ? 'bg-purple-500/20 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                    : 'bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:border-white/10'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-black tracking-wider uppercase text-purple-400 leading-none mb-1">
                    Season {sIdx + 1}
                  </span>
                  <span className="text-xs font-bold leading-tight">
                    {season.title}
                  </span>
                </div>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                  {season.subject}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Episode List for selected Season */}
        <div className="glass-panel rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
            <h4 className="text-xs font-black text-zinc-400 tracking-wider uppercase">
              Episodes List
            </h4>
            <span className="text-[10px] text-zinc-500 font-bold">
              {activeSeason?.episodes.length} Episodes
            </span>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {activeSeason?.episodes.map((ep, epIdx) => {
              const isActive = activeEpisodeIndex === epIdx;
              
              return (
                <div
                  key={ep.id}
                  id={`episode-row-${ep.id}`}
                  onClick={() => handleEpisodeClick(activeSeasonIndex, epIdx, ep.isFree)}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all group cursor-pointer ${
                    isActive
                      ? 'bg-purple-500/10 border-purple-500/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      isActive 
                        ? 'bg-purple-600 text-white' 
                        : ep.isFree 
                          ? 'bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700' 
                          : 'bg-zinc-950 text-amber-500'
                    }`}>
                      {ep.isFree ? (
                        <Play size={12} className={isActive ? 'animate-pulse' : ''} />
                      ) : (
                        <Lock size={12} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[9px] font-bold text-zinc-500 font-mono shrink-0">EP 0{ep.episodeNumber}</span>
                        {!ep.isFree && (
                          <span className="text-[8px] bg-amber-500/15 border border-amber-500/20 text-amber-500 font-bold px-1 py-0.2 rounded shrink-0 uppercase tracking-widest">
                            Vault
                          </span>
                        )}
                        {ep.isFree && (
                          <span className="text-[8px] bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 font-bold px-1 py-0.2 rounded shrink-0 uppercase tracking-widest">
                            Free
                          </span>
                        )}
                      </div>
                      <p className={`text-xs font-bold leading-normal truncate ${isActive ? 'text-purple-400 font-extrabold' : 'text-zinc-300'}`}>
                        {ep.title}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] text-zinc-500 font-mono font-bold shrink-0">
                    {ep.duration}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fast Action CTA */}
        <div className="p-5 bg-gradient-to-br from-purple-950/20 to-emerald-950/20 border border-white/10 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick doubt?</h4>
            <p className="text-[10px] text-zinc-400">Ask the Doubt Buster chatbot in the bottom corner!</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold text-xs animate-bounce">
            ?
          </div>
        </div>

      </div>

    </section>
  );
}
