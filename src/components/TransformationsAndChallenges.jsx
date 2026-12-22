import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MoveHorizontal, Trophy, Users } from 'lucide-react';
import { FITNESS_CHALLENGES, TRANSFORMATIONS } from '../data/gymData';

export default function TransformationsAndChallenges() {
  const [sliderPos, setSliderPos] = useState(54);
  const [joinedChallenges, setJoinedChallenges] = useState([]);

  const toggleChallenge = (id) => {
    setJoinedChallenges((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const t = TRANSFORMATIONS[0];

  return (
    <section
      id="transformations"
      className="relative py-24 sm:py-32 bg-[#050507] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-24">
        {/* ==================== TRANSFORMATION GALLERY ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#CCFF00]">
              06 // VERIFIED TRANSFORMATION GALLERY
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.02] text-white">
              REAL METRICS.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#FF5500]">
                16 WEEKS.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Drag the interactive comparison slider to inspect how structured biomechanics,
              progressive overload, and recovery protocols reshape physique density and posture.
            </p>

            <div className="p-5 rounded-2xl glass-panel space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-white">{t.member}</span>
                <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30">
                  {t.program}
                </span>
              </div>
              <div className="font-mono-tech text-xs text-[#FF5500]">{t.stats}</div>
              <p className="text-sm text-white/70 italic">"{t.quote}"</p>
            </div>
          </div>

          {/* Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-7">
            <div className="relative h-[340px] sm:h-[500px] w-full rounded-3xl overflow-hidden border border-white/15 select-none shadow-2xl touch-pan-y">
              <img
                src={t.afterImg}
                alt="After 16 weeks at KINETIX"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={t.beforeImg}
                  alt="Day 1 baseline physique"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur border border-white/15 font-mono-tech text-[11px] uppercase text-white/80">
                DAY 01 • BASELINE
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#CCFF00] font-mono-tech text-[11px] font-bold uppercase text-black">
                WEEK 16 • SCULPTED
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#CCFF00] shadow-[0_0_20px_#CCFF00] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#CCFF00] text-black flex items-center justify-center shadow-xl">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Drag to compare before and after transformation"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>
        </div>

        {/* ==================== FITNESS CHALLENGES ==================== */}
        <div id="challenges">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#FF5500]">
                07 // COMMUNITY FITNESS CHALLENGES
              </div>
              <h3 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase text-white">
                PROVE YOUR{' '}
                <span className="text-[#CCFF00]">CONSISTENCY</span>
              </h3>
            </div>
            <p className="text-sm text-white/60 max-w-md">
              Compete on monthly club leaderboards to unlock exclusive KINETIX recovery suites and
              member upgrades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FITNESS_CHALLENGES.map((ch, idx) => {
              const joined = joinedChallenges.includes(ch.id);
              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="p-6 rounded-3xl glass-panel hover:border-[#FF5500]/45 transition flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#FF5500]/15 text-[#FF5500] border border-[#FF5500]/30 font-bold uppercase">
                        {ch.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-white/55">
                        <Users className="w-3.5 h-3.5" />
                        {ch.participants}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-2xl font-bold uppercase text-white">
                      {ch.title}
                    </h4>
                    <p className="mt-2 text-sm text-white/65 leading-relaxed">{ch.target}</p>

                    <div className="mt-5 p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5 text-xs text-white/80">
                      <Trophy className="w-4 h-4 text-[#CCFF00] shrink-0" />
                      <span>
                        <strong className="text-[#CCFF00]">Reward:</strong> {ch.reward}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-[11px] font-mono-tech text-white/50">
                      <span>CLUB COMPLETION</span>
                      <span className="text-white">{ch.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${ch.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#CCFF00] to-[#FF5500]"
                      />
                    </div>

                    <button
                      onClick={() => toggleChallenge(ch.id)}
                      className={`w-full py-3 rounded-xl font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                        joined
                          ? 'bg-[#CCFF00] text-black'
                          : 'bg-white/[0.06] text-white border border-white/12 hover:border-[#CCFF00]'
                      }`}
                    >
                      {joined ? (
                        <>
                          <Check className="w-4 h-4" /> ENROLLED IN CHALLENGE
                        </>
                      ) : (
                        'JOIN CHALLENGE'
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
