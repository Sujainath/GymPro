import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

export default function AdminLoginPage() {
  const { loginAdmin } = useGym();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginAdmin(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/admin/dashboard', { replace: true });
  };

  const fillDemoAdmin = () => {
    setEmail('admin@kinetix.fit');
    setPassword('Admin@123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#040406] bg-arch-grid text-white flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#FF5500]/[0.08] blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[460px] h-[460px] rounded-full bg-[#CCFF00]/[0.06] blur-[150px] pointer-events-none" />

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

        <div className="p-7 sm:p-9 rounded-3xl bg-[#0a0c12]/90 backdrop-blur-2xl border border-[#FF5500]/30 shadow-[0_0_80px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#FF5500] text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#FF5500]">
                EXECUTIVE CONSOLE
              </div>
              <h1 className="font-display text-2xl font-extrabold uppercase">
                OWNER / ADMIN LOGIN
              </h1>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#FF5500]/15 border border-[#FF5500]/40 text-xs text-[#ff9366]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kinetix.fit"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/65 border border-white/10 focus:border-[#FF5500] focus:outline-none text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
                Master Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/65 border border-white/10 focus:border-[#FF5500] focus:outline-none text-sm text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF5500] to-[#ff7b33] text-white font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_0_28px_rgba(255,85,0,0.35)] flex items-center justify-center gap-2 transition hover:brightness-110 cursor-pointer"
            >
              AUTHENTICATE ADMIN CONSOLE
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Demo Owner Quick Fill */}
          <div className="mt-5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
            <div className="text-[11px] font-mono-tech text-white/65">
              <div>Admin: <span className="text-white">admin@kinetix.fit</span></div>
              <div>Pass: <span className="text-[#FF5500]">Admin@123</span></div>
            </div>
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/35 text-[#ff8d5c] font-mono-tech text-[11px] font-bold hover:bg-[#FF5500] hover:text-white transition cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              AUTO-FILL
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
