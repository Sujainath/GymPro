import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Flame } from 'lucide-react';
import { WORKOUT_PROGRAMS } from '../data/gymData';

export default function ProgramsSection({ onSelectProgram }) {
  return (
    <section
      id="programs"
      className="relative py-24 sm:py-32 bg-[#08090e] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#FF5500]">
              03 // PERIODIZED WORKOUT PROGRAMS
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              ENGINEERED TRAINING{' '}
              <span className="text-white/45">PROTOCOLS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/65 leading-relaxed">
            Every KINETIX program integrates structured progressive overload, tempo control, and
            biomechanical recovery windows.
          </p>
        </div>

        <div className="space-y-8">
          {WORKOUT_PROGRAMS.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-panel hover:border-white/25 transition"
            >
              {/* Image Side (Alternating order on desktop for visual variety) */}
              <div
                className={`lg:col-span-6 relative h-72 sm:h-80 lg:h-auto overflow-hidden ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#08090e]/85" />
                <div className="absolute top-5 left-5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-[11px] uppercase tracking-wider text-white">
                  PROGRAM 0{idx + 1}
                </div>
              </div>

              {/* Content Side */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech">
                    <span className="inline-flex items-center gap-1.5 text-white/75">
                      <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" />
                      {prog.duration}
                    </span>
                    <span className="text-white/25">•</span>
                    <span className="inline-flex items-center gap-1.5 text-[#FF5500]">
                      <Flame className="w-3.5 h-3.5" />
                      {prog.level}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold uppercase text-white tracking-tight">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-base font-medium" style={{ color: prog.accent }}>
                    {prog.focus}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-sm text-white/75">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${prog.accent}22`, color: prog.accent }}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectProgram(prog.title)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono-tech text-xs font-bold uppercase tracking-wider text-black transition hover:scale-[1.03] cursor-pointer"
                    style={{ backgroundColor: prog.accent }}
                  >
                    START THIS PROTOCOL
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="text-xs font-mono-tech uppercase text-white/55 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    View Included 3D Movements
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
