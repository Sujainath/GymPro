import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 220);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6"
        >
          <div className="absolute inset-0 bg-arch-grid opacity-50 pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center max-w-md w-full">
            {/* Animated Brand Emblem */}
            <motion.svg
              width="68"
              height="68"
              viewBox="0 0 64 64"
              fill="none"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-6"
            >
              <motion.polygon
                points="32,4 58,19 58,45 32,60 6,45 6,19"
                stroke="#CCFF00"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              <motion.path
                d="M22 20V44M22 32L40 20M28 32L42 44"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </motion.svg>

            <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.22em] text-white uppercase">
              KINETIX
            </div>
            <div className="mt-1 font-mono-tech text-[11px] tracking-[0.35em] text-[#CCFF00] uppercase">
              PERFORMANCE & BIOMECHANICS LAB
            </div>

            {/* Progress Track */}
            <div className="mt-8 w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#CCFF00] to-[#FF5500] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 w-full flex items-center justify-between font-mono-tech text-xs text-white/50">
              <span>INITIALIZING 3D KINEMATICS</span>
              <span className="text-[#CCFF00] font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
