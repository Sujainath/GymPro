import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Dumbbell, Flame, Play, Sparkles, Zap } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';
import { HERO_STATS } from '../data/gymData';

function AnimatedCounter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1600;
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-numeric tabular-nums">
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function HeroSection({ onOpenJoin }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const scrollToWorkouts = () => {
    document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#050507] pt-24 sm:pt-28 pb-8 sm:pb-10"
    >
      {/* Parallax Background Hero Photo */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/hero-gym.jpg"
          alt="KINETIX Luxury Performance Gym"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/70" />
      </motion.div>

      {/* Ambient 3D Three.js Kinetic Canvas */}
      <Hero3DCanvas />

      {/* Floating Decorative Fitness Icons */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:flex absolute top-36 right-12 z-20 p-3.5 rounded-2xl glass-panel border-[#CCFF00]/25"
      >
        <Dumbbell className="w-6 h-6 text-[#CCFF00]" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="hidden md:flex absolute bottom-44 right-24 z-20 p-3.5 rounded-2xl glass-panel border-[#FF5500]/30"
      >
        <Flame className="w-6 h-6 text-[#FF5500]" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-8 my-auto pt-4 sm:pt-8 pb-8 sm:pb-12"
      >
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 mb-5 sm:mb-6 max-w-full"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#CCFF00] shrink-0" />
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.22em] text-white/85 truncate">
            LUXURY ATHLETIC CLUB & 3D BIOMECHANICS LAB
          </span>
        </motion.div>

        {/* Oversized Split-Line Reveal Heading */}
        <div className="max-w-4xl">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.5rem] sm:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-tight leading-[0.95] text-white"
            >
              BUILD YOUR
            </motion.h1>
          </div>
          <div className="overflow-hidden mt-1">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.5rem] sm:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-tight leading-[0.95] text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#e2ff66] to-[#FF5500]"
            >
              STRONGER SELF.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-lg text-white/75 leading-relaxed font-light"
          >
            Calibrated obsidian iron, real-time 3D anatomical biomechanics coaching, and contrast
            thermal recovery—engineered to transform raw effort into measurable physique and
            strength dominance.
          </motion.p>

          {/* Animated CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenJoin('PRO')}
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#CCFF00] text-black font-display font-extrabold text-sm sm:text-base tracking-wider uppercase glow-lime cursor-pointer overflow-hidden"
            >
              <span className="relative z-10">JOIN NOW</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToWorkouts}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl glass-panel border-white/20 hover:border-[#CCFF00]/60 text-white font-display font-bold text-sm sm:text-base tracking-wider uppercase transition cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#CCFF00] fill-[#CCFF00]" />
              EXPLORE WORKOUTS
            </motion.button>
          </motion.div>
        </div>

        {/* Animated Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.95 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 rounded-2xl glass-panel hover:border-[#CCFF00]/35 transition group"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                  0{idx + 1} // METRIC
                </span>
                <Zap className="w-3.5 h-3.5 text-[#CCFF00] opacity-60 group-hover:opacity-100 transition" />
              </div>
              <div className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-[#CCFF00]">
                {stat.label}
              </div>
              <div className="text-[11px] text-white/50 mt-0.5">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Infinite Marquee Brand Ticker */}
      <div className="relative z-20 border-y border-white/10 bg-black/50 backdrop-blur-md py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 px-4 font-mono-tech text-xs uppercase tracking-[0.25em] text-white/60">
              <span className="text-[#CCFF00] font-bold">25+ 3D EXERCISE KINEMATICS</span>
              <span>•</span>
              <span>CALIBRATED ELEIKO IRON</span>
              <span>•</span>
              <span className="text-[#FF5500] font-bold">COLD PLUNGE & INFRARED SAUNA</span>
              <span>•</span>
              <span>VELOCITY-BASED TRACKING</span>
              <span>•</span>
              <span>24/7 BIOMETRIC CLUB ACCESS</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
