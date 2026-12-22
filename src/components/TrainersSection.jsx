import React from 'react';
import { motion } from 'framer-motion';
import { Award, CalendarCheck, Sparkles } from 'lucide-react';
import { TRAINERS } from '../data/gymData';

export default function TrainersSection({ onBookTrainer }) {
  return (
    <section
      id="trainers"
      className="relative py-24 sm:py-32 bg-[#07080d] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#CCFF00]">
              05 // ELITE COACHING FACULTY
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              PERSONAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-white">
                TRAINERS
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/65 leading-relaxed">
            Certified biomechanics directors, strength coaches, and metabolic conditioning leads
            dedicated to measurable progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group relative rounded-3xl overflow-hidden glass-panel hover:border-[#CCFF00]/45 transition flex flex-col justify-between"
            >
              {/* Portrait */}
              <div className="relative h-96 overflow-hidden bg-[#0c0d12]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/20 to-transparent" />

                {/* Floating Metric Pill */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] uppercase text-[#CCFF00]">
                  <Award className="w-3 h-3" />
                  {trainer.metrics}
                </div>

                {/* Name Overlay */}
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#FF5500]">
                    {trainer.experience}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-white">
                    {trainer.name}
                  </h3>
                  <div className="text-xs text-white/75">{trainer.role}</div>
                </div>
              </div>

              {/* Bio & CTA */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase text-[#CCFF00]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {trainer.specialty}
                  </div>
                  <p className="mt-2.5 text-sm text-white/65 leading-relaxed">{trainer.bio}</p>
                </div>

                <button
                  onClick={() => onBookTrainer(`1-on-1 Session with ${trainer.name}`)}
                  className="w-full py-3 rounded-xl bg-white/[0.06] hover:bg-[#CCFF00] text-white hover:text-black border border-white/12 hover:border-[#CCFF00] font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  BOOK COACH ASSESSMENT
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
