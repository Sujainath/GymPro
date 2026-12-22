import React, { useState } from 'react';
import { BarChart3, Download, FileSpreadsheet, Printer } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AreaLineChart, BarMetricChart } from '../../shared/PortalCharts';
import { exportAdminExcelWorkbook, printExecutiveReportPdf } from '../../shared/exportDocuments';

export default function AdminReports() {
  const { db } = useGym();
  const [exporting, setExporting] = useState(false);

  const totalPaid = db.payments
    .filter((p) => p.status === 'Paid')
    .reduce((s, p) => s + Number(p.amount || 0), 0);

  const revenueData = [
    { label: 'Jul', value: 148000 },
    { label: 'Aug', value: 172000 },
    { label: 'Sep', value: 194000 },
    { label: 'Oct', value: 215000 },
    { label: 'Nov', value: 248000 },
    { label: 'Dec', value: 235000 + totalPaid },
  ];

  const growthData = [
    { label: 'Jul', value: 18 },
    { label: 'Aug', value: 24 },
    { label: 'Sep', value: 31 },
    { label: 'Oct', value: 38 },
    { label: 'Nov', value: 44 },
    { label: 'Dec', value: 44 + db.members.length },
  ];

  const attendanceBars = [
    { label: 'Mon', value: 42, color: '#CCFF00' },
    { label: 'Tue', value: 38, color: '#CCFF00' },
    { label: 'Wed', value: 49, color: '#CCFF00' },
    { label: 'Thu', value: 44, color: '#38bdf8' },
    { label: 'Fri', value: 51, color: '#CCFF00' },
    { label: 'Sat', value: 36, color: '#FF5500' },
    { label: 'Sun', value: 22, color: '#FF5500' },
  ];

  const planPopularity = db.plans.map((p) => ({
    label: p.name,
    value: db.members.filter((m) => m.planId === p.id).length,
    color: p.color,
  }));

  const handleExportExcel = async () => {
    setExporting(true);
    try {
      await exportAdminExcelWorkbook(db);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Export Actions Bar */}
      <div className="p-5 rounded-3xl glass-panel-lime flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00] flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> EXECUTIVE ANALYTICS & EXPORTS
          </div>
          <h3 className="font-display text-2xl font-extrabold uppercase mt-1">
            REVENUE, GROWTH & MEMBER ACTIVITY
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportExcel}
            disabled={exporting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer disabled:opacity-60"
          >
            <FileSpreadsheet className="w-4 h-4" />
            {exporting ? 'BUILDING WORKBOOK...' : 'EXPORT EXCEL (.XLSX)'}
          </button>
          <button
            onClick={() => printExecutiveReportPdf(db)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            <Printer className="w-4 h-4" /> EXPORT PDF / PRINT
          </button>
        </div>
      </div>

      {/* 4 Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl glass-panel space-y-3">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            MONTHLY REVENUE (INR)
          </div>
          <AreaLineChart data={revenueData} accent="#CCFF00" valuePrefix="₹" />
        </div>

        <div className="p-6 rounded-3xl glass-panel space-y-3">
          <div className="font-mono-tech text-xs uppercase text-sky-400">
            MEMBERSHIP GROWTH
          </div>
          <AreaLineChart data={growthData} accent="#38bdf8" valueSuffix=" Members" />
        </div>

        <div className="p-6 rounded-3xl glass-panel space-y-3">
          <div className="font-mono-tech text-xs uppercase text-[#FF5500]">
            WEEKLY ATTENDANCE ANALYTICS
          </div>
          <BarMetricChart data={attendanceBars} />
        </div>

        <div className="p-6 rounded-3xl glass-panel space-y-3">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            MOST POPULAR MEMBERSHIP PLANS
          </div>
          <BarMetricChart data={planPopularity} />
        </div>
      </div>

      {/* Member Activity Summary Table */}
      <div className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            MEMBER ACTIVITY REPORT
          </div>
          <button
            onClick={handleExportExcel}
            className="text-xs font-mono-tech text-white/60 hover:text-[#CCFF00] flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download .XLSX
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                <th className="py-3 pr-4">Member</th>
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Workouts Done</th>
                <th className="py-3 pr-4">Check-Ins</th>
                <th className="py-3">Total Paid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {db.members.map((m) => {
                const plan = db.plans.find((p) => p.id === m.planId);
                const visits = db.attendance.filter((a) => a.memberId === m.id).length;
                const paid = db.payments
                  .filter((p) => p.memberId === m.id && p.status === 'Paid')
                  .reduce((s, p) => s + Number(p.amount || 0), 0);
                return (
                  <tr key={m.id}>
                    <td className="py-3 pr-4 font-semibold">{m.name}</td>
                    <td className="py-3 pr-4 text-xs text-[#CCFF00]">{plan?.name}</td>
                    <td className="py-3 pr-4 text-xs">{m.status}</td>
                    <td className="py-3 pr-4 font-mono-tech text-xs">
                      {(m.completedWorkouts || []).length}
                    </td>
                    <td className="py-3 pr-4 font-mono-tech text-xs">{visits}</td>
                    <td className="py-3 font-bold">₹{paid.toLocaleString('en-IN')}</td>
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
