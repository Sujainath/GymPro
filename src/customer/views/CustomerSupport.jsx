import React, { useState } from 'react';
import { CheckCircle2, HeadphonesIcon, Send, Star } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

export default function CustomerSupport() {
  const { db, currentCustomer, submitSupportTicket } = useGym();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);

  if (!currentCustomer) return null;

  const myTickets = db.supportTickets.filter((t) => t.memberId === currentCustomer.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitSupportTicket({
      memberId: currentCustomer.id,
      memberName: currentCustomer.name,
      subject,
      message,
      rating,
    });
    setSubject('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <HeadphonesIcon className="w-4 h-4" /> CONTACT GYM MANAGEMENT & FEEDBACK
          </div>
          {sent && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#CCFF00]">
              <CheckCircle2 className="w-4 h-4" /> TICKET SUBMITTED
            </span>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
            Subject / Query Type
          </label>
          <input
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Equipment feedback, locker request, or trainer change"
            className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1.5">
            Details
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your query, complaint, or club feedback..."
            className="w-full px-4 py-3 rounded-xl bg-black/55 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-2">
            Club Experience Rating
          </label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 cursor-pointer"
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= rating ? 'fill-[#CCFF00] text-[#CCFF00]' : 'text-white/30'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
        >
          <Send className="w-4 h-4" /> SUBMIT TO MANAGEMENT
        </button>
      </form>

      <div className="lg:col-span-5 p-6 rounded-3xl glass-panel space-y-4">
        <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
          YOUR SUBMITTED QUERIES ({myTickets.length})
        </div>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {myTickets.map((t) => (
            <div key={t.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono-tech">
                <span className="text-[#CCFF00]">{t.status}</span>
                <span className="text-white/45">{t.createdAt}</span>
              </div>
              <div className="font-semibold text-sm">{t.subject}</div>
              <p className="text-xs text-white/65">{t.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
