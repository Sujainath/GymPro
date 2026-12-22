import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Lock, Mail, Sparkles, UserCheck } from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

export function CustomerLoginPage() {
  const { loginCustomer } = useGym();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginCustomer(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/customer/dashboard', { replace: true });
  };

  const fillDemo = () => {
    setEmail('arjun@kinetix.fit');
    setPassword('Member@123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#050507] bg-arch-grid text-white flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#CCFF00]/[0.07] blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[460px] h-[460px] rounded-full bg-[#FF5500]/[0.06] blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-white/60 hover:text-[#CCFF00] transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Main Website
        </Link>

        <div className="p-7 sm:p-9 rounded-3xl glass-panel border-white/15 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#CCFF00] text-black font-display font-black text-xl flex items-center justify-center">
              K
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#CCFF00]">
                MEMBER PORTAL
              </div>
              <h1 className="font-display text-2xl font-extrabold uppercase">ATHLETE SIGN IN</h1>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#FF5500]/15 border border-[#FF5500]/40 text-xs text-[#ff8d5c]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                Member Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="arjun@kinetix.fit"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#dcff4d] shadow-[0_0_25px_rgba(204,255,0,0.3)] flex items-center justify-center gap-2 transition cursor-pointer"
            >
              ACCESS MEMBER DASHBOARD
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Demo Account Quick Fill */}
          <div className="mt-5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
            <div className="text-[11px] font-mono-tech text-white/65">
              <div>Demo: <span className="text-white">arjun@kinetix.fit</span></div>
              <div>Pass: <span className="text-[#CCFF00]">Member@123</span></div>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#CCFF00]/15 border border-[#CCFF00]/35 text-[#CCFF00] font-mono-tech text-[11px] font-bold hover:bg-[#CCFF00] hover:text-black transition cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5" />
              AUTO-FILL
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
            <span>New to KINETIX?</span>
            <Link to="/register" className="font-mono-tech text-[#CCFF00] hover:underline uppercase">
              Create Member Account →
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function CustomerRegisterPage() {
  const { db, registerCustomer } = useGym();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    age: 26,
    heightCm: 175,
    weightKg: 72,
    goal: 'Lean Muscle Hypertrophy',
    planId: db.plans[1]?.id || 'plan-pro',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = registerCustomer(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/customer/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#050507] bg-arch-grid text-white flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#CCFF00]/[0.06] blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-xl"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-white/60 hover:text-[#CCFF00] transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Main Website
        </Link>

        <div className="p-7 sm:p-9 rounded-3xl glass-panel border-white/15 shadow-2xl">
          <div className="flex items-center gap-2 text-[#CCFF00] font-mono-tech text-[11px] uppercase tracking-[0.22em]">
            <Sparkles className="w-3.5 h-3.5" /> MEMBER REGISTRATION
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold uppercase">
            JOIN KINETIX PERFORMANCE LAB
          </h1>

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-[#FF5500]/15 border border-[#FF5500]/40 text-xs text-[#ff8d5c]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Full Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Riya Kapoor"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Phone Number
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98200 11223"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="riya@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  min={16}
                  max={85}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Fitness Goal
                </label>
                <select
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                >
                  <option>Lean Muscle Hypertrophy</option>
                  <option>Fat Loss & Conditioning</option>
                  <option>Powerlifting & Maximal Strength</option>
                  <option>Mobility & Core Longevity</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Select Plan (INR)
                </label>
                <select
                  value={form.planId}
                  onChange={(e) => setForm({ ...form, planId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
                >
                  {db.plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{p.price.toLocaleString('en-IN')} / {p.durationDays}d
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer"
            >
              COMPLETE REGISTRATION & ENTER PORTAL
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
            <span>Already a member?</span>
            <Link to="/login" className="font-mono-tech text-[#CCFF00] hover:underline uppercase">
              Sign In Here →
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
