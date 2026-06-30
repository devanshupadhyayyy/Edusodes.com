import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, HelpCircle, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

const formatMessageText = (text: string) => {
  if (!text) return null;
  return text.split('\n').map((paragraph, pIdx) => {
    const parts = paragraph.split(/(\*\*.*?\*\*)/g);
    const content = parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-extrabold text-white">{part.slice(2, -2)}</strong>;
      }
      return part;
    });

    return (
      <div key={pIdx} className={pIdx > 0 ? "mt-1.5" : ""}>
        {content}
      </div>
    );
  });
};

export default function DoubtBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: "👋 Hey there, Edusoder! I am your AI Doubt Buster. Got stuck on Class 10-12 History, Geography, or Civics chapters? Ask me anything!",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // 1. Add User Message
    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      // Create chat history format for server
      const chatHistory = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));
      
      // 2. Query our full-stack Express server-side Gemini API proxy
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: trimmed,
          history: chatHistory
        })
      });

      if (!response.ok) {
        throw new Error('Server returned an error');
      }

      const data = await response.json();
      
      // 3. Add Assistant Response
      const assistantMsg: ChatMessage = {
        id: 'ai-' + Date.now(),
        sender: 'assistant',
        text: data.reply || "I am processing your query, let me search my SST library...",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Failed to fetch reply from AI server: ", err);
      const errorMsg: ChatMessage = {
        id: 'ai-error-' + Date.now(),
        sender: 'assistant',
        text: "⚠️ Oh no! My server-side connection got interrupted. Make sure the developer has provided a valid GEMINI_API_KEY in the Secrets panel, then try again!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePresetClick = (presetText: string) => {
    handleSend(presetText);
  };

  const presetQuestions = [
    "Explain Satyagraha in simple words",
    "Why did Belgium succeed where Sri Lanka failed?",
    "Where is the oldest oil refinery in India located?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="doubtbox-fab"
            onClick={() => setIsOpen(true)}
            className="group relative w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-emerald-500 hover:from-purple-500 hover:to-emerald-400 text-white flex items-center justify-center shadow-[0_4px_30px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_45px_rgba(168,85,247,0.7)] transition-all cursor-pointer border border-white/10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            {/* Ambient waves ring */}
            <span className="absolute -inset-1.5 rounded-full border border-purple-400/50 animate-ping opacity-25" />
            
            <MessageSquare className="w-6 h-6 transition-transform group-hover:rotate-6" />
            
            {/* Quick unread badge indicator */}
            <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-orange-500 border-2 border-neutral-950 rounded-full animate-bounce" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Chat Console overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="doubtbox-window"
            className="glass-panel w-[340px] sm:w-[380px] h-[520px] rounded-2xl shadow-2xl flex flex-col justify-between overflow-hidden"
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-[#0A0B14]/80 to-[#121324]/80 px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                  <Sparkles size={16} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1">
                    DOUBT BUSTER <span className="text-[8px] bg-purple-500/10 border border-purple-500/20 text-purple-400 px-1.5 py-0.2 rounded-full">AI TEACHER</span>
                  </h4>
                  <span className="text-[9px] text-zinc-500 font-mono leading-none">Powered by Gemini 3.5</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Stream Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m) => {
                const isAI = m.sender === 'assistant';
                return (
                  <div key={m.id} className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed font-medium ${
                      isAI
                        ? 'bg-neutral-950/80 border border-white/5 text-zinc-300 rounded-tl-none'
                        : 'bg-purple-600 text-white rounded-tr-none shadow-[0_2px_10px_rgba(168,85,247,0.2)]'
                    }`}>
                      {isAI ? formatMessageText(m.text) : m.text}
                    </div>
                  </div>
                );
              })}

              {/* Simulated typing dot-loader */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-neutral-950/80 border border-white/5 text-zinc-500 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center space-x-1.5">
                    <span className="text-[10px] font-bold text-purple-400">Doubt Buster is thinking</span>
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Suggestions & Presets (Only show if stream length is 1) */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 pb-1 pt-1.5 space-y-1.5 border-t border-white/5 bg-neutral-950/20">
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                  <HelpCircle size={10} /> Quick Revise Presets
                </span>
                <div className="flex flex-col gap-1.5">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePresetClick(q)}
                      className="text-left w-full px-3 py-2 rounded-lg bg-[#0A0B14]/80 hover:bg-[#0A0B14] border border-white/5 hover:border-white/10 text-[10px] text-zinc-400 hover:text-white transition-all cursor-pointer font-medium leading-tight"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Input form */}
            <div className="p-3 bg-[#0A0B14]/90 border-t border-white/10 flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
                placeholder="Ask your SST doubt here..."
                disabled={isTyping}
                className="flex-1 bg-neutral-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50"
              />
              <button
                onClick={() => handleSend(inputText)}
                disabled={isTyping || !inputText.trim()}
                className="w-9 h-9 bg-purple-600 hover:bg-purple-500 disabled:bg-neutral-800 disabled:text-zinc-600 text-white rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send size={14} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
