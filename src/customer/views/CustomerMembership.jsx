import React, { useState } from 'react';
import { Check, CheckCircle2, CreditCard, Download, FileText, Printer, RefreshCw } from 'lucide-react';
import { useGym } from '../../context/gymStoreUtils';
import InvoiceReceiptModal from '../../shared/InvoiceReceiptModal';
import { downloadInvoiceHtml, printInvoicePdf } from '../../shared/exportDocuments';

export default function CustomerMembership() {
  const { db, currentCustomer, renewOrAssignMembership } = useGym();
  const [selectedPlanId, setSelectedPlanId] = useState(currentCustomer?.planId || 'plan-pro');
  const [latestReceipt, setLatestReceipt] = useState(null);
  const [activeReceipt, setActiveReceipt] = useState(null);

  if (!currentCustomer) return null;

  const activePlan = db.plans.find((p) => p.id === currentCustomer.planId);
  const myPayments = db.payments.filter((p) => p.memberId === currentCustomer.id);

  const handleRenew = () => {
    const payment = renewOrAssignMembership(
      currentCustomer.id,
      selectedPlanId,
      null,
      'UPI Instant'
    );
    setLatestReceipt(payment);
  };

  return (
    <div className="space-y-6">
      {/* Current Plan Summary */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel-lime flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/35 font-mono-tech text-[11px] uppercase text-[#CCFF00]">
            <CreditCard className="w-3.5 h-3.5" />
            STATUS: {currentCustomer.status}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
            {activePlan?.name || 'Custom'} MEMBERSHIP
          </h2>
          <p className="text-sm text-white/70">{activePlan?.tagline}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono-tech">
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10">
            <div className="text-white/45 uppercase">Start Date</div>
            <div className="mt-1 text-sm font-bold text-white">{currentCustomer.planStartDate}</div>
          </div>
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10">
            <div className="text-white/45 uppercase">Expiry Date</div>
            <div className="mt-1 text-sm font-bold text-[#CCFF00]">
              {currentCustomer.planExpiryDate}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10 col-span-2 sm:col-span-1">
            <div className="text-white/45 uppercase">Tariff</div>
            <div className="mt-1 text-sm font-bold text-white">
              ₹{(activePlan?.price || 0).toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      {/* Renew / Upgrade Option */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#CCFF00]">
              INSTANT RENEWAL & UPGRADE
            </div>
            <h3 className="font-display text-2xl font-bold uppercase mt-1">
              EXTEND OR SWITCH PLAN
            </h3>
          </div>
          {latestReceipt && (
            <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/40 text-xs font-mono-tech text-[#CCFF00]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>PAID ₹{latestReceipt.amount.toLocaleString('en-IN')} ({latestReceipt.receiptNo})</span>
              <button
                type="button"
                onClick={() => printInvoicePdf(latestReceipt, currentCustomer)}
                className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#CCFF00] text-black font-bold cursor-pointer"
              >
                <Printer className="w-3 h-3" /> PDF
              </button>
              <button
                type="button"
                onClick={() => downloadInvoiceHtml(latestReceipt, currentCustomer)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/40 border border-[#CCFF00]/40 text-[#CCFF00] font-bold cursor-pointer"
              >
                <Download className="w-3 h-3" /> DOWNLOAD
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {db.plans.map((p) => {
            const active = selectedPlanId === p.id;
            return (
              <div
                key={p.id}
                onClick={() => setSelectedPlanId(p.id)}
                className={`p-5 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'bg-[#CCFF00]/10 border-[#CCFF00]'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold uppercase">{p.name}</span>
                    {active && <Check className="w-4 h-4 text-[#CCFF00]" />}
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold text-white">
                    ₹{p.price.toLocaleString('en-IN')}
                    <span className="text-xs font-mono-tech text-white/50"> / {p.durationDays}d</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-white/65">
                    {(p.features || []).map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleRenew}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          RENEW / ACTIVATE SELECTED PLAN NOW
        </button>
      </div>

      {/* Payment History Table */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel space-y-4">
        <div className="font-mono-tech text-xs uppercase text-[#CCFF00]">
          PAYMENT & INVOICE HISTORY
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-tech uppercase text-white/45">
                <th className="py-3 pr-4">Receipt #</th>
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Method</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {myPayments.map((pay) => (
                <tr key={pay.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4 font-mono-tech text-xs text-white/80">
                    {pay.receiptNo}
                  </td>
                  <td className="py-3.5 pr-4 font-medium">{pay.planName}</td>
                  <td className="py-3.5 pr-4 text-xs font-mono-tech text-white/60">{pay.date}</td>
                  <td className="py-3.5 pr-4 text-xs text-white/65">{pay.method}</td>
                  <td className="py-3.5 pr-4 font-bold text-white">
                    ₹{pay.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`text-[10px] font-mono-tech px-2.5 py-1 rounded-full uppercase font-bold ${
                        pay.status === 'Paid'
                          ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                          : 'bg-[#FF5500]/20 text-[#FF5500]'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => setActiveReceipt(pay)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/15 hover:border-[#CCFF00] text-[11px] font-mono-tech text-white hover:text-[#CCFF00] transition cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" /> DOWNLOAD
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Professional Tax Invoice / Receipt Modal */}
      <InvoiceReceiptModal
        payment={activeReceipt}
        member={currentCustomer}
        onClose={() => setActiveReceipt(null)}
      />
    </div>
  );
}
