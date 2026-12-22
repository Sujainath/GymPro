import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Crown, Flame, Zap } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';

export default function MembershipSection({ onOpenJoin }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="membership"
      className="relative py-24 sm:py-32 bg-[#050507] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] rounded-full bg-[#CCFF00]/[0.04] blur-[150px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Billing Toggle */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#CCFF00]">
            04 // CLUB MEMBERSHIP TIERS
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
            CHOOSE YOUR{' '}
            <span className="text-[#CCFF00]">ACCESS TIER</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/65">
            Zero lock-in contracts. Every tier includes biometric entry and full 25-exercise 3D
            coaching access.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-mono-tech uppercase transition cursor-pointer ${
                !annual ? 'bg-white text-black font-bold' : 'text-white/65 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-mono-tech uppercase transition cursor-pointer flex items-center gap-2 ${
                annual ? 'bg-[#CCFF00] text-black font-bold' : 'text-white/65 hover:text-white'
              }`}
            >
              Annual
              <span className="px-1.5 py-0.5 rounded bg-black/15 text-[10px]">SAVE 17%</span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards: Basic / Pro / Elite */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const isLime = plan.accent === 'lime';
            const isOrange = plan.accent === 'orange';

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -8 }}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-3xl transition-all duration-300 ${
                  isLime
                    ? 'glass-panel-lime glow-lime lg:-my-3'
                    : isOrange
                    ? 'bg-gradient-to-b from-[#FF5500]/12 via-[#0d0f15] to-[#08090d] border border-[#FF5500]/35 hover:shadow-[0_0_50px_rgba(255,85,0,0.2)]'
                    : 'glass-panel hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold tracking-wider text-white">
                      {plan.name}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase font-bold ${
                        isLime
                          ? 'bg-[#CCFF00] text-black'
                          : isOrange
                          ? 'bg-[#FF5500] text-white'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {isLime && <Zap className="w-3 h-3" />}
                      {isOrange && <Crown className="w-3 h-3" />}
                      {!isLime && !isOrange && <Flame className="w-3 h-3" />}
                      {plan.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-white/60">{plan.tagline}</p>

                  {/* Price */}
                  <div className="mt-7 pb-7 border-b border-white/10 flex items-baseline gap-1.5">
                    <span className="font-display text-5xl font-extrabold text-white">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-mono-tech text-white/50 uppercase">
                      / month {annual && '• billed annually'}
                    </span>
                  </div>

                  {/* Perks */}
                  <ul className="mt-7 space-y-3.5">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3 text-sm text-white/80">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            isLime
                              ? 'bg-[#CCFF00]/20 text-[#CCFF00]'
                              : isOrange
                              ? 'bg-[#FF5500]/20 text-[#FF5500]'
                              : 'bg-white/10 text-white/80'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Join Now CTA */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenJoin(plan.name)}
                  className={`mt-9 w-full py-4 rounded-2xl font-display font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                    isLime
                      ? 'bg-[#CCFF00] text-black hover:bg-[#dcff4d] shadow-[0_0_28px_rgba(204,255,0,0.35)]'
                      : isOrange
                      ? 'bg-[#FF5500] text-white hover:bg-[#ff6d24] shadow-[0_0_28px_rgba(255,85,0,0.35)]'
                      : 'bg-white/10 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  JOIN {plan.name} NOW
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
