import React from 'react';
import { Bell, Check, CheckCheck } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import { EmptyState } from '../../shared/PortalCharts';

export default function CustomerNotifications() {
  const { db, currentCustomer, markNotificationRead } = useGym();
  if (!currentCustomer) return null;

  const list = db.notifications.filter(
    (n) => n.targetMemberId === 'ALL' || n.targetMemberId === currentCustomer.id
  );

  const badgeStyles = {
    expiry: 'bg-[#FF5500]/20 text-[#FF5500] border-[#FF5500]/40',
    payment: 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/35',
    workout: 'bg-sky-400/15 text-sky-300 border-sky-400/35',
    reminder: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
    announcement: 'bg-white/10 text-white border-white/20',
  };

  const markAllRead = () => {
    list.forEach((n) => markNotificationRead(n.id, currentCustomer.id));
  };

  if (list.length === 0) {
    return (
      <EmptyState
        icon={Bell}
        title="You Are All Caught Up"
        description="Membership alerts, payment receipts, new workout notices, and club announcements will appear here."
      />
    );
  }

  return (
    <div className="max-w-4xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="font-mono-tech text-xs uppercase text-white/55">
          {list.length} TOTAL NOTIFICATIONS
        </div>
        <button
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-tech hover:border-[#CCFF00] transition cursor-pointer"
        >
          <CheckCheck className="w-4 h-4 text-[#CCFF00]" />
          MARK ALL READ
        </button>
      </div>

      <div className="space-y-3">
        {list.map((n) => {
          const isRead = (n.readBy || []).includes(currentCustomer.id);
          return (
            <div
              key={n.id}
              className={`p-5 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isRead
                  ? 'bg-white/[0.015] border-white/[0.06] opacity-70'
                  : 'glass-panel border-[#CCFF00]/35'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech uppercase border ${
                      badgeStyles[n.type] || badgeStyles.announcement
                    }`}
                  >
                    {n.type}
                  </span>
                  <span className="text-[11px] font-mono-tech text-white/45">{n.createdAt}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{n.title}</h3>
                <p className="text-sm text-white/70">{n.message}</p>
              </div>

              {!isRead && (
                <button
                  onClick={() => markNotificationRead(n.id, currentCustomer.id)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#CCFF00]/15 text-[#CCFF00] font-mono-tech text-[11px] font-bold hover:bg-[#CCFF00] hover:text-black transition cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> MARK READ
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
