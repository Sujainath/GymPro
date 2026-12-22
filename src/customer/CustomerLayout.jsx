import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CalendarCheck,
  CreditCard,
  Dumbbell,
  ExternalLink,
  HeadphonesIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  TrendingUp,
  User,
  UserCheck,
  X,
} from 'lucide-react';
import { useGym } from '../context/gymStoreUtils';

const CUSTOMER_TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'membership', label: 'My Membership', icon: CreditCard },
  { id: 'workouts', label: 'My Workouts', icon: Dumbbell },
  { id: 'attendance', label: 'My Attendance', icon: CalendarCheck },
  { id: 'progress', label: 'My Progress', icon: TrendingUp },
  { id: 'trainer', label: 'My Trainer', icon: UserCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'support', label: 'Support', icon: HeadphonesIcon },
];

export default function CustomerLayout({ activeTab, onTabChange, unreadCount, children }) {
  const { currentCustomer, logout } = useGym();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout('customer');
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 px-2 py-2 mb-6 group">
          <div className="w-9 h-9 rounded-xl bg-[#CCFF00] text-black font-display font-black text-lg flex items-center justify-center">
            K
          </div>
          <div>
            <div className="font-display font-extrabold tracking-[0.16em] text-sm text-white">
              KINETIX
            </div>
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#CCFF00]">
              MEMBER PORTAL
            </div>
          </div>
        </Link>

        {/* Nav Items */}
        <nav className="space-y-1">
          {CUSTOMER_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onTabChange(tab.id);
                  setMobileOpen(false);
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                  active ? 'text-black font-bold' : 'text-white/65 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="customerSidebarActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#CCFF00]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </span>
                {tab.id === 'notifications' && unreadCount > 0 && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-md font-mono-tech text-[10px] font-bold ${
                      active ? 'bg-black text-[#CCFF00]' : 'bg-[#FF5500] text-white'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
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
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050507] text-white flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-white/10 bg-[#080a0f]/95 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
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
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-64 h-full bg-[#080a0f] border-r border-white/15"
            >
              {sidebarContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 px-4 sm:px-8 py-4 bg-[#06070b]/85 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                KINETIX MEMBER HUB
              </div>
              <div className="font-display text-lg font-bold uppercase text-white">
                {CUSTOMER_TABS.find((t) => t.id === activeTab)?.label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onTabChange('notifications')}
              className="relative p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#CCFF00]/50 transition cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-white/80" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF5500] text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-2xl bg-white/[0.04] border border-white/10">
              <img
                src={currentCustomer?.avatar || '/images/transform-after.jpg'}
                alt={currentCustomer?.name}
                className="w-7 h-7 rounded-full object-cover border border-[#CCFF00]/50"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold leading-none">{currentCustomer?.name}</div>
                <div className="text-[10px] font-mono-tech text-[#CCFF00] mt-0.5">
                  {currentCustomer?.status}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
