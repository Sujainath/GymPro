import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Edit2,
  Eye,
  PhoneCall,
  Plus,
  Search,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
  X,
} from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

export default function AdminMembers() {
  const {
    db,
    addMember,
    updateMemberProfile,
    deleteMember,
    renewOrAssignMembership,
    assignWorkoutToMember,
    updateLeadStatus,
  } = useGym();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | 'view'
  const [activeMember, setActiveMember] = useState(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: 27,
    heightCm: 176,
    weightKg: 74,
    goal: 'Lean Muscle Hypertrophy',
    planId: db.plans[1]?.id || 'plan-pro',
    trainerId: db.trainers[0]?.id || '',
    workoutPlanId: db.workoutPlans[0]?.id || '',
    planExpiryDate: '',
    status: 'Active',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.members.filter((m) => {
      const okStatus = statusFilter === 'All' || m.status === statusFilter;
      const okQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.phone || '').toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [db.members, query, statusFilter]);

  const openAdd = () => {
    setForm({
      name: '',
      email: '',
      phone: '+91 98',
      age: 26,
      heightCm: 175,
      weightKg: 74,
      goal: 'Lean Muscle Hypertrophy',
      planId: db.plans[1]?.id || 'plan-pro',
      trainerId: db.trainers[0]?.id || '',
      workoutPlanId: db.workoutPlans[0]?.id || '',
      planExpiryDate: '',
      status: 'Active',
    });
    setModalMode('add');
  };

  const openEdit = (m) => {
    setActiveMember(m);
    setForm({
      name: m.name,
      email: m.email,
      phone: m.phone || '',
      age: m.age || 26,
      heightCm: m.heightCm || 175,
      weightKg: m.weightKg || 74,
      goal: m.goal || 'Lean Muscle Hypertrophy',
      planId: m.planId || 'plan-pro',
      trainerId: m.trainerId || '',
      workoutPlanId: m.workoutPlanId || '',
      planExpiryDate: m.planExpiryDate || '',
      status: m.status || 'Active',
    });
    setModalMode('edit');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      addMember(form);
    } else if (modalMode === 'edit' && activeMember) {
      updateMemberProfile(activeMember.id, {
        name: form.name,
        phone: form.phone,
        age: Number(form.age),
        heightCm: Number(form.heightCm),
        weightKg: Number(form.weightKg),
        goal: form.goal,
        trainerId: form.trainerId,
        planExpiryDate: form.planExpiryDate,
        status: form.status,
      });
      if (form.planId !== activeMember.planId) {
        renewOrAssignMembership(activeMember.id, form.planId, form.planExpiryDate || null);
      }
      if (form.workoutPlanId && form.workoutPlanId !== activeMember.workoutPlanId) {
        assignWorkoutToMember(activeMember.id, form.workoutPlanId);
      }
    }
    setModalMode(null);
  };

  const openConvertLead = (lead) => {
    setForm({
      name: lead.name,
      email: `${lead.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@kinetix.fit`,
      phone: lead.mobile,
      age: 26,
      heightCm: 175,
      weightKg: 74,
      goal: lead.protocolOrPlan || 'Lean Muscle Hypertrophy',
      planId: db.plans[1]?.id || 'plan-pro',
      trainerId: db.trainers[0]?.id || '',
      workoutPlanId: db.workoutPlans[0]?.id || '',
      planExpiryDate: '',
      status: 'Active',
    });
    updateLeadStatus(lead.id, 'Converted');
    setModalMode('add');
  };

  return (
    <div className="space-y-6">
      {/* Website Protocol Enquiries Queue */}
      {(db.websiteLeads || []).length > 0 && (
        <div className="p-5 rounded-3xl glass-panel-lime space-y-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <PhoneCall className="w-4 h-4" />
            INCOMING WEBSITE PROTOCOL ENQUIRIES ({(db.websiteLeads || []).length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {(db.websiteLeads || []).map((lead) => (
              <div
                key={lead.id}
                className="p-4 rounded-2xl bg-black/50 border border-white/10 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech">
                    <span className="text-[#CCFF00] font-bold">{lead.protocolOrPlan}</span>
                    <span className="text-white/45">{lead.createdAt}</span>
                  </div>
                  <div className="mt-1 font-semibold text-white">{lead.name}</div>
                  <div className="text-xs font-mono-tech text-white/75">{lead.mobile}</div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="text-[10px] font-mono-tech uppercase text-white/55">
                    {lead.status}
                  </span>
                  <div className="flex items-center gap-2">
                    {lead.status === 'New' && (
                      <button
                        onClick={() => updateLeadStatus(lead.id, 'Contacted')}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-[10px] font-mono-tech hover:border-[#CCFF00] cursor-pointer"
                      >
                        CONTACTED
                      </button>
                    )}
                    <button
                      onClick={() => openConvertLead(lead)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#CCFF00] text-black text-[10px] font-mono-tech font-bold uppercase cursor-pointer"
                    >
                      <UserPlus className="w-3 h-3" /> CONVERT
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="p-4 sm:p-5 rounded-2xl glass-panel flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members by name, email, or phone..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Active', 'Expired', 'Deactivated'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border ${
                statusFilter === st
                  ? 'bg-[#CCFF00] text-black border-[#CCFF00] font-bold'
                  : 'bg-white/[0.03] text-white/65 border-white/10'
              }`}
            >
              {st}
            </button>
          ))}

          <button
            onClick={openAdd}
            className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            <Plus className="w-4 h-4" /> ADD MEMBER
          </button>
        </div>
      </div>

      {/* Members Table */}
      <div className="p-5 rounded-3xl glass-panel overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[780px]">
          <thead>
            <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
              <th className="py-3 pr-4">Member</th>
              <th className="py-3 pr-4">Plan & Expiry</th>
              <th className="py-3 pr-4">Coach</th>
              <th className="py-3 pr-4">Workout Plan</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {filtered.map((m) => {
              const plan = db.plans.find((p) => p.id === m.planId);
              const trainer = db.trainers.find((t) => t.id === m.trainerId);
              const wp = db.workoutPlans.find((w) => w.id === m.workoutPlanId);
              return (
                <tr key={m.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.avatar || '/images/transform-before.jpg'}
                        alt={m.name}
                        className="w-9 h-9 rounded-xl object-cover border border-white/15"
                      />
                      <div>
                        <div className="font-semibold text-white">{m.name}</div>
                        <div className="text-xs text-white/50">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="font-semibold text-[#CCFF00]">{plan?.name || 'None'}</div>
                    <div className="text-[11px] font-mono-tech text-white/50">
                      Exp: {m.planExpiryDate}
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-white/80">
                    {trainer?.name || 'Unassigned'}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-white/75">{wp?.name || 'Unassigned'}</td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                        m.status === 'Active'
                          ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                          : m.status === 'Expired'
                          ? 'bg-[#FF5500]/20 text-[#FF5500]'
                          : 'bg-white/10 text-white/50'
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setActiveMember(m);
                          setModalMode('view');
                        }}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/75 cursor-pointer"
                        title="View Profile"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEdit(m)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-[#CCFF00]/20 hover:text-[#CCFF00] text-white/75 cursor-pointer"
                        title="Edit Member"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          updateMemberProfile(m.id, {
                            status: m.status === 'Deactivated' ? 'Active' : 'Deactivated',
                          })
                        }
                        className="p-2 rounded-lg bg-white/5 hover:bg-amber-500/20 text-white/75 cursor-pointer"
                        title={m.status === 'Deactivated' ? 'Activate' : 'Deactivate'}
                      >
                        {m.status === 'Deactivated' ? (
                          <UserCheck className="w-3.5 h-3.5 text-[#CCFF00]" />
                        ) : (
                          <UserX className="w-3.5 h-3.5 text-amber-400" />
                        )}
                      </button>
                      <button
                        onClick={() => deleteMember(m.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-[#FF5500]/25 hover:text-[#FF5500] text-white/75 cursor-pointer"
                        title="Delete Member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit / View Modal */}
      <AnimatePresence>
        {modalMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalMode(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#0a0c12] border border-white/15 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  {modalMode === 'add'
                    ? 'Add New Member'
                    : modalMode === 'edit'
                    ? 'Edit Member & Assignments'
                    : activeMember?.name}
                </h3>
                <button
                  onClick={() => setModalMode(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {modalMode === 'view' && activeMember ? (
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono-tech">
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <span className="text-white/45 block">EMAIL</span>
                      {activeMember.email}
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <span className="text-white/45 block">PHONE</span>
                      {activeMember.phone}
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <span className="text-white/45 block">STATS</span>
                      {activeMember.age}y • {activeMember.heightCm}cm • {activeMember.weightKg}kg
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <span className="text-white/45 block">GOAL</span>
                      {activeMember.goal}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00] mb-2">
                      Membership History
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {(activeMember.membershipHistory || []).map((h, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-white/[0.03] flex justify-between text-xs font-mono-tech"
                        >
                          <span>{h.planName}</span>
                          <span className="text-white/60">
                            {h.startDate} → {h.expiryDate}
                          </span>
                          <span className="text-[#CCFF00]">
                            ₹{(h.amount || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSave} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Name
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Email
                      </label>
                      <input
                        required
                        disabled={modalMode === 'edit'}
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Phone
                      </label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={form.weightKg}
                        onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Status
                      </label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-white/10 text-sm"
                      >
                        <option>Active</option>
                        <option>Expired</option>
                        <option>Deactivated</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Membership Plan
                      </label>
                      <select
                        value={form.planId}
                        onChange={(e) => setForm({ ...form, planId: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
                      >
                        {db.plans.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} (₹{p.price.toLocaleString('en-IN')})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Assigned Coach
                      </label>
                      <select
                        value={form.trainerId}
                        onChange={(e) => setForm({ ...form, trainerId: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
                      >
                        {db.trainers.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Workout Plan
                      </label>
                      <select
                        value={form.workoutPlanId}
                        onChange={(e) => setForm({ ...form, workoutPlanId: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
                      >
                        {db.workoutPlans.map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {modalMode === 'edit' && (
                    <div>
                      <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                        Membership Expiry Date
                      </label>
                      <input
                        type="date"
                        value={form.planExpiryDate}
                        onChange={(e) => setForm({ ...form, planExpiryDate: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase cursor-pointer"
                  >
                    {modalMode === 'add' ? 'CREATE MEMBER ACCOUNT' : 'SAVE & SYNC CHANGES'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
