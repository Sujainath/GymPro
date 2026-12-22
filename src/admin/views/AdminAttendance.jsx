import React, { useMemo, useState } from 'react';
import { CalendarCheck, LogIn, LogOut, Search } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

const TODAY_ISO = new Date().toISOString().slice(0, 10);

export default function AdminAttendance() {
  const { db, recordAttendance } = useGym();
  const [search, setSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState(db.members[0]?.id || '');

  const today = TODAY_ISO;
  const dailyLogs = db.attendance.filter((a) => a.date === today);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return db.attendance.filter((a) => {
      const m = db.members.find((mem) => mem.id === a.memberId);
      if (!q) return true;
      return (
        (m?.name || '').toLowerCase().includes(q) ||
        a.date.includes(q) ||
        a.status.toLowerCase().includes(q)
      );
    });
  }, [db.attendance, db.members, search]);

  const weeklyCount = db.attendance.filter((a) => {
    const diff = (new Date() - new Date(a.date)) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  return (
    <div className="space-y-6">
      {/* Quick Check-in / Check-out Desk */}
      <div className="p-6 rounded-3xl glass-panel-lime flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            BIOMETRIC CHECK-IN / CHECK-OUT TERMINAL
          </div>
          <h3 className="font-display text-2xl font-extrabold uppercase mt-1">
            TODAY'S FLOOR CHECK-INS: {dailyLogs.length} • 7-DAY TOTAL: {weeklyCount}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-black/80 border border-white/15 text-sm"
          >
            {db.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => recordAttendance(selectedMemberId, 'checkin')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            <LogIn className="w-4 h-4" /> CHECK IN
          </button>

          <button
            onClick={() => recordAttendance(selectedMemberId, 'checkout')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF5500] text-white font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> CHECK OUT
          </button>
        </div>
      </div>

      {/* Attendance Search & History Table */}
      <div className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <CalendarCheck className="w-4 h-4" /> ATTENDANCE LOGS ({filteredLogs.length})
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member or date..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/55 border border-white/10 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                <th className="py-3 pr-4">Member</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Check In</th>
                <th className="py-3 pr-4">Check Out</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredLogs.map((att) => {
                const mem = db.members.find((m) => m.id === att.memberId);
                return (
                  <tr key={att.id}>
                    <td className="py-3 pr-4 font-semibold">{mem?.name || 'Member'}</td>
                    <td className="py-3 pr-4 font-mono-tech text-xs text-white/65">{att.date}</td>
                    <td className="py-3 pr-4 font-mono-tech text-xs text-[#CCFF00]">
                      {att.checkIn}
                    </td>
                    <td className="py-3 pr-4 font-mono-tech text-xs text-white/65">
                      {att.checkOut || '—'}
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                          att.status === 'Checked In'
                            ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                            : 'bg-white/10 text-white/65'
                        }`}
                      >
                        {att.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
