import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Unlock, FileText, Sparkles, X, CreditCard, 
  CheckCircle2, ArrowRight, ShieldCheck, Award, Zap 
} from 'lucide-react';
import { vaultItemsData } from '../data';
import { VaultItem } from '../types';

interface TheVaultProps {
  onUnlockAll: () => void;
  vaultUnlocked: boolean;
}

export default function TheVault({ onUnlockAll, vaultUnlocked }: TheVaultProps) {
  const [items, setItems] = useState<VaultItem[]>(vaultItemsData);
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<VaultItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'semester' | 'master'>('master');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Checkout flow states: 'plans' | 'billing' | 'processing' | 'success'
  const [checkoutStep, setCheckoutStep] = useState<'plans' | 'billing' | 'processing' | 'success'>('plans');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [billingName, setBillingName] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleItemClick = (item: VaultItem) => {
    if (vaultUnlocked || !item.locked) {
      // Simulate file download / view with a premium inline toast instead of alert()
      triggerToast(`📚 Loaded document "${item.title}" in secure study viewer!`);
      return;
    }
    setSelectedItem(item);
    setCheckoutStep('plans');
    setShowPayModal(true);
  };

  const handleProceedToPay = () => {
    setCheckoutStep('billing');
  };

  const handleSimulatedPay = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('processing');
    
    // Simulate API round-trip to server
    setTimeout(() => {
      setCheckoutStep('success');
      onUnlockAll(); // globally unlock all files in parent state
    }, 2000);
  };

  const closeCheckout = () => {
    setShowPayModal(false);
    // Reset billing states
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
    setBillingName('');
  };

  return (
    <div id="vault-section" className="w-full max-w-7xl mx-auto px-4 py-10 space-y-8">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="fixed top-24 right-6 z-50 glass-panel-heavy border-l-4 border-l-purple-500 px-5 py-3.5 rounded-r-xl shadow-[0_10px_30px_rgba(168,85,247,0.2)] flex items-center gap-3"
            initial={{ opacity: 0, x: 50, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
          >
            <Sparkles className="text-purple-400 w-5 h-5 animate-pulse shrink-0" />
            <span className="text-xs font-bold text-white tracking-wide">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles size={14} className="text-yellow-400 animate-pulse" /> Gold Class Material
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-1 flex items-center gap-2">
            THE VAULT <span className="text-xs glass-panel-heavy border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Premium Resources</span>
          </h2>
        </div>
        <p className="text-xs text-zinc-400 max-w-sm md:text-right font-medium leading-relaxed">
          Unlock high-yield board summaries, complete map marking templates, and predicted chapter weightage sheets. Pro-grade studying, simplified.
        </p>
      </div>

      {/* Grid of Vault Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => {
          const isActuallyLocked = item.locked && !vaultUnlocked;
          return (
            <div
              key={item.id}
              id={`vault-item-${item.id}`}
              onClick={() => handleItemClick(item)}
              className={`group relative p-6 rounded-2xl border-2 backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col justify-between h-[180px] overflow-hidden ${
                isActuallyLocked
                  ? 'glass-panel border-white/5 hover:border-amber-500/30'
                  : 'glass-panel-heavy border-purple-500/30 hover:border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.05)]'
              }`}
            >
              {/* Golden grid rays overlay on hover */}
              <div className="absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-zinc-500 font-mono uppercase">
                    {item.type}
                  </span>
                  
                  {isActuallyLocked ? (
                    <div className="w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center animate-pulse">
                      <Lock size={12} />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                      <Unlock size={12} />
                    </div>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[10px] text-zinc-500 font-bold">
                <span className="uppercase text-purple-400">{item.subject}</span>
                <span className="font-mono">{item.size} • PDF format</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* PREMIUM GATEWAY MULTI-STEP CHECKOUT POPUP */}
      <AnimatePresence>
        {showPayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/90 backdrop-blur-md overflow-y-auto">
            
            <motion.div 
              className="glass-panel-heavy border border-white/10 w-full max-w-lg rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-between"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              {/* Close Button */}
              <button 
                onClick={closeCheckout}
                className="absolute top-4 right-4 p-1 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* STEP 1: PLANS SELECTOR */}
              {checkoutStep === 'plans' && (
                <div className="p-6 md:p-8 space-y-6">
                  <div className="text-center space-y-1">
                    <Award className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">Access the Vault</h3>
                    <p className="text-xs text-zinc-400">Unlock class 10-12 SST curated cheat-sheets and premium assets.</p>
                  </div>

                  {/* Pricing Tiers Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Tier A: Semester pass */}
                    <div 
                      onClick={() => setSelectedPlan('semester')}
                      className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all ${
                        selectedPlan === 'semester'
                          ? 'bg-[#0A0B14]/80 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                          : 'bg-[#0A0B14]/40 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase">Single Term</span>
                      <h4 className="text-xs font-bold text-zinc-300 mt-1">Semester Pass</h4>
                      <div className="text-lg font-black text-white font-mono mt-1">₹149<span className="text-[10px] text-zinc-500 font-normal">/mo</span></div>
                      <p className="text-[9px] text-zinc-400 mt-1 leading-normal">Unlocks active Class specific resources in the current month.</p>
                    </div>

                    {/* Tier B: Master Pass (Recommended) */}
                    <div 
                      onClick={() => setSelectedPlan('master')}
                      className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all relative ${
                        selectedPlan === 'master'
                          ? 'bg-[#0A0B14]/80 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                          : 'bg-[#0A0B14]/40 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="absolute top-2 right-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[8px] font-black px-1.5 py-0.2 rounded uppercase">Best Value</div>
                      <span className="text-[9px] font-black tracking-widest text-amber-500 uppercase flex items-center gap-0.5">
                        <Zap size={9} /> Lifetime Access
                      </span>
                      <h4 className="text-xs font-bold text-zinc-300 mt-1">SST Master Pass</h4>
                      <div className="text-lg font-black text-amber-400 font-mono mt-1">₹299<span className="text-[10px] text-zinc-500 font-normal"> single pay</span></div>
                      <p className="text-[9px] text-zinc-400 mt-1 leading-normal">Unlocks everything. Includes priority AI doubt solving & map charts.</p>
                    </div>
                  </div>

                  {/* Checklist of what they unlock */}
                  <div className="space-y-2 bg-[#0A0B14]/60 p-4 rounded-xl border border-white/5 text-[11px] text-zinc-400 font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-emerald-400" />
                      <span>Instant access to all locked PDFs and maps</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-emerald-400" />
                      <span>Full syllabus high-yield map markers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-emerald-400" />
                      <span>Syllabus completed status sync</span>
                    </div>
                  </div>

                  {/* Proceed trigger */}
                  <button
                    onClick={handleProceedToPay}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Proceed with {selectedPlan === 'master' ? '₹299 One-time' : '₹149 Monthly'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {/* STEP 2: BILLING / CREDIT CARD FORM */}
              {checkoutStep === 'billing' && (
                <form onSubmit={handleSimulatedPay} className="p-6 md:p-8 space-y-6">
                  <div className="text-center space-y-1">
                    <CreditCard className="w-10 h-10 text-purple-400 mx-auto" />
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">SECURE PAYMENT</h3>
                    <p className="text-xs text-zinc-400">Simulating Stripe sandbox payment gateway safely.</p>
                  </div>

                  <div className="space-y-4">
                    {/* Cardholder Name */}
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        value={billingName}
                        onChange={(e) => setBillingName(e.target.value)}
                        placeholder="e.g. Devansh Upadhyay"
                        className="w-full bg-[#0A0B14]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    {/* Card Number */}
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            // Basic formatting
                            const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                            const matches = v.match(/\d{4,16}/g);
                            const match = (matches && matches[0]) || '';
                            const parts = [];
                            for (let i = 0, len = match.length; i < len; i += 4) {
                              parts.push(match.substring(i, i + 4));
                            }
                            if (parts.length > 0) {
                              setCardNumber(parts.join(' '));
                            } else {
                              setCardNumber(v);
                            }
                          }}
                          placeholder="4242 4242 4242 4242 (Stripe test card)"
                          className="w-full bg-[#0A0B14]/60 border border-white/10 rounded-lg pl-3 pr-10 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 font-mono"
                        />
                        <CreditCard className="absolute right-3 top-2.5 w-4 h-4 text-zinc-500" />
                      </div>
                    </div>

                    {/* Grid of Expiry & CVC */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Expiry Date</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => {
                            const v = e.target.value.replace(/[^0-9]/g, '');
                            if (v.length >= 2) {
                              setCardExpiry(v.substring(0, 2) + '/' + v.substring(2, 4));
                            } else {
                              setCardExpiry(v);
                            }
                          }}
                          placeholder="MM/YY"
                          className="w-full bg-[#0A0B14]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Security Code (CVC)</label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/[^0-9]/g, ''))}
                          placeholder="123"
                          className="w-full bg-[#0A0B14]/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sandbox info */}
                  <div className="p-3 bg-purple-950/10 rounded-lg border border-white/5 flex items-start gap-2 text-[10px] text-zinc-500 font-medium leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>This is a secure simulation. Entering any dummy card (such as Stripe standard test values) will safely trigger instantaneous mockup approval. No actual money is processed.</span>
                  </div>

                  {/* Trigger simulated billing */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Authorize & Pay {selectedPlan === 'master' ? '₹299' : '₹149'}</span>
                  </button>
                </form>
              )}

              {/* STEP 3: PROCESSING SPINNER */}
              {checkoutStep === 'processing' && (
                <div className="p-10 text-center space-y-6">
                  {/* Glowing spinner */}
                  <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto shadow-[0_0_20px_rgba(168,85,247,0.2)]" />
                  
                  <div className="space-y-1">
                    <h4 className="text-base font-black text-white uppercase tracking-tight">Encrypting connection</h4>
                    <p className="text-xs text-zinc-500">Contacting billing network node. Please wait...</p>
                  </div>
                </div>
              )}

              {/* STEP 4: CELEBRATORY SUCCESS STATE */}
              {checkoutStep === 'success' && (
                <div className="p-8 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-[0_0_35px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">VAULT UNLOCKED!</h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Congratulations! Your payment of {selectedPlan === 'master' ? '₹299' : '₹149'} was processed successfully. All premium SST guides and map marks are now fully unlocked!
                    </p>
                  </div>

                  <div className="bg-[#0A0B14]/60 p-4 rounded-xl border border-white/5 space-y-0.5 text-xs text-zinc-500">
                    <div>Subscription Plan: <span className="text-white font-bold">{selectedPlan === 'master' ? 'SST Master Pass' : 'Semester Pass'}</span></div>
                    <div>Account Status: <span className="text-emerald-400 font-bold uppercase">Active Gold Cadet</span></div>
                  </div>

                  <button
                    onClick={closeCheckout}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Enter the Vault Now
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
