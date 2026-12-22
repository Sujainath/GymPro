import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Dumbbell, Play } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import ExerciseCardPreview from '../../components/ExerciseCardPreview';
import ExerciseDetailModal from '../../components/ExerciseDetailModal';
import { EmptyState } from '../../shared/PortalCharts';

export default function CustomerWorkouts() {
  const { db, currentCustomer, allExercises, completeMemberWorkout } = useGym();
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [activeExercise, setActiveExercise] = useState(null);
  const [justCompleted, setJustCompleted] = useState(false);

  if (!currentCustomer) return null;

  const workoutPlan = db.workoutPlans.find((w) => w.id === currentCustomer.workoutPlanId);
  if (!workoutPlan) {
    return (
      <EmptyState
        icon={Dumbbell}
        title="No Workout Plan Assigned Yet"
        description="Contact your coach or management via Support to receive a customized periodized training block."
      />
    );
  }

  const schedule = workoutPlan.weeklySchedule || [];
  const activeDay = schedule[selectedDayIdx] || schedule[0];

  const dayExercises = (activeDay?.exerciseIds || [])
    .map((exId) => {
      const full = allExercises.find((e) => e.id === exId);
      const customMeta = workoutPlan.exercises?.find((e) => e.exerciseId === exId);
      if (!full) return null;
      return {
        ...full,
        assignedSets: customMeta?.sets ? `${customMeta.sets} Sets` : full.setsReps.split('×')[0],
        assignedReps: customMeta?.reps || '8–12 Reps',
        assignedRest: customMeta?.rest || full.rest,
      };
    })
    .filter(Boolean);

  const handleMarkDone = () => {
    completeMemberWorkout(
      currentCustomer.id,
      activeDay?.focus || workoutPlan.name,
      dayExercises.length
    );
    setJustCompleted(true);
    setTimeout(() => setJustCompleted(false), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Assigned Plan Header */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel-lime flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#CCFF00]">
            ASSIGNED TRAINING PROTOCOL • {workoutPlan.level}
          </div>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase text-white">
            {workoutPlan.name}
          </h2>
          <p className="mt-1 text-sm text-white/70">
            Goal: {workoutPlan.goal} • {workoutPlan.durationWeeks} Weeks Program
          </p>
        </div>

        <button
          onClick={handleMarkDone}
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          {justCompleted ? 'WORKOUT LOGGED!' : 'MARK SESSION COMPLETED'}
        </button>
      </div>

      {/* Weekly Schedule Selector */}
      <div className="p-4 rounded-2xl glass-panel flex flex-wrap gap-2">
        {schedule.map((item, idx) => {
          const active = idx === selectedDayIdx;
          return (
            <button
              key={item.day}
              onClick={() => setSelectedDayIdx(idx)}
              className={`px-4 py-2.5 rounded-xl text-left transition cursor-pointer border ${
                active
                  ? 'bg-[#CCFF00] text-black border-[#CCFF00]'
                  : 'bg-white/[0.03] text-white/75 border-white/10 hover:border-white/25'
              }`}
            >
              <div className="font-mono-tech text-[10px] uppercase font-bold opacity-75">
                {item.day}
              </div>
              <div className="text-xs font-semibold truncate max-w-[140px]">{item.focus}</div>
            </button>
          );
        })}
      </div>

      {/* Daily Exercises with Live 2D/3D Animations */}
      {dayExercises.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={`${activeDay?.day}: ${activeDay?.focus}`}
          description="Scheduled active recovery day. Focus on hydration, mobility, and cold-plunge / sauna contrast therapy."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {dayExercises.map((ex) => (
            <div
              key={ex.id}
              onClick={() => setActiveExercise(ex)}
              className="p-4 rounded-2xl glass-panel hover:border-[#CCFF00]/50 transition cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/50 mb-2.5">
                  <span>#{ex.number} • {ex.category.toUpperCase()}</span>
                  <span className="text-[#CCFF00] flex items-center gap-1">
                    <Play className="w-3 h-3 fill-[#CCFF00]" /> 3D DEMO
                  </span>
                </div>

                <ExerciseCardPreview exerciseId={ex.id} />

                <h3 className="mt-3.5 font-display text-xl font-bold uppercase group-hover:text-[#CCFF00] transition">
                  {ex.name}
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  {ex.targetMuscles.primary.join(' • ')}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center font-mono-tech text-[11px]">
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  <div className="text-white/40 text-[9px]">SETS</div>
                  <div className="font-bold text-white">{ex.assignedSets}</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  <div className="text-white/40 text-[9px]">REPS</div>
                  <div className="font-bold text-[#CCFF00]">{ex.assignedReps}</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  <div className="text-white/40 text-[9px] flex items-center justify-center gap-1">
                    <Clock className="w-2.5 h-2.5" /> REST
                  </div>
                  <div className="font-bold text-white">{ex.assignedRest}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Interactive 3D Character Detail Modal */}
      <ExerciseDetailModal
        exercise={activeExercise}
        onClose={() => setActiveExercise(null)}
        onNavigate={(delta) => {
          if (!activeExercise || dayExercises.length === 0) return;
          const idx = dayExercises.findIndex((e) => e.id === activeExercise.id);
          const next = dayExercises[(idx + delta + dayExercises.length) % dayExercises.length];
          setActiveExercise(next);
        }}
      />
    </div>
  );
}
