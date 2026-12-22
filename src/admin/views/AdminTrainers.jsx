import React, { useState } from 'react';
import { CheckCircle2, Plus, UserCog } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

export default function AdminTrainers() {
  const { db, upsertTrainer, updateMemberProfile } = useGym();
  const [form, setForm] = useState({
    name: '',
    role: 'Strength & Conditioning Coach',
    specialty: '',
    experience: '6 Years • CSCS',
    email: '',
    phone: '+91 98',
    available: true,
  });
  const [assignMemberId, setAssignMemberId] = useState(db.members[0]?.id || '');
  const [assignTrainerId, setAssignTrainerId] = useState(db.trainers[0]?.id || '');
  const [toast, setToast] = useState('');

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    upsertTrainer(form);
    setForm({
      name: '',
      role: 'Strength & Conditioning Coach',
      specialty: '',
      experience: '6 Years • CSCS',
      email: '',
      phone: '+91 98',
      available: true,
    });
    flash('Coach profile added.');
  };

  const handleAssign = (e) => {
    e.preventDefault();
    updateMemberProfile(assignMemberId, { trainerId: assignTrainerId });
    flash('Coach assigned & synced to member portal.');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3.5 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-xs font-mono-tech text-[#CCFF00] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* Trainer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {db.trainers.map((t) => {
          const clientCount = db.members.filter((m) => m.trainerId === t.id).length;
          return (
            <div key={t.id} className="p-5 rounded-3xl glass-panel flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-2xl object-cover object-top border border-white/15"
                />
                <div>
                  <h3 className="font-display text-xl font-bold uppercase">{t.name}</h3>
                  <div className="text-xs text-[#FF5500]">{t.role}</div>
                  <div className="text-[11px] font-mono-tech text-white/50 mt-0.5">
                    {clientCount} Assigned Clients
                  </div>
                </div>
              </div>

              <div className="text-xs text-white/70 space-y-1">
                <div>Specialty: {t.specialty}</div>
                <div className="font-mono-tech text-[11px] text-white/50">{t.email}</div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span
                  className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                    t.available
                      ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                      : 'bg-[#FF5500]/20 text-[#FF5500]'
                  }`}
                >
                  {t.available ? 'AVAILABLE' : 'FULLY BOOKED'}
                </span>
                <button
                  onClick={() => upsertTrainer({ ...t, available: !t.available })}
                  className="text-xs font-mono-tech text-white/65 hover:text-white underline cursor-pointer"
                >
                  Toggle Availability
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assign Coach + Add Coach */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleAssign} className="lg:col-span-5 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <UserCog className="w-4 h-4" /> ASSIGN COACH TO MEMBER
          </div>
          <select
            value={assignMemberId}
            onChange={(e) => setAssignMemberId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
          >
            {db.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            value={assignTrainerId}
            onChange={(e) => setAssignTrainerId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
          >
            {db.trainers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.specialty})
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            ASSIGN TRAINER
          </button>
        </form>

        <form onSubmit={handleAdd} className="lg:col-span-7 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#FF5500]">
            <Plus className="w-4 h-4" /> ADD NEW TRAINER PROFILE
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Trainer Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <input
              required
              placeholder="Specialty (e.g. Olympic Lifting)"
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Coach Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-[#FF5500] text-white font-mono-tech text-xs font-bold uppercase transition cursor-pointer"
          >
            SAVE COACH PROFILE
          </button>
        </form>
      </div>
    </div>
  );
}
