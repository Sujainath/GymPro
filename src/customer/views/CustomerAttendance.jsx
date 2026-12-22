import React, { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, LogIn, LogOut, Search } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AnimatedStatNumber, BarMetricChart, EmptyState } from '../../shared/PortalCharts';

const TODAY_ISO = new Date().toISOString().slice(0, 10);
const THIS_MONTH = TODAY_ISO.slice(0, 7);

export default function CustomerAttendance() {
  const { db, currentCustomer, recordAttendance } = useGym();
  const [search, setSearch] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const myLogs = useMemo(() => {
    if (!currentCustomer) return [];
    return db.attendance.filter((a) => a.memberId === currentCustomer.id);
  }, [db.attendance, currentCustomer]);

  const activeTodayLog = myLogs.find(
    (a) => a.date === TODAY_ISO && a.status === 'Checked In'
  );

  const monthVisits = myLogs.filter((a) => a.date.startsWith(THIS_MONTH)).length;

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return myLogs;
    return myLogs.filter(
      (a) =>
        a.date.includes(q) ||
        a.status.toLowerCase().includes(q) ||
        (a.checkIn || '').toLowerCase().includes(q)
    );
  }, [myLogs, search]);

  const weeklyChart = useMemo(() => {
    const counts = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
    myLogs.forEach((a) => {
      const day = new Date(a.date).toLocaleDateString('en-US', { weekday: 'short' });
      if (counts[day] !== undefined) counts[day] += 1;
    });
    return Object.entries(counts).map(([label, value]) => ({
      label,
      value,
      color: value > 0 ? '#CCFF00' : '#334155',
    }));
  }, [myLogs]);

  if (!currentCustomer) return null;

  const handleCheckIn = () => {
    recordAttendance(currentCustomer.id, 'checkin');
    setStatusNote('Biometric check-in recorded & synced to club floor!');
    setTimeout(() => setStatusNote(''), 2800);
  };

  const handleCheckOut = () => {
    recordAttendance(currentCustomer.id, 'checkout');
    setStatusNote('Check-out logged. See you next session!');
    setTimeout(() => setStatusNote(''), 2800);
  };

  return (
    <div className="space-y-6">
      {/* Live Check-In / Check-Out Banner */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel-lime flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#CCFF00] flex items-center gap-2">
            <CalendarCheck className="w-4 h-4" />
            BIOMETRIC ACCESS & ATTENDANCE
          </div>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase text-white">
            {activeTodayLog ? 'CURRENTLY CHECKED IN' : 'READY FOR YOUR SESSION?'}
          </h2>
          <p className="mt-1 text-sm text-white/70">
            {activeTodayLog
              ? `Checked in today at ${activeTodayLog.checkIn}. Tap Check Out when leaving the club.`
              : 'Tap Check In upon arrival to log your gym visit across both your portal and club floor.'}
          </p>
          {statusNote && (
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#CCFF00]">
              <CheckCircle2 className="w-4 h-4" /> {statusNote}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {!activeTodayLog ? (
            <button
              onClick={handleCheckIn}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" /> CHECK IN NOW
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5500] text-white font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#ff6d24] transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> CHECK OUT NOW
            </button>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-white/50">Total Club Visits</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={myLogs.length} />
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">This Month</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={monthVisits} suffix=" Sessions" />
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-white/50">Current Floor Status</div>
          <div className="mt-1 font-display text-2xl font-extrabold text-[#CCFF00]">
            {activeTodayLog ? 'IN CLUB' : 'CHECKED OUT'}
          </div>
        </div>
      </div>

      {/* Attendance Chart + History Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <Clock className="w-4 h-4" /> VISITS BY DAY OF WEEK
          </div>
          <BarMetricChart data={weeklyChart} />
        </div>

        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
              ATTENDANCE LOG ({filteredLogs.length})
            </div>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by date or status..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/55 border border-white/10 text-xs"
              />
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <EmptyState
              icon={CalendarCheck}
              title="No Attendance Records Yet"
              description="Tap Check In Now above when you arrive at KINETIX to record your first session."
            />
          ) : (
            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5 pr-4">Check In</th>
                    <th className="py-2.5 pr-4">Check Out</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filteredLogs.map((att) => (
                    <tr key={att.id}>
                      <td className="py-3 pr-4 font-mono-tech text-xs font-semibold">{att.date}</td>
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
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
