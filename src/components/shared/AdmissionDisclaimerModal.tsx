'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdmissionDisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already acknowledged the disclaimer
    const hasAcknowledged = localStorage.getItem('nbu_admission_disclaimer_viewed');
    
    // Slight delay so it doesn't pop up instantly on the first frame, giving a better UX
    if (!hasAcknowledged) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcknowledge = () => {
    setIsOpen(false);
    localStorage.setItem('nbu_admission_disclaimer_viewed', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={handleAcknowledge}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100"
          >
            {/* Header / Graphic Area */}
            <div className="bg-[#e62627] p-8 md:p-10 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 left-0 w-full h-full bg-black/10" />
              {/* Abstract decorative circles */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-xl" />
              
              <div className="relative z-10 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6">
                 <ShieldAlert className="w-10 h-10 text-[#e62627]" strokeWidth={2.5} />
              </div>
              
              <h2 className="relative z-10 text-white text-2xl md:text-3xl font-black uppercase tracking-widest leading-tight">
                Important Fraud Alert
              </h2>
            </div>

            {/* Body */}
            <div className="p-8 md:p-10 text-center space-y-6">
              <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
                Please be aware that the <span className="text-slate-900 font-black">Nigerian-British University (NBU)</span> does <strong className="text-red-600">NOT</strong> charge any money for the processing of admission applications.
              </p>
              
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-start gap-4 text-left">
                 <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-amber-600 font-black text-xs">!</span>
                 </div>
                 <p className="text-[11px] md:text-xs font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                   Any individual or agent asking for unauthorized processing fees is acting fraudulently. All legitimate applications and payments are made securely through this official portal.
                 </p>
              </div>

              <div className="pt-4">
                 <Button 
                   onClick={handleAcknowledge}
                   className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-[#e62627] text-white font-black uppercase tracking-widest text-[11px] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-slate-200"
                 >
                   <CheckCircle2 className="w-4 h-4" />
                   I Understand and Acknowledge
                 </Button>
              </div>
            </div>

            {/* Close Button (Top right) */}
            <button 
              onClick={handleAcknowledge}
              className="absolute top-6 right-6 w-10 h-10 bg-black/20 hover:bg-white text-white hover:text-[#e62627] rounded-xl flex items-center justify-center transition-colors z-20 backdrop-blur-md"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
