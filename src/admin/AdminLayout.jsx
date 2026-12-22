import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  CalendarCheck,
  CreditCard,
  Dumbbell,
  ExternalLink,
  Inbox,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'memberships', label: 'Memberships', icon: CreditCard },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'trainers', label: 'Trainers', icon: UserCog },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  { id: 'payments', label: 'Payments (₹)', icon: IndianRupee },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'reports', label: 'Reports & Export', icon: BarChart3 },
  { id: 'website-requests', label: 'Request from Website', icon: Inbox },
];

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const { db, logout } = useGym();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const newRequestsCount = (db.websiteLeads || []).filter((l) => l.status === 'New').length;

  const handleLogout = () => {
    logout('admin');
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        <Link to="/" className="flex items-center gap-3 px-2 py-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-[#FF5500] text-white flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-extrabold tracking-[0.16em] text-sm text-white">
              KINETIX
            </div>
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#FF5500]">
              OWNER COMMAND
            </div>
          </div>
        </Link>

        <nav className="space-y-1">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onTabChange(tab.id);
                  setMobileOpen(false);
                }}
                className={`relative w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                  active ? 'text-black font-bold' : 'text-white/65 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="adminSidebarActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#CCFF00]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </span>
                {tab.id === 'website-requests' && newRequestsCount > 0 && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-md font-mono-tech text-[10px] font-bold shrink-0 ${
                      active ? 'bg-black text-[#CCFF00]' : 'bg-[#FF5500] text-white animate-pulse'
                    }`}
                  >
                    {newRequestsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-white/10">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/75 hover:text-[#CCFF00] transition"
        >
          <span>Main Gym Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/30 text-xs font-mono-tech uppercase text-[#ff8d5c] hover:bg-[#FF5500] hover:text-white transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out Admin
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#040508] text-white flex">
      <aside className="hidden lg:block w-64 shrink-0 border-r border-white/10 bg-[#080a10] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md lg:hidden flex"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              onClick={(e) => e.stopPropagation()}
              className="w-64 h-full bg-[#080a10] border-r border-white/15"
            >
              {sidebarContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 px-4 sm:px-8 py-4 bg-[#06070c]/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5500]">
                KINETIX CLUB MANAGEMENT SUITE
              </div>
              <div className="font-display text-lg font-bold uppercase text-white">
                {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {newRequestsCount > 0 && (
              <button
                onClick={() => onTabChange('website-requests')}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#FF5500]/15 border border-[#FF5500]/40 text-[11px] font-mono-tech text-[#ff9366] hover:bg-[#FF5500] hover:text-white transition cursor-pointer shrink-0"
                title="View Request from Website"
              >
                <Bell className="w-3.5 h-3.5 animate-bounce" />
                <span className="hidden sm:inline">
                  {newRequestsCount} NEW WEB REQUEST{newRequestsCount > 1 ? 'S' : ''}
                </span>
                <span className="sm:hidden">{newRequestsCount} NEW</span>
              </button>
            )}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[11px] font-mono-tech text-[#CCFF00]">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
              LIVE DB SYNC ({db.members.length} MEMBERS)
            </div>
            <div className="hidden sm:block px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
              <span className="font-semibold">{db.adminAccount.name}</span>
              <span className="ml-2 text-[10px] font-mono-tech text-[#FF5500]">OWNER</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
