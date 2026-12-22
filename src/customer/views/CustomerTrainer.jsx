import React, { useState } from 'react';
import { Calendar, CheckCircle2, Mail, Phone, Send, UserCheck } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { EmptyState } from '../../shared/PortalCharts';

export default function CustomerTrainer() {
  const { db, currentCustomer, submitSupportTicket } = useGym();
  const [requested, setRequested] = useState(false);

  if (!currentCustomer) return null;
  const trainer = db.trainers.find((t) => t.id === currentCustomer.trainerId);

  if (!trainer) {
    return (
      <EmptyState
        icon={UserCheck}
        title="No Personal Coach Assigned"
        description="Contact management in Support to request a 1-on-1 biomechanics or conditioning coach."
      />
    );
  }

  const handleRequestSession = () => {
    submitSupportTicket({
      memberId: currentCustomer.id,
      memberName: currentCustomer.name,
      subject: `1-on-1 Session Request with ${trainer.name}`,
      message: `Requesting a form check and next-phase progression session with Coach ${trainer.name}.`,
      rating: 5,
    });
    setRequested(true);
    setTimeout(() => setRequested(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="p-6 sm:p-8 rounded-3xl glass-panel flex flex-col md:flex-row gap-7 items-center md:items-start">
        <img
          src={trainer.avatar}
          alt={trainer.name}
          className="w-40 h-48 rounded-3xl object-cover object-top border border-[#CCFF00]/40 shrink-0"
        />
        <div className="flex-1 space-y-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase text-[#CCFF00]">
              <UserCheck className="w-3.5 h-3.5" />
              ASSIGNED MASTER COACH • {trainer.available ? 'AVAILABLE' : 'BOOKED'}
            </div>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
              {trainer.name}
            </h2>
            <div className="text-sm text-[#FF5500] font-medium">{trainer.role}</div>
            <div className="text-xs font-mono-tech text-white/55 mt-1">{trainer.experience}</div>
          </div>

          <p className="text-sm text-white/75 leading-relaxed">
            Specializing in <strong className="text-white">{trainer.specialty}</strong>. Works
            directly with your KINETIX telemetry to optimize weekly loading and recovery windows.
          </p>

          <div className="flex flex-wrap gap-4 text-xs font-mono-tech text-white/75 pt-2">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-[#CCFF00]" /> {trainer.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#CCFF00]" /> {trainer.phone}
            </span>
          </div>

          <button
            onClick={handleRequestSession}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
          >
            {requested ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> SESSION REQUEST SENT!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> REQUEST 1-ON-1 SESSION
              </>
            )}
          </button>
        </div>
      </div>

      {/* Trainer Weekly Schedule */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
          <Calendar className="w-4 h-4" /> COACH FLOOR SCHEDULE
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(trainer.schedule || []).map((slot, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="font-mono-tech text-xs text-[#CCFF00] font-bold">{slot.day}</div>
              <div className="mt-1 text-base font-bold text-white">{slot.time}</div>
              <div className="mt-1 text-xs text-white/60">{slot.focus}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
