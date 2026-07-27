import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Sparkles } from 'lucide-react';

export default function InitialLoader() {
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);

  const steps = [
    { text: 'Loading portfolio dependencies...', icon: <Terminal className="w-3.5 h-3.5 text-blue-500" /> },
    { text: 'Parsing neural network architectures...', icon: <Cpu className="w-3.5 h-3.5 text-indigo-500" /> },
    { text: 'Initializing interactive simulations...', icon: <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> },
    { text: 'Syed Shahnawaz Core Terminal Online.', icon: <Terminal className="w-3.5 h-3.5 text-primary" /> }
  ];

  useEffect(() => {
    if (step < steps.length - 1) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -30,
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center p-6 selection:bg-transparent"
        >
          {/* Main loader card */}
          <div className="w-full max-w-sm p-6 rounded-3xl border border-gray-200/50 bg-[#FCFCFA] shadow-sm skeuo-card flex flex-col gap-6">
            
            {/* Header branding */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                </span>
                <span className="font-mono text-[9px] font-bold text-gray-400 tracking-wider uppercase">
                  BOOT_SEQUENCE // PORTFOLIO
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-gray-200" />
                <div className="w-2 h-2 rounded-full bg-gray-200" />
                <div className="w-2 h-2 rounded-full bg-gray-200" />
              </div>
            </div>

            {/* Terminal logs content */}
            <div className="space-y-3 min-h-[110px] flex flex-col justify-center">
              {steps.slice(0, step + 1).map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="shrink-0">{s.icon}</span>
                  <span className={`font-mono text-[11px] ${
                    idx === steps.length - 1 
                      ? 'text-primary font-bold' 
                      : 'text-gray-500 font-medium'
                  }`}>
                    {s.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Live Progress Bar at the bottom */}
            <div className="w-full h-1 bg-gray-200/50 rounded-full overflow-hidden border border-gray-200/10">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-primary rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
