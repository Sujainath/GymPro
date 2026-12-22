import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, ThermometerSnowflake, Cpu } from 'lucide-react';
import { ABOUT_FEATURES } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Shield, ThermometerSnowflake, Cpu];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-pillar', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-pillars-grid',
          start: 'top 82%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#07080c] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="absolute -top-40 -left-40 w-[460px] h-[460px] rounded-full bg-[#CCFF00]/[0.05] blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Architectural Club Image with Floating Telemetry Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative group"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/images/about-club.jpg"
                alt="KINETIX Architectural Gym Floor"
                className="w-full h-[420px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent" />

              {/* Bottom Club Telemetry Overlay */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl glass-panel flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#CCFF00]">
                    FLAGSHIP ENVIRONMENT
                  </div>
                  <div className="font-display text-lg font-bold text-white mt-0.5">
                    32,000 SQ FT OBSIDIAN SANCTUARY
                  </div>
                </div>
                <div className="flex items-center gap-4 font-mono-tech text-xs">
                  <div>
                    <div className="text-white/45 text-[10px]">AIR</div>
                    <div className="text-white font-bold">HEPA-14</div>
                  </div>
                  <div>
                    <div className="text-white/45 text-[10px]">PLUNGE</div>
                    <div className="text-[#CCFF00] font-bold">39°F</div>
                  </div>
                  <div>
                    <div className="text-white/45 text-[10px]">SAUNA</div>
                    <div className="text-[#FF5500] font-bold">175°F</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Manifesto & Staggered Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#CCFF00]">
                01 // ABOUT OUR GYM
              </div>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.02] text-white">
                NOT A FITNESS CHAIN.{' '}
                <span className="text-white/45">A PRECISION PERFORMANCE LAB.</span>
              </h2>
              <p className="mt-4 text-base text-white/70 leading-relaxed">
                Designed for athletes, executives, and dedicated lifters who refuse compromise.
                KINETIX fuses competition-grade dark obsidian equipment with real-time 3D movement
                science and spa-caliber recovery architecture.
              </p>
            </motion.div>

            <div className="about-pillars-grid space-y-4">
              {ABOUT_FEATURES.map((feat, idx) => {
                const Icon = ICONS[idx];
                return (
                  <div
                    key={feat.code}
                    className="about-pillar p-5 rounded-2xl glass-panel hover:border-[#CCFF00]/40 transition flex items-start gap-4"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech text-xs text-white/40">{feat.code}</span>
                        <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">
                          {feat.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm text-white/65 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
