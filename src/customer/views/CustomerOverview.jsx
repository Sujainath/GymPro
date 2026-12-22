import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  CreditCard,
  Dumbbell,
  Flame,
  UserCheck,
} from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { AnimatedStatNumber, AreaLineChart } from '../../shared/PortalCharts';

const NOW_MS = Date.now();
const TODAY_WEEKDAY = new Date().toLocaleDateString('en-US', { weekday: 'long' });

export default function CustomerOverview({ onNavigateTab }) {
  const { db, currentCustomer } = useGym();
  if (!currentCustomer) return null;

  const plan = db.plans.find((p) => p.id === currentCustomer.planId);
  const trainer = db.trainers.find((t) => t.id === currentCustomer.trainerId);
  const workoutPlan = db.workoutPlans.find((w) => w.id === currentCustomer.workoutPlanId);
  const myAttendance = db.attendance.filter((a) => a.memberId === currentCustomer.id);
  const myNotifs = db.notifications
    .filter((n) => n.targetMemberId === 'ALL' || n.targetMemberId === currentCustomer.id)
    .slice(0, 4);

  const daysLeft = Math.ceil(
    (new Date(currentCustomer.planExpiryDate).getTime() - NOW_MS) / (1000 * 60 * 60 * 24)
  );

  const todayName = TODAY_WEEKDAY;
  const todaysSchedule =
    workoutPlan?.weeklySchedule?.find((d) => d.day === todayName) ||
    workoutPlan?.weeklySchedule?.[0];

  const weightChartData = (currentCustomer.weightHistory || []).map((w) => ({
    label: w.date.slice(5),
    value: w.weight,
  }));

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 sm:p-8 rounded-3xl glass-panel-lime flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#CCFF00]">
            WELCOME BACK, ATHLETE
          </div>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
            {currentCustomer.name}
          </h1>
          <p className="mt-1.5 text-sm text-white/70">
            Focus: <strong className="text-white">{currentCustomer.goal}</strong> • Upcoming:{' '}
            <span className="text-[#CCFF00]">{currentCustomer.upcomingSession}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigateTab('workouts')}
            className="px-5 py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-[#dcff4d] transition cursor-pointer"
          >
            <Dumbbell className="w-4 h-4" />
            START TODAY'S WORKOUT
          </button>
          <button
            onClick={() => onNavigateTab('membership')}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-xs font-mono-tech uppercase text-white hover:border-[#CCFF00]/50 transition cursor-pointer"
          >
            MANAGE PLAN
          </button>
        </div>
      </motion.div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-panel">
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/50 uppercase">
            <span>Membership Status</span>
            <CreditCard className="w-4 h-4 text-[#CCFF00]" />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold text-white">
              {plan?.name || 'Member'}
            </span>
            <span
              className={`text-[10px] font-mono-tech px-2 py-0.5 rounded-full uppercase font-bold ${
                currentCustomer.status === 'Active'
                  ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                  : 'bg-[#FF5500]/20 text-[#FF5500]'
              }`}
            >
              {currentCustomer.status}
            </span>
          </div>
          <div className="mt-1.5 text-xs text-white/55 font-mono-tech">
            Expires: {currentCustomer.planExpiryDate} ({daysLeft > 0 ? `${daysLeft}d left` : 'Expired'})
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('attendance')}
          className="p-5 rounded-2xl glass-panel hover:border-[#CCFF00]/40 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/50 uppercase">
            <span>Attendance Logs</span>
            <Calendar className="w-4 h-4 text-[#CCFF00]" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={myAttendance.length} suffix=" Visits" />
          </div>
          <div className="mt-1.5 text-xs text-[#CCFF00] font-mono-tech">
            Last: {myAttendance[0]?.date || 'None yet'} • Open Check-In →
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-panel">
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/50 uppercase">
            <span>Workouts Completed</span>
            <Flame className="w-4 h-4 text-[#FF5500]" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-white">
            <AnimatedStatNumber value={(currentCustomer.completedWorkouts || []).length} />
          </div>
          <div className="mt-1.5 text-xs text-white/55 font-mono-tech">
            Plan: {workoutPlan?.name || 'Unassigned'}
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-panel">
          <div className="flex items-center justify-between text-xs font-mono-tech text-white/50 uppercase">
            <span>Current Weight</span>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-white">
            {currentCustomer.weightKg} <span className="text-base text-white/55">kg</span>
          </div>
          <div className="mt-1.5 text-xs text-white/55 font-mono-tech">
            Body Fat: {currentCustomer.measurements?.bodyFatPct ?? '—'}%
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Progress Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
                BIOMETRIC TREND
              </div>
              <h3 className="font-display text-xl font-bold uppercase">
                WEIGHT & RECOMPOSITION CURVE
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('progress')}
              className="text-xs font-mono-tech text-white/60 hover:text-[#CCFF00] flex items-center gap-1 cursor-pointer"
            >
              FULL ANALYTICS <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <AreaLineChart data={weightChartData} accent="#CCFF00" valueSuffix=" kg" />
        </div>

        {/* Today's Workout & Assigned Coach */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl glass-panel space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase text-[#FF5500]">
                TODAY'S WORKOUT ({todayName})
              </span>
              <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
            </div>
            <h3 className="font-display text-xl font-bold uppercase text-white">
              {todaysSchedule?.focus || 'Custom Split'}
            </h3>
            <p className="text-xs text-white/60">
              {todaysSchedule?.exerciseIds?.length
                ? `${todaysSchedule.exerciseIds.length} 3D animated movements ready in your daily stack.`
                : 'Active Thermal Recovery Day — Sauna & Cold Plunge.'}
            </p>
            <button
              onClick={() => onNavigateTab('workouts')}
              className="mt-2 inline-flex items-center gap-2 text-xs font-mono-tech font-bold text-[#CCFF00] hover:underline cursor-pointer"
            >
              OPEN 3D WORKOUT PLAYER <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {trainer && (
            <div className="p-5 rounded-3xl glass-panel flex items-center gap-4">
              <img
                src={trainer.avatar}
                alt={trainer.name}
                className="w-14 h-14 rounded-2xl object-cover border border-[#CCFF00]/40"
              />
              <div className="flex-1 min-w-0">
                <div className="font-mono-tech text-[10px] uppercase text-[#CCFF00] flex items-center gap-1">
                  <UserCheck className="w-3 h-3" /> ASSIGNED COACH
                </div>
                <div className="font-display text-lg font-bold truncate">{trainer.name}</div>
                <div className="text-xs text-white/55 truncate">{trainer.specialty}</div>
              </div>
              <button
                onClick={() => onNavigateTab('trainer')}
                className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono-tech hover:border-[#CCFF00] transition cursor-pointer"
              >
                SCHEDULE
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recent Notifications */}
      <div className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <Bell className="w-4 h-4" /> RECENT CLUB NOTIFICATIONS
          </div>
          <button
            onClick={() => onNavigateTab('notifications')}
            className="text-xs font-mono-tech text-white/60 hover:text-white cursor-pointer"
          >
            VIEW ALL →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {myNotifs.map((n) => (
            <div key={n.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/45 uppercase">
                <span className="text-[#CCFF00]">{n.type}</span>
                <span>{n.createdAt}</span>
              </div>
              <div className="mt-1 font-semibold text-sm text-white">{n.title}</div>
              <p className="mt-1 text-xs text-white/60 line-clamp-2">{n.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
