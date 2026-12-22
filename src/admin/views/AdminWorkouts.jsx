import React, { useState } from 'react';
import { CheckCircle2, Dumbbell, Plus, Send } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import ExerciseCardPreview from '../../components/ExerciseCardPreview';

export default function AdminWorkouts() {
  const { db, allExercises, upsertWorkoutPlan, assignWorkoutToMember } = useGym();

  const [assignMemberId, setAssignMemberId] = useState(db.members[0]?.id || '');
  const [assignWpId, setAssignWpId] = useState(db.workoutPlans[0]?.id || '');
  const [toast, setToast] = useState('');

  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanLevel, setNewPlanLevel] = useState('Intermediate');
  const [newPlanGoal, setNewPlanGoal] = useState('Hypertrophy');
  const [pickedExerciseId, setPickedExerciseId] = useState(allExercises[0].id);
  const [pickedSets, setPickedSets] = useState(4);
  const [pickedReps, setPickedReps] = useState('8–12');
  const [pickedRest, setPickedRest] = useState('75 sec');
  const [draftExercises, setDraftExercises] = useState([
    { exerciseId: 'bench-press', sets: 4, reps: '8–10', rest: '90 sec' },
    { exerciseId: 'pull-ups', sets: 4, reps: '8–10', rest: '90 sec' },
  ]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const addDraftExercise = () => {
    if (draftExercises.some((d) => d.exerciseId === pickedExerciseId)) return;
    setDraftExercises([
      ...draftExercises,
      { exerciseId: pickedExerciseId, sets: Number(pickedSets), reps: pickedReps, rest: pickedRest },
    ]);
  };

  const handleCreatePlan = (e) => {
    e.preventDefault();
    if (!newPlanName.trim() || draftExercises.length === 0) return;
    const ids = draftExercises.map((d) => d.exerciseId);
    upsertWorkoutPlan({
      name: newPlanName.trim(),
      level: newPlanLevel,
      goal: newPlanGoal,
      durationWeeks: 8,
      exercises: draftExercises,
      weeklySchedule: [
        { day: 'Monday', focus: `${newPlanGoal} Day A`, exerciseIds: ids },
        { day: 'Tuesday', focus: 'Active Mobility', exerciseIds: ['plank', 'face-pulls'] },
        { day: 'Wednesday', focus: `${newPlanGoal} Day B`, exerciseIds: ids },
        { day: 'Thursday', focus: 'Recovery', exerciseIds: [] },
        { day: 'Friday', focus: `${newPlanGoal} Peak`, exerciseIds: ids },
        { day: 'Saturday', focus: 'Core & Conditioning', exerciseIds: ['plank', 'crunches'] },
        { day: 'Sunday', focus: 'Rest', exerciseIds: [] },
      ],
    });
    setNewPlanName('');
    flash('New workout plan created with 3D exercise demonstrations!');
  };

  const handleAssign = (e) => {
    e.preventDefault();
    assignWorkoutToMember(assignMemberId, assignWpId);
    flash('Workout plan assigned & member notified!');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3.5 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-xs font-mono-tech text-[#CCFF00] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      {/* Assign Existing Plan */}
      <form
        onSubmit={handleAssign}
        className="p-6 rounded-3xl glass-panel-lime flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-mono-tech uppercase text-[#CCFF00] mb-1">
              Assign To Member
            </label>
            <select
              value={assignMemberId}
              onChange={(e) => setAssignMemberId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/15 text-sm"
            >
              {db.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-mono-tech uppercase text-[#CCFF00] mb-1">
              Select Workout Protocol
            </label>
            <select
              value={assignWpId}
              onChange={(e) => setAssignWpId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/15 text-sm"
            >
              {db.workoutPlans.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} ({w.level})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" /> ASSIGN TO CUSTOMER
        </button>
      </form>

      {/* Builder + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleCreatePlan} className="lg:col-span-7 p-6 rounded-3xl glass-panel space-y-4">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <Dumbbell className="w-4 h-4" /> BUILD CUSTOM WORKOUT PLAN
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              required
              placeholder="Plan Name (e.g. Upper/Lower Blast)"
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
            />
            <select
              value={newPlanGoal}
              onChange={(e) => setNewPlanGoal(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
            >
              <option>Hypertrophy</option>
              <option>Strength & Power</option>
              <option>Fat Loss</option>
              <option>Mobility</option>
            </select>
            <select
              value={newPlanLevel}
              onChange={(e) => setNewPlanLevel(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="text-[11px] font-mono-tech uppercase text-white/55">
              Add 3D Animated Exercise
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <select
                value={pickedExerciseId}
                onChange={(e) => setPickedExerciseId(e.target.value)}
                className="col-span-2 px-3 py-2 rounded-xl bg-black/80 border border-white/10 text-xs"
              >
                {allExercises.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    #{ex.number} {ex.name} ({ex.category})
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={pickedSets}
                onChange={(e) => setPickedSets(e.target.value)}
                placeholder="Sets"
                className="px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs"
              />
              <input
                value={pickedReps}
                onChange={(e) => setPickedReps(e.target.value)}
                placeholder="Reps"
                className="px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <input
                value={pickedRest}
                onChange={(e) => setPickedRest(e.target.value)}
                placeholder="Rest (e.g. 90 sec)"
                className="px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs w-40"
              />
              <button
                type="button"
                onClick={addDraftExercise}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#CCFF00] hover:text-black text-xs font-mono-tech font-bold transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> ADD EXERCISE
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-44 overflow-y-auto">
            {draftExercises.map((d, i) => {
              const ex = allExercises.find((e) => e.id === d.exerciseId);
              return (
                <div
                  key={d.exerciseId}
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold">
                    {i + 1}. {ex?.name}
                  </span>
                  <span className="font-mono-tech text-[#CCFF00]">
                    {d.sets} Sets × {d.reps} • {d.rest}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase cursor-pointer"
          >
            SAVE WORKOUT PROTOCOL
          </button>
        </form>

        {/* Live Exercise Animation Preview + Existing Plans */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-5 rounded-3xl glass-panel space-y-3">
            <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
              SELECTED EXERCISE ANIMATION PREVIEW
            </div>
            <ExerciseCardPreview exerciseId={pickedExerciseId} />
          </div>

          <div className="p-5 rounded-3xl glass-panel space-y-3">
            <div className="font-mono-tech text-[11px] uppercase text-white/55">
              ACTIVE WORKOUT LIBRARY ({db.workoutPlans.length})
            </div>
            {db.workoutPlans.map((w) => (
              <div key={w.id} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="font-semibold text-sm">{w.name}</div>
                <div className="text-[11px] font-mono-tech text-white/50">
                  {w.level} • {w.exercises?.length || 0} Exercises
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
