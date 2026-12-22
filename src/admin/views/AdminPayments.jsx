import React, { useMemo, useState } from 'react';
import { CheckCircle2, FileText, IndianRupee, Plus } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import InvoiceReceiptModal from '../../shared/InvoiceReceiptModal';

export default function AdminPayments() {
  const { db, recordPayment, markPaymentPaid } = useGym();
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [receiptModal, setReceiptModal] = useState(null);

  const [form, setForm] = useState({
    memberId: db.members[0]?.id || '',
    planName: 'Pro Renewal',
    amount: 5999,
    method: 'UPI / Razorpay',
    status: 'Paid',
  });

  const filtered = useMemo(() => {
    return db.payments.filter((p) => {
      const okStatus = statusFilter === 'All' || p.status === statusFilter;
      const okFrom = !fromDate || p.date >= fromDate;
      const okTo = !toDate || p.date <= toDate;
      return okStatus && okFrom && okTo;
    });
  }, [db.payments, statusFilter, fromDate, toDate]);

  const totalCollected = filtered
    .filter((p) => p.status === 'Paid')
    .reduce((s, p) => s + Number(p.amount || 0), 0);
  const totalPending = filtered
    .filter((p) => p.status === 'Pending')
    .reduce((s, p) => s + Number(p.amount || 0), 0);

  const handleRecord = (e) => {
    e.preventDefault();
    recordPayment(form);
  };

  return (
    <div className="space-y-6">
      {/* Revenue Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass-panel-lime">
          <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
            COLLECTED REVENUE (FILTERED)
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-[#FF5500]">
            PENDING RECEIVABLES
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            ₹{totalPending.toLocaleString('en-IN')}
          </div>
        </div>
        <div className="p-5 rounded-2xl glass-panel">
          <div className="font-mono-tech text-[11px] uppercase text-white/50">
            TOTAL TRANSACTIONS
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold text-white">
            {filtered.length}
          </div>
        </div>
      </div>

      {/* Record Payment Form */}
      <form onSubmit={handleRecord} className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase text-[#CCFF00]">
          <IndianRupee className="w-4 h-4" /> RECORD NEW PAYMENT (INR)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          <select
            value={form.memberId}
            onChange={(e) => setForm({ ...form, memberId: e.target.value })}
            className="px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
          >
            {db.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <input
            required
            value={form.planName}
            onChange={(e) => setForm({ ...form, planName: e.target.value })}
            placeholder="Description / Plan"
            className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
          />
          <input
            required
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="Amount (₹)"
            className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-sm"
          />
          <select
            value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}
            className="px-3 py-2.5 rounded-xl bg-black/80 border border-white/10 text-sm"
          >
            <option>UPI / Razorpay</option>
            <option>Credit Card</option>
            <option>Bank Transfer</option>
            <option>Cash Counter</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> RECORD
          </button>
        </div>
      </form>

      {/* Date Filter + Table */}
      <div className="p-6 rounded-3xl glass-panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {['All', 'Paid', 'Pending'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border ${
                  statusFilter === st
                    ? 'bg-[#CCFF00] text-black border-[#CCFF00] font-bold'
                    : 'bg-white/[0.03] text-white/65 border-white/10'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
            <span className="text-white/45">FROM:</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/10"
            />
            <span className="text-white/45">TO:</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-black/60 border border-white/10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                <th className="py-3 pr-4">Receipt #</th>
                <th className="py-3 pr-4">Member</th>
                <th className="py-3 pr-4">Plan / Item</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((p) => {
                const mem = db.members.find((m) => m.id === p.memberId);
                return (
                  <tr key={p.id}>
                    <td className="py-3 pr-4 font-mono-tech text-xs">{p.receiptNo}</td>
                    <td className="py-3 pr-4 font-semibold">{mem?.name || 'Member'}</td>
                    <td className="py-3 pr-4 text-xs text-white/75">{p.planName}</td>
                    <td className="py-3 pr-4 font-mono-tech text-xs text-white/55">{p.date}</td>
                    <td className="py-3 pr-4 font-bold">₹{p.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                          p.status === 'Paid'
                            ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                            : 'bg-[#FF5500]/20 text-[#FF5500]'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      {p.status === 'Pending' && (
                        <button
                          onClick={() => markPaymentPaid(p.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#CCFF00]/15 text-[#CCFF00] text-[11px] font-mono-tech font-bold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" /> MARK PAID
                        </button>
                      )}
                      <button
                        onClick={() => setReceiptModal({ payment: p, member: mem })}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-[11px] font-mono-tech hover:border-[#CCFF00] cursor-pointer"
                      >
                        <FileText className="w-3 h-3" /> RECEIPT
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Professional Invoice / Receipt Modal */}
      <InvoiceReceiptModal
        payment={receiptModal?.payment}
        member={receiptModal?.member}
        onClose={() => setReceiptModal(null)}
      />
    </div>
  );
}
