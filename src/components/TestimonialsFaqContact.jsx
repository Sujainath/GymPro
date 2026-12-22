import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
  Star,
} from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/gymData';
import { useGym } from '../context/gymStoreUtils';

const CURRENT_YEAR = new Date().getFullYear();

export default function TestimonialsFaqContact() {
  const { submitWebsiteLead } = useGym();
  const [openFaq, setOpenFaq] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    goal: 'Hypertrophy & Aesthetics',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    submitWebsiteLead({
      name: formData.name,
      mobile: formData.email,
      protocolOrPlan: `Club Tour: ${formData.goal}`,
    });
    setFormSent(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', goal: 'Hypertrophy & Aesthetics', message: '' });
    }, 300);
  };

  return (
    <>
      {/* ==================== CUSTOMER TESTIMONIALS ==================== */}
      <section className="relative py-24 sm:py-28 bg-[#08090e] border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#CCFF00]">
              08 // MEMBER VOICES
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">
              TRUSTED BY <span className="text-[#CCFF00]">DRIVEN ATHLETES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="p-7 rounded-3xl glass-panel flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#CCFF00] text-[#CCFF00]" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-white/15" />
                  </div>
                  <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-display text-lg font-bold text-white uppercase">
                    {item.name}
                  </div>
                  <div className="text-xs font-mono-tech text-[#CCFF00]/85 mt-0.5">{item.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQ & CONTACT US ==================== */}
      <section id="contact" className="relative py-24 sm:py-32 bg-[#050507] border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Interactive FAQ Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#FF5500]">
                09 // FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                CLUB INTELLIGENCE & FAQ
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition ${
                      open
                        ? 'bg-white/[0.04] border-[#CCFF00]/40'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-sm sm:text-base text-white">{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#CCFF00] transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 text-sm text-white/65 leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Contact & Private Tour Form */}
          <div className="lg:col-span-6">
            <div className="p-7 sm:p-9 rounded-3xl glass-panel border-white/15">
              <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#CCFF00]">
                10 // CONTACT & PRIVATE CLUB TOUR
              </div>
              <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-white">
                BOOK YOUR LAB VISIT
              </h3>
              <p className="mt-2 text-sm text-white/60">
                Schedule a private floor walkthrough, complimentary InBody 970 scan, or custom
                coaching consultation.
              </p>

              {formSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 p-6 rounded-2xl bg-[#CCFF00]/10 border border-[#CCFF00]/40 text-center space-y-3"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#CCFF00] mx-auto" />
                  <h4 className="font-display text-xl font-bold text-white uppercase">
                    Tour Request Confirmed
                  </h4>
                  <p className="text-sm text-white/75">
                    Our Member Concierge team will reach out within 2 hours with your biometric day
                    pass & lab schedule.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="px-4 py-2 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Mercer"
                        className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                      Primary Training Focus
                    </label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/75 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                    >
                      <option>Hypertrophy & Aesthetics</option>
                      <option>Maximal Strength & Powerlifting</option>
                      <option>Metabolic Conditioning & Fat Loss</option>
                      <option>Private 1-on-1 Coaching & Recovery</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                      Message / Preferred Visit Time
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Looking to tour the Manhattan Flagship this Thursday evening..."
                      className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#dcff4d] shadow-[0_0_25px_rgba(204,255,0,0.3)] flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    REQUEST PRIVATE PASS & TOUR
                  </button>
                </form>
              )}

              <div className="mt-7 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-white/60">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>450 Hudson Blvd, NYC</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>+1 (212) 555-0194</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>concierge@kinetix.fit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-12 bg-[#040406] text-white/55">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#CCFF00] text-black font-display font-black flex items-center justify-center">
              K
            </div>
            <div>
              <div className="font-display font-bold tracking-[0.18em] text-sm text-white">
                KINETIX PERFORMANCE LAB
              </div>
              <div className="text-[11px] font-mono-tech text-white/40">
                NYC • LONDON • TOKYO • DUBAI
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono-tech uppercase">
            <a href="#about" className="hover:text-[#CCFF00] transition">
              The Club
            </a>
            <a href="#exercises" className="hover:text-[#CCFF00] transition">
              25 Exercise 3D Lab
            </a>
            <a href="#membership" className="hover:text-[#CCFF00] transition">
              Membership
            </a>
            <a href="#contact" className="hover:text-[#CCFF00] transition">
              Contact
            </a>
            <Link
              to="/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#CCFF00] hover:underline transition"
            >
              Member Login
            </Link>
            <Link
              to="/admin/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF5500] hover:underline transition"
            >
              Admin Login
            </Link>
          </div>

          <div className="text-xs font-mono-tech text-white/35">
            © {CURRENT_YEAR} KINETIX ATHLETICS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </>
  );
}
