import React, { useState } from 'react';
import { Bell, CheckCircle2, Send } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';

export default function AdminNotifications() {
  const { db, sendNotification } = useGym();
  const [targetMemberId, setTargetMemberId] = useState('ALL');
  const [type, setType] = useState('announcement');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    sendNotification({ targetMemberId, type, title, message });
    setTitle('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 2600);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={handleSend} className="lg:col-span-6 p-6 sm:p-8 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
            <Bell className="w-4 h-4" /> BROADCAST OR TARGET NOTIFICATION
          </div>
          {sent && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#CCFF00]">
              <CheckCircle2 className="w-4 h-4" /> DELIVERED TO PORTAL
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
              Recipient
            </label>
            <select
              value={targetMemberId}
              onChange={(e) => setTargetMemberId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
            >
              <option value="ALL">All Members (Club Broadcast)</option>
              {db.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
              Category
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
            >
              <option value="announcement">Club Announcement</option>
              <option value="expiry">Membership Expiry Reminder</option>
              <option value="workout">New Workout Notice</option>
              <option value="payment">Payment Reminder</option>
              <option value="reminder">Trainer Session Reminder</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
            Title
          </label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Weekend Strength Seminar / Renewal Notice"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
          />
        </div>

        <div>
          <label className="block text-[10px] font-mono-tech uppercase text-white/50 mb-1">
            Message
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write the message that will appear instantly inside the Customer Portal..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send className="w-4 h-4" /> SEND NOTIFICATION NOW
        </button>
      </form>

      <div className="lg:col-span-6 p-6 rounded-3xl glass-panel space-y-4">
        <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
          SENT NOTIFICATION LOG ({db.notifications.length})
        </div>
        <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
          {db.notifications.map((n) => {
            const targetName =
              n.targetMemberId === 'ALL'
                ? 'ALL MEMBERS'
                : db.members.find((m) => m.id === n.targetMemberId)?.name || 'Member';
            return (
              <div key={n.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono-tech">
                  <span className="text-[#CCFF00] uppercase">
                    {n.type} → {targetName}
                  </span>
                  <span className="text-white/45">{n.createdAt}</span>
                </div>
                <div className="font-semibold text-sm">{n.title}</div>
                <p className="text-xs text-white/60">{n.message}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
