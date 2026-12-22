import React, { useState } from 'react';
import { CheckCircle2, Plus, Ruler, TrendingUp } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AreaLineChart, BarMetricChart } from '../../shared/PortalCharts';

export default function CustomerProgress() {
  const { db, currentCustomer, logMemberProgress } = useGym();
  const [weightInput, setWeightInput] = useState(currentCustomer?.weightKg || 75);
  const [waistInput, setWaistInput] = useState(currentCustomer?.measurements?.waistCm || 79);
  const [armsInput, setArmsInput] = useState(currentCustomer?.measurements?.armsCm || 39);
  const [chestInput, setChestInput] = useState(currentCustomer?.measurements?.chestCm || 104);
  const [bfInput, setBfInput] = useState(currentCustomer?.measurements?.bodyFatPct || 12);
  const [logged, setLogged] = useState(false);

  if (!currentCustomer) return null;

  const myAttendance = db.attendance.filter((a) => a.memberId === currentCustomer.id);
  const weightData = (currentCustomer.weightHistory || []).map((w) => ({
    label: w.date.slice(5),
    value: w.weight,
  }));

  const completionBars = [
    { label: 'Chest', value: 12, color: '#CCFF00' },
    { label: 'Back', value: 14, color: '#CCFF00' },
    { label: 'Legs', value: 10, color: '#FF5500' },
    { label: 'Shoulders', value: 11, color: '#38bdf8' },
    { label: 'Core', value: 9, color: '#CCFF00' },
  ];

  const handleLog = (e) => {
    e.preventDefault();
    logMemberProgress(currentCustomer.id, weightInput, {
      waistCm: Number(waistInput),
      armsCm: Number(armsInput),
      chestCm: Number(chestInput),
      bodyFatPct: Number(bfInput),
    });
    setLogged(true);
    setTimeout(() => setLogged(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Body Measurements Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Weight', val: `${currentCustomer.weightKg} kg` },
          { label: 'Chest', val: `${currentCustomer.measurements?.chestCm ?? 100} cm` },
          { label: 'Waist', val: `${currentCustomer.measurements?.waistCm ?? 78} cm` },
          { label: 'Arms', val: `${currentCustomer.measurements?.armsCm ?? 38} cm` },
          { label: 'Body Fat', val: `${currentCustomer.measurements?.bodyFatPct ?? 12}%` },
        ].map((item) => (
          <div key={item.label} className="p-4 rounded-2xl glass-panel text-center">
            <div className="font-mono-tech text-[10px] uppercase text-white/45">{item.label}</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#CCFF00]">
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <TrendingUp className="w-4 h-4" /> WEIGHT TRACKING CURVE
          </div>
          <AreaLineChart data={weightData} accent="#CCFF00" valueSuffix=" kg" />
        </div>

        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel space-y-4">
          <div className="font-mono-tech text-xs uppercase text-[#FF5500]">
            WORKOUT COMPLETION BY MUSCLE GROUP
          </div>
          <BarMetricChart data={completionBars} />
        </div>
      </div>

      {/* Log New Measurements Form */}
      <form onSubmit={handleLog} className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <Ruler className="w-4 h-4" /> LOG NEW CHECK-IN MEASUREMENTS
          </div>
          {logged && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#CCFF00]">
              <CheckCircle2 className="w-4 h-4" /> CHECK-IN SAVED
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Weight (kg)', val: weightInput, set: setWeightInput },
            { label: 'Chest (cm)', val: chestInput, set: setChestInput },
            { label: 'Waist (cm)', val: waistInput, set: setWaistInput },
            { label: 'Arms (cm)', val: armsInput, set: setArmsInput },
            { label: 'Body Fat (%)', val: bfInput, set: setBfInput },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
                {f.label}
              </label>
              <input
                type="number"
                step="0.1"
                value={f.val}
                onChange={(e) => f.set(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
        >
          <Plus className="w-4 h-4" /> RECORD BIOMETRIC CHECK-IN
        </button>
      </form>

      {/* Before / After Gallery & Attendance History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            TRANSFORMATION PHOTO ARCHIVE
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 h-60">
              <img
                src="/images/transform-before.jpg"
                alt="Day 1"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/75 font-mono-tech text-[10px] uppercase">
                DAY 01 BASELINE
              </span>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-[#CCFF00]/40 h-60">
              <img
                src="/images/transform-after.jpg"
                alt="Current Progress"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-[#CCFF00] text-black font-mono-tech text-[10px] font-bold uppercase">
                CURRENT PHASE
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
          <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
            ATTENDANCE HISTORY ({myAttendance.length} VISITS)
          </div>
          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {myAttendance.map((a) => (
              <div
                key={a.id}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-xs font-mono-tech"
              >
                <span className="text-white font-semibold">{a.date}</span>
                <span className="text-white/60">
                  {a.checkIn} → {a.checkOut || 'In Club'}
                </span>
                <span className="text-[#CCFF00]">{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
