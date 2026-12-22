import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'The Club' },
  { id: 'exercises', label: '3D Exercise Lab' },
  { id: 'programs', label: 'Programs' },
  { id: 'membership', label: 'Membership' },
  { id: 'trainers', label: 'Coaches' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenJoin }) {
  const { customerSession, adminSession } = useGym();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const portalPath = customerSession?.user?.role === 'customer' ? '/customer/dashboard' : '/login';
  const adminPath = adminSession?.user?.role === 'admin' ? '/admin/dashboard' : '/admin/login';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActive(offsets[0].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-3 px-4 sm:px-8' : 'py-5 px-4 sm:px-10'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'px-5 py-2.5 bg-[#090b10]/85 backdrop-blur-2xl border border-white/12 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'px-4 py-2 bg-black/30 backdrop-blur-md border border-white/5'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#CCFF00] text-black flex items-center justify-center font-display font-black text-lg tracking-tighter group-hover:scale-105 transition">
              K
            </div>
            <div className="text-left">
              <div className="font-display font-extrabold tracking-[0.18em] text-sm sm:text-base text-white leading-none">
                KINETIX
              </div>
              <div className="font-mono-tech text-[9px] tracking-[0.25em] text-[#CCFF00]/80 mt-0.5">
                PERFORMANCE LAB
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1">
            {NAV_LINKS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide transition cursor-pointer ${
                    isActive ? 'text-black font-semibold' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#CCFF00]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              to={portalPath}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Customer Portal in New Tab"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#CCFF00]/60 text-white hover:text-[#CCFF00] font-mono-tech text-xs font-bold tracking-wider uppercase transition"
            >
              <User className="w-3.5 h-3.5" />
              {customerSession?.user?.role === 'customer' ? 'PORTAL' : 'MEMBER LOGIN'}
            </Link>

            <Link
              to={adminPath}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Admin Portal in New Tab"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/35 hover:bg-[#FF5500] text-[#ff9366] hover:text-white font-mono-tech text-xs font-bold tracking-wider uppercase transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              ADMIN
            </Link>

            <button
              onClick={() => onOpenJoin('PRO')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold tracking-wider uppercase hover:bg-[#dcff4d] hover:shadow-[0_0_24px_rgba(204,255,0,0.45)] transition cursor-pointer"
            >
              JOIN NOW
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-[#CCFF00]/50 transition cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#050507]/95 backdrop-blur-2xl pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className="flex items-center justify-between py-3.5 border-b border-white/10 text-left font-display text-2xl font-bold uppercase text-white hover:text-[#CCFF00] transition cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-white/40">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={portalPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 rounded-2xl bg-white/[0.06] border border-white/15 text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4 text-[#CCFF00]" />
                  {customerSession?.user?.role === 'customer' ? 'PORTAL' : 'MEMBER LOGIN'}
                </Link>
                <Link
                  to={adminPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 rounded-2xl bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#ff9366] font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  ADMIN LOGIN
                </Link>
              </div>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenJoin('PRO');
                }}
                className="w-full py-4 rounded-2xl bg-[#CCFF00] text-black font-display font-extrabold text-lg uppercase tracking-wider"
              >
                JOIN KINETIX NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
