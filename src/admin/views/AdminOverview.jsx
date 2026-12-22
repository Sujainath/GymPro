import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  IndianRupee,
  PhoneCall,
  UserPlus,
  Users,
  UserX,
} from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AnimatedStatNumber, AreaLineChart, BarMetricChart } from '../../shared/PortalCharts';

const TODAY_ISO = new Date().toISOString().slice(0, 10);
const NOW_MS = Date.now();

export default function AdminOverview({ onNavigateTab }) {
  const { db, updateLeadStatus } = useGym();
  const today = TODAY_ISO;
  const now = NOW_MS;

  const totalMembers = db.members.length;
  const activeMembers = db.members.filter((m) => m.status === 'Active').length;
  const expiredMembers = db.members.filter((m) => m.status === 'Expired').length;
  const newRegistrations = db.members.filter((m) => {
    const diff = (now - new Date(m.joinedAt).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  }).length;

  const todaysAttendance = db.attendance.filter((a) => a.date === today).length;
  const monthlyRevenue = db.payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingPayments = db.payments
    .filter((p) => p.status === 'Pending')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const upcomingExpirations = db.members.filter((m) => {
    const days = (new Date(m.planExpiryDate).getTime() - now) / (1000 * 60 * 60 * 24);
    return days >= 0 && days <= 14;
  });

  const kpis = [
    { label: 'Total Members', value: totalMembers, icon: Users, accent: '#CCFF00' },
    { label: 'Active Members', value: activeMembers, icon: CalendarCheck, accent: '#CCFF00' },
    { label: 'Expired Memberships', value: expiredMembers, icon: UserX, accent: '#FF5500' },
    { label: 'New Registrations (30d)', value: newRegistrations, icon: UserPlus, accent: '#38bdf8' },
    { label: "Today's Attendance", value: todaysAttendance, icon: Clock, accent: '#CCFF00' },
    {
      label: 'Monthly Revenue',
      value: monthlyRevenue,
      prefix: '₹',
      icon: IndianRupee,
      accent: '#CCFF00',
    },
    {
      label: 'Pending Payments',
      value: pendingPayments,
      prefix: '₹',
      icon: AlertTriangle,
      accent: '#FF5500',
    },
    {
      label: 'Expiring Soon (≤14d)',
      value: upcomingExpirations.length,
      icon: AlertTriangle,
      accent: '#fbbf24',
    },
  ];

  const revenueSeries = [
    { label: 'Jul', value: 148000 },
    { label: 'Aug', value: 172000 },
    { label: 'Sep', value: 194000 },
    { label: 'Oct', value: 215000 },
    { label: 'Nov', value: 248000 },
    { label: 'Dec', value: monthlyRevenue + 235000 },
  ];

  const planPopularity = db.plans.map((p) => ({
    label: p.name,
    value: db.members.filter((m) => m.planId === p.id).length,
    color: p.color,
  }));

  return (
    <div className="space-y-6">
      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="p-5 rounded-2xl glass-panel hover:border-white/20 transition">
              <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase text-white/50">
                <span>{kpi.label}</span>
                <Icon className="w-4 h-4" style={{ color: kpi.accent }} />
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold text-white">
                <AnimatedStatNumber value={kpi.value} prefix={kpi.prefix || ''} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
                REVENUE TELEMETRY (INR)
              </div>
              <h3 className="font-display text-xl font-bold uppercase">
                6-MONTH CLUB REVENUE TRAJECTORY
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('reports')}
              className="text-xs font-mono-tech text-white/60 hover:text-[#CCFF00] flex items-center gap-1 cursor-pointer"
            >
              FULL REPORTS <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <AreaLineChart data={revenueSeries} accent="#CCFF00" valuePrefix="₹" />
        </div>

        <div className="lg:col-span-4 p-6 rounded-3xl glass-panel space-y-4">
          <div className="font-mono-tech text-[11px] uppercase text-[#FF5500]">
            PLAN DISTRIBUTION
          </div>
          <h3 className="font-display text-xl font-bold uppercase">ACTIVE TIERS</h3>
          <BarMetricChart data={planPopularity} />
        </div>
      </div>

      {/* Upcoming Expirations & Recent Support */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs uppercase text-[#FF5500]">
              UPCOMING EXPIRATIONS & EXPIRED
            </span>
            <button
              onClick={() => onNavigateTab('memberships')}
              className="text-xs font-mono-tech text-[#CCFF00] hover:underline cursor-pointer"
            >
              MANAGE RENEWALS →
            </button>
          </div>
          <div className="space-y-2.5">
            {db.members
              .filter((m) => {
                const d = (new Date(m.planExpiryDate).getTime() - now) / (1000 * 60 * 60 * 24);
                return d <= 14;
              })
              .map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{m.name}</div>
                    <div className="font-mono-tech text-white/50 text-[11px]">
                      Expires: {m.planExpiryDate}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase font-bold ${
                      m.status === 'Expired'
                        ? 'bg-[#FF5500]/20 text-[#FF5500]'
                        : 'bg-amber-400/15 text-amber-300'
                    }`}
                  >
                    {m.status === 'Expired' ? 'EXPIRED' : 'EXPIRING SOON'}
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            RECENT MEMBER SUPPORT & FEEDBACK
          </div>
          <div className="space-y-2.5">
            {db.supportTickets.slice(0, 4).map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] font-mono-tech">
                  <span className="text-[#CCFF00] font-bold">{t.memberName}</span>
                  <span className="text-white/45">{t.createdAt} • {t.rating}/5 ★</span>
                </div>
                <div className="text-sm font-semibold">{t.subject}</div>
                <p className="text-xs text-white/60">{t.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Website Protocol Enquiries (Name & Mobile from Main Site) */}
      <div className="p-6 rounded-3xl glass-panel-lime space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <PhoneCall className="w-4 h-4" />
            WEBSITE PROTOCOL & JOIN REQUESTS ({(db.websiteLeads || []).length})
          </div>
          <button
            onClick={() => onNavigateTab('website-requests')}
            className="text-xs font-mono-tech text-white/75 hover:text-[#CCFF00] cursor-pointer"
          >
            OPEN REQUEST FROM WEBSITE →
          </button>
        </div>

        {(db.websiteLeads || []).length === 0 ? (
          <div className="text-xs text-white/55">
            No website protocol enquiries yet. Any submission from "Start This Protocol" or "Join Now" appears here live.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {(db.websiteLeads || []).slice(0, 6).map((lead) => (
              <div
                key={lead.id}
                className="p-4 rounded-2xl bg-black/45 border border-white/10 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech">
                    <span className="text-[#CCFF00] font-bold uppercase">{lead.protocolOrPlan}</span>
                    <span className="text-white/45">{lead.createdAt}</span>
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-white">{lead.name}</div>
                  <div className="text-xs font-mono-tech text-white/80 mt-0.5">{lead.mobile}</div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech uppercase font-bold ${
                      lead.status === 'New'
                        ? 'bg-[#FF5500]/20 text-[#FF5500]'
                        : 'bg-[#CCFF00]/15 text-[#CCFF00]'
                    }`}
                  >
                    {lead.status}
                  </span>
                  {lead.status === 'New' && (
                    <button
                      onClick={() => updateLeadStatus(lead.id, 'Contacted')}
                      className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#CCFF00] hover:underline cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> MARK CONTACTED
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
