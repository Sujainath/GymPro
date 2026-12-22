import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Phone, Sparkles, User, X } from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

export default function JoinModal({ planName, onClose }) {
  const { submitWebsiteLead } = useGym();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');

  if (!planName) return null;

  const handleJoin = (e) => {
    e.preventDefault();
    submitWebsiteLead({
      name,
      mobile,
      protocolOrPlan: planName,
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-3xl bg-[#0b0d13] border border-[#CCFF00]/35 p-7 shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#CCFF00] mx-auto" />
              <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                Request Sent to Club Admin
              </h3>
              <p className="text-sm text-white/70">
                Thank you, <strong>{name}</strong>! Your request for{' '}
                <strong className="text-[#CCFF00]">{planName}</strong> has been received. Our
                coach will call you on <span className="text-white">{mobile}</span> shortly.
              </p>
              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-display font-bold text-sm uppercase cursor-pointer"
              >
                RETURN TO CLUB
              </button>
            </div>
          ) : (
            <form onSubmit={handleJoin} className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] font-mono-tech text-[10px] uppercase">
                <Sparkles className="w-3 h-3" />
                INSTANT PROTOCOL ENQUIRY
              </div>
              <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                START: {planName}
              </h3>
              <p className="text-xs text-white/60">
                Enter your name and mobile number—our team will contact you directly from the
                KINETIX Admin Desk.
              </p>

              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Sharma"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech uppercase text-white/55 mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    required
                    type="tel"
                    pattern="[0-9+\-\s]{8,15}"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-[#CCFF00] focus:outline-none text-sm text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#CCFF00] text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#dcff4d] transition cursor-pointer"
              >
                SUBMIT REQUEST TO ADMIN
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
