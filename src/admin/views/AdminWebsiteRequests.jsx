import React, { useMemo, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Inbox,
  PhoneCall,
  Search,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AnimatedStatNumber, EmptyState } from '../../shared/PortalCharts';

export default function AdminWebsiteRequests() {
  const { db, updateLeadStatus, deleteWebsiteLead, addMember } = useGym();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toast, setToast] = useState('');

  const leads = useMemo(() => db.websiteLeads || [], [db.websiteLeads]);
  const newCount = leads.filter((l) => l.status === 'New').length;
  const contactedCount = leads.filter((l) => l.status === 'Contacted').length;
  const convertedCount = leads.filter((l) => l.status === 'Converted').length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      const okStatus = statusFilter === 'All' || l.status === statusFilter;
      const okQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.mobile.toLowerCase().includes(q) ||
        (l.protocolOrPlan || '').toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [leads, search, statusFilter]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleQuickConvert = (lead) => {
    const cleanSlug = lead.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'member';
    const email = `${cleanSlug}.${String(Date.now()).slice(-4)}@kinetix.fit`;
    addMember({
      name: lead.name,
      email,
      phone: lead.mobile,
      goal: lead.protocolOrPlan || 'Lean Muscle Hypertrophy',
      planId: db.plans[1]?.id || db.plans[0]?.id,
      status: 'Active',
    });
    updateLeadStatus(lead.id, 'Converted');
    flash(`${lead.name} converted to active member (${email})!`);
  };

  return (
    <div className="space-y-6">
      {/* Live Alert Banner for New Website Requests */}
      {newCount > 0 && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-[#FF5500]/15 via-[#0d0f15] to-[#CCFF00]/10 border border-[#FF5500]/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FF5500] text-white flex items-center justify-center animate-pulse shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#FF5500] font-bold">
                INCOMING WEBSITE NOTIFICATION
              </div>
              <div className="font-display text-xl font-extrabold text-white">
                {newCount} NEW REQUEST{newCount > 1 ? 'S' : ''} FROM WEBSITE WAITING FOR CALLBACK
              </div>
            </div>
          </div>

          <button
            onClick={() => setStatusFilter('New')}
            className="px-4 py-2 rounded-xl bg-[#FF5500] text-white font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            FILTER NEW ({newCount})
          </button>
        </div>
      )}

      {toast && (
        <div className="p-3.5 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-xs font-mono-tech text-[#CCFF00] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-white/50">Total Requests</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={leads.length} />
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel border-[#FF5500]/30">
          <div className="font-mono-tech text-[11px] uppercase text-[#FF5500]">
            New Notifications
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={newCount} />
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-sky-400">Contacted</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={contactedCount} />
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">Converted</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={convertedCount} />
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 sm:p-5 rounded-2xl glass-panel flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, mobile number, or protocol..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'New', 'Contacted', 'Converted'].map((st) => (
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
        </div>
      </div>

      {/* Requests Table */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No Website Requests Found"
          description="Submissions from Start This Protocol, Join Now, Coach Assessment, or Book Your Lab Visit will appear here."
        />
      ) : (
        <div className="p-5 rounded-3xl glass-panel overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[740px]">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                <th className="py-3 pr-4">Applicant Name</th>
                <th className="py-3 pr-4">Mobile Number</th>
                <th className="py-3 pr-4">Protocol / Interest</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4 font-semibold text-white">{lead.name}</td>
                  <td className="py-3.5 pr-4 font-mono-tech text-xs text-[#CCFF00]">
                    <span className="inline-flex items-center gap-1.5">
                      <PhoneCall className="w-3.5 h-3.5" />
                      {lead.mobile}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-white/80">{lead.protocolOrPlan}</td>
                  <td className="py-3.5 pr-4 font-mono-tech text-xs text-white/55">
                    {lead.createdAt}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                        lead.status === 'New'
                          ? 'bg-[#FF5500]/20 text-[#FF5500]'
                          : lead.status === 'Contacted'
                          ? 'bg-sky-400/15 text-sky-300'
                          : 'bg-[#CCFF00]/15 text-[#CCFF00]'
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      {lead.status === 'New' && (
                        <button
                          onClick={() => {
                            updateLeadStatus(lead.id, 'Contacted');
                            flash(`Marked ${lead.name} as Contacted.`);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-[11px] font-mono-tech hover:border-[#CCFF00] cursor-pointer"
                        >
                          MARK CONTACTED
                        </button>
                      )}
                      {lead.status !== 'Converted' && (
                        <button
                          onClick={() => handleQuickConvert(lead)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#CCFF00] text-black text-[11px] font-mono-tech font-bold uppercase cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> CONVERT
                        </button>
                      )}
                      <button
                        onClick={() => deleteWebsiteLead(lead.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-[#FF5500]/20 hover:text-[#FF5500] text-white/65 cursor-pointer"
                        title="Delete Request"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
