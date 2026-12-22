import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Save, User } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

const AVATAR_PRESETS = [
  '/images/transform-after.jpg',
  '/images/transform-before.jpg',
  '/images/trainer-1.jpg',
  '/images/trainer-2.jpg',
  '/images/trainer-3.jpg',
];

export default function CustomerProfile() {
  const { currentCustomer, updateMemberProfile } = useGym();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: currentCustomer?.name || '',
    phone: currentCustomer?.phone || '',
    age: currentCustomer?.age || 25,
    heightCm: currentCustomer?.heightCm || 175,
    weightKg: currentCustomer?.weightKg || 72,
    goal: currentCustomer?.goal || 'Lean Muscle Hypertrophy',
    emergencyContact: currentCustomer?.emergencyContact || '',
    avatar: currentCustomer?.avatar || AVATAR_PRESETS[0],
  });

  if (!currentCustomer) return null;

  const handleSave = (e) => {
    e.preventDefault();
    updateMemberProfile(currentCustomer.id, {
      ...form,
      age: Number(form.age),
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="p-6 sm:p-8 rounded-3xl glass-panel flex flex-col sm:flex-row items-center gap-6">
        <img
          src={form.avatar}
          alt={form.name}
          className="w-24 h-24 rounded-3xl object-cover border-2 border-[#CCFF00]/60 shadow-lg"
        />
        <div className="flex-1 text-center sm:text-left">
          <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
            PROFILE PHOTO & IDENTITY
          </div>
          <h2 className="font-display text-2xl font-extrabold uppercase mt-1">{form.name}</h2>
          <p className="text-xs text-white/55">{currentCustomer.email}</p>

          <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
            {AVATAR_PRESETS.map((url, i) => (
              <button
                key={url}
                type="button"
                onClick={() => setForm({ ...form, avatar: url })}
                className={`w-9 h-9 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                  form.avatar === url ? 'border-[#CCFF00] scale-110' : 'border-white/15 opacity-60 hover:opacity-100'
                }`}
                title={`Select Avatar ${i + 1}`}
              >
                <img src={url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-3xl glass-panel space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <User className="w-4 h-4" /> PERSONAL BIOMETRIC & CONTACT DETAILS
          </div>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#CCFF00]"
            >
              <CheckCircle2 className="w-4 h-4" /> SYNCED TO CLUB SYSTEM
            </motion.span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Full Name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Phone Number
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Age (Years)
            </label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Height (cm)
            </label>
            <input
              type="number"
              value={form.heightCm}
              onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={form.weightKg}
              onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Fitness Goal
            </label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            >
              <option>Lean Muscle Hypertrophy</option>
              <option>Fat Loss & Conditioning</option>
              <option>Powerlifting & Maximal Strength</option>
              <option>Mobility & Core Longevity</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
              Emergency Contact
            </label>
            <input
              value={form.emergencyContact}
              onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
              placeholder="Name & Phone Number"
              className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer"
        >
          <Save className="w-4 h-4" />
          SAVE PROFILE CHANGES
        </button>
      </form>
    </div>
  );
}
