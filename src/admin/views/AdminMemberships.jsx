import React, { useState } from 'react';
import { Bell, CheckCircle2, CreditCard, Plus, RefreshCw } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

const NOW_MS = Date.now();

export default function AdminMemberships() {
  const { db, upsertPlan, renewOrAssignMembership, sendNotification } = useGym();

  const [newPlan, setNewPlan] = useState({
    name: '',
    price: 4999,
    durationDays: 30,
    tagline: '',
    color: '#CCFF00',
  });

  const [assignMemberId, setAssignMemberId] = useState(db.members[0]?.id || '');
  const [assignPlanId, setAssignPlanId] = useState(db.plans[1]?.id || '');
  const [customExpiry, setCustomExpiry] = useState('');
  const [toast, setToast] = useState('');

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleCreatePlan = (e) => {
    e.preventDefault();
    upsertPlan({
      ...newPlan,
      price: Number(newPlan.price),
      durationDays: Number(newPlan.durationDays),
      features: ['Full Floor Access', '25-Exercise 3D Lab'],
    });
    setNewPlan({ name: '', price: 4999, durationDays: 30, tagline: '', color: '#CCFF00' });
    flash('Membership plan saved.');
  };

  const handleAssign = (e) => {
    e.preventDefault();
    if (!assignMemberId || !assignPlanId) return;
    renewOrAssignMembership(assignMemberId, assignPlanId, customExpiry || null, 'Admin Desk');
    setCustomExpiry('');
    flash('Membership renewed & synced to customer portal!');
  };

  const flaggedMembers = db.members.filter((m) => {
    const days = (new Date(m.planExpiryDate).getTime() - NOW_MS) / (1000 * 60 * 60 * 24);
    return m.status === 'Expired' || days <= 14;
  });

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3.5 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-xs font-mono-tech text-[#CCFF00] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {db.plans.map((p) => (
          <div key={p.id} className="p-5 rounded-2xl glass-panel flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-extrabold uppercase">{p.name}</span>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: p.color || '#CCFF00' }}
                />
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold text-white">
                ₹{p.price.toLocaleString('en-IN')}
                <span className="text-xs font-mono-tech text-white/50"> / {p.durationDays}d</span>
              </div>
              <p className="mt-1.5 text-xs text-white/60">{p.tagline}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-mono-tech text-white/55">
              {db.members.filter((m) => m.planId === p.id).length} Active/Assigned Members
            </div>
          </div>
        ))}
      </div>

      {/* Assign / Renew + Create Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleAssign} className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <RefreshCw className="w-4 h-4" /> ASSIGN / RENEW MEMBER PLAN & EXPIRY
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                Select Member
              </label>
              <select
                value={assignMemberId}
                onChange={(e) => setAssignMemberId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
              >
                {db.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.status})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                Select Plan
              </label>
              <select
                value={assignPlanId}
                onChange={(e) => setAssignPlanId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
              >
                {db.plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ₹{p.price.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
              Custom Expiry Date (Optional — defaults to plan duration)
            </label>
            <input
              type="date"
              value={customExpiry}
              onChange={(e) => setCustomExpiry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            ASSIGN PLAN & SYNC EXPIRY
          </button>
        </form>

        <form onSubmit={handleCreatePlan} className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#FF5500]">
            <CreditCard className="w-4 h-4" /> CREATE NEW MEMBERSHIP TIER
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              placeholder="Plan Name (e.g. Titanium)"
              value={newPlan.name}
              onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
              className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <input
              required
              type="number"
              placeholder="Price (₹)"
              value={newPlan.price}
              onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
              className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <input
              required
              type="number"
              placeholder="Duration (Days)"
              value={newPlan.durationDays}
              onChange={(e) => setNewPlan({ ...newPlan, durationDays: e.target.value })}
              className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
          </div>
          <input
            required
            placeholder="Short Tagline"
            value={newPlan.tagline}
            onChange={(e) => setNewPlan({ ...newPlan, tagline: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-white/10 hover:bg-[#FF5500] text-white font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> CREATE PLAN
          </button>
        </form>
      </div>

      {/* Auto-Detected Expired & Upcoming Expirations */}
      <div className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="font-mono-tech text-xs uppercase text-[#FF5500]">
          EXPIRED & UPCOMING EXPIRATIONS WATCHLIST ({flaggedMembers.length})
        </div>
        <div className="space-y-3">
          {flaggedMembers.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="font-semibold text-white">{m.name}</div>
                <div className="text-xs font-mono-tech text-white/55">
                  Expiry: {m.planExpiryDate} • Status: {m.status}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sendNotification({
                      targetMemberId: m.id,
                      type: 'expiry',
                      title: 'Membership Renewal Alert',
                      message: `Hi ${m.name}, your membership expires on ${m.planExpiryDate}. Renew inside My Membership.`,
                    });
                    flash(`Reminder sent to ${m.name}`);
                  }}
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-mono-tech hover:border-[#CCFF00] flex items-center gap-1.5 cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-[#FF5500]" /> SEND REMINDER
                </button>
                <button
                  onClick={() => {
                    renewOrAssignMembership(m.id, m.planId);
                    flash(`${m.name} renewed!`);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
                >
                  QUICK RENEW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
