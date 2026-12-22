import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGym } from '../context/gymStoreUtils';
import { DashboardSkeleton } from '../shared/PortalCharts';
import CustomerLayout from './CustomerLayout';
import CustomerOverview from './views/CustomerOverview';
import CustomerProfile from './views/CustomerProfile';
import CustomerMembership from './views/CustomerMembership';
import CustomerWorkouts from './views/CustomerWorkouts';
import CustomerAttendance from './views/CustomerAttendance';
import CustomerProgress from './views/CustomerProgress';
import CustomerTrainer from './views/CustomerTrainer';
import CustomerNotifications from './views/CustomerNotifications';
import CustomerSupport from './views/CustomerSupport';

export default function CustomerDashboard() {
  const { db, currentCustomer } = useGym();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 380);
    return () => clearTimeout(t);
  }, []);

  const unreadCount = currentCustomer
    ? db.notifications.filter(
        (n) =>
          (n.targetMemberId === 'ALL' || n.targetMemberId === currentCustomer.id) &&
          !(n.readBy || []).includes(currentCustomer.id)
      ).length
    : 0;

  const renderView = () => {
    switch (activeTab) {
      case 'profile':
        return <CustomerProfile />;
      case 'membership':
        return <CustomerMembership />;
      case 'workouts':
        return <CustomerWorkouts />;
      case 'attendance':
        return <CustomerAttendance />;
      case 'progress':
        return <CustomerProgress />;
      case 'trainer':
        return <CustomerTrainer />;
      case 'notifications':
        return <CustomerNotifications />;
      case 'support':
        return <CustomerSupport />;
      case 'overview':
      default:
        return <CustomerOverview onNavigateTab={setActiveTab} />;
    }
  };

  return (
    <CustomerLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      unreadCount={unreadCount}
    >
      {loading ? (
        <DashboardSkeleton />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      )}
    </CustomerLayout>
  );
}
