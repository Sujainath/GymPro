import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  Layers,
  ShieldCheck,
  Target,
  Wind,
  X,
} from 'lucide-react';
import Exercise3DViewer from './Exercise3DViewer';

export default function ExerciseDetailModal({ exercise, onClose, onNavigate }) {
  useEffect(() => {
    if (!exercise) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [exercise, onClose, onNavigate]);

  if (!exercise) return null;

  const difficultyStyles = {
    Beginner: 'text-[#CCFF00] bg-[#CCFF00]/10 border-[#CCFF00]/30',
    Intermediate: 'text-amber-300 bg-amber-400/10 border-amber-400/30',
    Advanced: 'text-[#FF5500] bg-[#FF5500]/15 border-[#FF5500]/40',
  };

  return (
    <AnimatePresence>
      <motion.div
        key="exercise-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl overflow-y-auto px-2.5 sm:px-6 py-3 sm:py-10 flex items-start justify-center"
      >
        <motion.div
          key={exercise.id}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl rounded-3xl bg-[#090b10] border border-white/15 shadow-[0_0_90px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-5 border-b border-white/10 bg-[#0d1017]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/60">
                #{exercise.number} / 25
              </span>
              <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80 uppercase">
                {exercise.category}
              </span>
              <span
                className={`font-mono-tech text-xs px-2.5 py-1 rounded-md border uppercase ${
                  difficultyStyles[exercise.difficulty]
                }`}
              >
                {exercise.difficulty}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate(-1)}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition cursor-pointer"
                title="Previous Exercise (Left Arrow)"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate(1)}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition cursor-pointer"
                title="Next Exercise (Right Arrow)"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="ml-2 p-2 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-[#CCFF00] hover:text-black transition cursor-pointer"
                aria-label="Close exercise details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
            {/* Title & Quick Specs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div>
                  <h2 className="font-display text-2xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
                    {exercise.name}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-white/70 leading-relaxed">
                    {exercise.description}
                  </p>
                </div>

                {/* Interactive 3D Anatomical Demonstration */}
                <Exercise3DViewer key={exercise.id} exercise={exercise} />
              </div>

              {/* Right Column: Telemetry, Muscles, Breathing, Equipment */}
              <div className="lg:col-span-5 space-y-4">
                {/* Key Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-white/50 uppercase">
                      <Layers className="w-3.5 h-3.5 text-[#CCFF00]" />
                      Sets & Reps
                    </div>
                    <div className="mt-1.5 text-base font-bold text-white">{exercise.setsReps}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-white/50 uppercase">
                      <Clock className="w-3.5 h-3.5 text-[#FF5500]" />
                      Tempo & Rest
                    </div>
                    <div className="mt-1.5 text-base font-bold text-white">
                      {exercise.tempo} <span className="text-xs font-normal text-white/50">• {exercise.rest}</span>
                    </div>
                  </div>
                </div>

                {/* Equipment & Movement Direction */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-white/50 uppercase">
                      <Dumbbell className="w-3.5 h-3.5 text-[#CCFF00]" />
                      Equipment Required
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{exercise.equipment}</div>
                  </div>
                  <div className="pt-2.5 border-t border-white/10">
                    <div className="text-xs font-mono-tech text-white/50 uppercase">Movement Vector</div>
                    <div className="mt-1 text-sm text-white/85">{exercise.movementDirection}</div>
                  </div>
                </div>

                {/* Target Muscles */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-white/50 uppercase">
                    <Target className="w-3.5 h-3.5 text-[#CCFF00]" />
                    Highlighted Target Muscles
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {exercise.targetMuscles.primary.map((m) => (
                        <span
                          key={m}
                          className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-[#CCFF00]"
                        >
                          Primary: {m}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {exercise.targetMuscles.secondary.map((m) => (
                        <span
                          key={m}
                          className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Breathing Technique */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/25 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-[#CCFF00] uppercase">
                    <Wind className="w-4 h-4" />
                    Proper Breathing Technique
                  </div>
                  <p className="text-xs text-white/85 leading-relaxed">
                    <strong className="text-sky-300">Inhale:</strong> {exercise.breathing.eccentric}
                  </p>
                  <p className="text-xs text-white/85 leading-relaxed">
                    <strong className="text-[#CCFF00]">Exhale:</strong> {exercise.breathing.concentric}
                  </p>
                  <div className="pt-1.5 border-t border-white/10 text-[11px] font-mono-tech text-white/60">
                    {exercise.breathing.summary}
                  </div>
                </div>
              </div>
            </div>

            {/* Step-by-Step, Common Mistakes, Safety Tips */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              {/* Step-by-step Execution */}
              <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#CCFF00]">
                  <CheckCircle2 className="w-4 h-4" />
                  Step-By-Step Execution
                </div>
                <ol className="space-y-3">
                  {exercise.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/80 leading-relaxed">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/35 text-[#CCFF00] font-mono-tech text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Common Mistakes + Safety Tips */}
              <div className="lg:col-span-6 grid grid-cols-1 gap-6">
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FF5500]/[0.05] border border-[#FF5500]/25 space-y-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#FF5500]">
                    <AlertTriangle className="w-4 h-4" />
                    Common Form Mistakes to Avoid
                  </div>
                  <ul className="space-y-2.5">
                    {exercise.mistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF5500] shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-sky-400">
                    <ShieldCheck className="w-4 h-4" />
                    Biomechanical Safety Tips
                  </div>
                  <ul className="space-y-2.5">
                    {exercise.safetyTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
