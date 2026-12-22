import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, ShieldCheck, X } from 'lucide-react';
import { downloadInvoiceHtml, printInvoicePdf } from './exportDocuments';

export default function InvoiceReceiptModal({ payment, member, onClose }) {
  if (!payment) return null;

  const total = Number(payment.amount || 0);
  const baseAmount = Math.round(total / 1.18);
  const gstAmount = total - baseAmount;
  const isPaid = payment.status === 'Paid';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg rounded-3xl bg-[#0b0d13] border border-[#CCFF00]/40 overflow-hidden shadow-2xl"
        >
          {/* Top Branded Strip */}
          <div className="px-6 py-5 bg-[#07080c] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#CCFF00] text-black font-display font-black text-lg flex items-center justify-center">
                K
              </div>
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#CCFF00]">
                  OFFICIAL TAX INVOICE / RECEIPT
                </div>
                <h3 className="font-display text-xl font-extrabold uppercase text-white">
                  {payment.receiptNo}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white cursor-pointer"
              aria-label="Close receipt"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Status & Member Row */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs">
              <div>
                <div className="font-mono-tech text-[10px] uppercase text-white/45">Billed To</div>
                <div className="mt-1 font-semibold text-sm text-white">
                  {member?.name || 'KINETIX Member'}
                </div>
                <div className="text-white/60 mt-0.5">{member?.email}</div>
                {member?.phone && <div className="text-white/50 font-mono-tech">{member.phone}</div>}
              </div>

              <div className="text-right space-y-1">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-bold uppercase ${
                    isPaid
                      ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                      : 'bg-[#FF5500]/20 text-[#FF5500]'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" /> {payment.status}
                </span>
                <div className="text-white/60 font-mono-tech mt-1">Date: {payment.date}</div>
                <div className="text-white/60 font-mono-tech">Via: {payment.method}</div>
              </div>
            </div>

            {/* Line Item Breakdown */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5 text-xs font-mono-tech">
              <div className="flex justify-between text-white">
                <span className="font-semibold">KINETIX {payment.planName} Subscription</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-white/55">
                <span>Base Taxable Value</span>
                <span>₹{baseAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-white/55">
                <span>GST (18% Included)</span>
                <span>₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2.5 border-t border-white/10 flex justify-between text-base font-bold text-[#CCFF00]">
                <span>TOTAL PAID</span>
                <span className="font-numeric">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Download & Print Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => printInvoicePdf(payment, member)}
                className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-2 hover:bg-[#dcff4d] transition cursor-pointer"
              >
                <Printer className="w-4 h-4" /> SAVE AS PDF / PRINT
              </button>
              <button
                onClick={() => downloadInvoiceHtml(payment, member)}
                className="w-full py-3.5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#CCFF00] text-white font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#CCFF00]" /> DOWNLOAD INVOICE
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
