import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Box, Dumbbell, Filter, Search, Sparkles, X } from 'lucide-react';
import {
  DIFFICULTY_LEVELS,
  EXERCISE_CATEGORIES,
  EXERCISES,
} from '../data/exercises';
import ExerciseCardPreview from './ExerciseCardPreview';

export default function ExerciseLibrarySection({ onSelectExercise }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const categoryCounts = useMemo(() => {
    const counts = { All: EXERCISES.length };
    for (const ex of EXERCISES) {
      counts[ex.category] = (counts[ex.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXERCISES.filter((ex) => {
      const matchesCat = selectedCategory === 'All' || ex.category === selectedCategory;
      const matchesDiff = selectedDifficulty === 'All' || ex.difficulty === selectedDifficulty;
      const matchesSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q) ||
        ex.targetMuscles.primary.some((m) => m.toLowerCase().includes(q));
      return matchesCat && matchesDiff && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const diffColors = {
    Beginner: 'text-[#CCFF00] bg-[#CCFF00]/10 border-[#CCFF00]/30',
    Intermediate: 'text-amber-300 bg-amber-400/10 border-amber-400/30',
    Advanced: 'text-[#FF5500] bg-[#FF5500]/15 border-[#FF5500]/35',
  };

  return (
    <section
      id="exercises"
      className="relative py-24 sm:py-32 bg-[#050507] bg-arch-grid border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.26em] text-[#CCFF00]">
              <Box className="w-4 h-4" />
              02 // 3D EXERCISE BIOMECHANICS LIBRARY
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
              25 ANIMATED{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#FF5500]">
                MOVEMENT LABS
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/65 leading-relaxed">
              Every single exercise features a dedicated real-time animated demonstration with
              muscle-activation highlights, slow-motion controls, 360° 3D rotation, breathing cues,
              and biomechanical step-by-step breakdowns.
            </p>
          </div>

          <button
            onClick={() => onSelectExercise(EXERCISES[0])}
            className="shrink-0 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-[#CCFF00] text-white hover:text-black border border-white/15 hover:border-[#CCFF00] font-mono-tech text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            LAUNCH 3D LAB (#01 BENCH PRESS)
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filters Panel */}
        <div className="p-4 sm:p-6 rounded-3xl glass-panel space-y-5 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Box */}
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 25 exercises, muscles, or equipment (e.g. Deadlift, Triceps)..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white placeholder:text-white/40 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Difficulty Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs font-mono-tech text-white/50 uppercase mr-1">
                <Filter className="w-3.5 h-3.5" />
                Level:
              </span>
              {DIFFICULTY_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedDifficulty(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech uppercase transition cursor-pointer border ${
                    selectedDifficulty === lvl
                      ? 'bg-[#FF5500] text-white border-[#FF5500] font-bold'
                      : 'bg-white/[0.03] text-white/65 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Muscle Group Tabs (Horizontal Scrollable on Mobile) */}
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 pt-2 border-t border-white/[0.07] overflow-x-auto no-scrollbar pb-1">
            {EXERCISE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono-tech uppercase transition cursor-pointer border ${
                    active
                      ? 'bg-[#CCFF00] text-black border-[#CCFF00] font-bold shadow-[0_0_20px_rgba(204,255,0,0.25)]'
                      : 'bg-white/[0.03] text-white/70 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                      active ? 'bg-black/15 text-black' : 'bg-white/10 text-white/55'
                    }`}
                  >
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs font-mono-tech text-white/50">
          <span>
            SHOWING <strong className="text-[#CCFF00]">{filteredExercises.length}</strong> OF{' '}
            {EXERCISES.length} EXERCISES
          </span>
          <span className="hidden sm:inline">CLICK ANY CARD FOR INTERACTIVE 3D CHARACTER & CONTROLS</span>
        </div>

        {/* 25 Animated Cards Grid */}
        {filteredExercises.length === 0 ? (
          <div className="p-12 rounded-3xl glass-panel text-center">
            <p className="font-display text-2xl font-bold text-white">No matching exercises found.</p>
            <p className="mt-2 text-sm text-white/60">
              Try clearing your filters or searching another muscle group.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredExercises.map((ex) => {
                const isOrange = ex.category === 'Legs' || ex.category === 'Abs';
                const accent = isOrange ? '#FF5500' : '#CCFF00';

                return (
                  <motion.div
                    layout
                    key={ex.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => onSelectExercise(ex)}
                    className="group relative flex flex-col justify-between p-4 rounded-2xl glass-panel hover:border-[#CCFF00]/50 hover:shadow-[0_14px_45px_rgba(204,255,0,0.1)] transition cursor-pointer overflow-hidden"
                  >
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono-tech text-[11px] text-white/50">
                          #{ex.number} • {ex.category.toUpperCase()}
                        </span>
                        <span
                          className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-md border uppercase ${
                            diffColors[ex.difficulty]
                          }`}
                        >
                          {ex.difficulty}
                        </span>
                      </div>

                      {/* Unique Live Animated Preview Per Exercise */}
                      <ExerciseCardPreview exerciseId={ex.id} accent={accent} />

                      {/* Title & Muscle */}
                      <h3 className="mt-4 font-display text-xl font-bold text-white uppercase tracking-wide group-hover:text-[#CCFF00] transition">
                        {ex.name}
                      </h3>
                      <p className="mt-1 text-xs text-white/60 line-clamp-1">
                        {ex.targetMuscles.primary.join(' • ')}
                      </p>
                    </div>

                    {/* Footer Specs */}
                    <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono-tech">
                      <span className="flex items-center gap-1.5 text-white/55 truncate max-w-[58%]">
                        <Dumbbell className="w-3.5 h-3.5 shrink-0 text-white/40" />
                        {ex.setsReps}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-bold group-hover:translate-x-0.5 transition"
                        style={{ color: accent }}
                      >
                        3D LAB
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
