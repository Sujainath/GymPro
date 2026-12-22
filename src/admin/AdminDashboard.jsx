import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DashboardSkeleton } from '../shared/PortalCharts';
import AdminLayout from './AdminLayout';
import AdminOverview from './views/AdminOverview';
import AdminMembers from './views/AdminMembers';
import AdminMemberships from './views/AdminMemberships';
import AdminAttendance from './views/AdminAttendance';
import AdminTrainers from './views/AdminTrainers';
import AdminWorkouts from './views/AdminWorkouts';
import AdminPayments from './views/AdminPayments';
import AdminNotifications from './views/AdminNotifications';
import AdminReports from './views/AdminReports';
import AdminWebsiteRequests from './views/AdminWebsiteRequests';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 380);
    return () => clearTimeout(t);
  }, []);

  const renderView = () => {
    switch (activeTab) {
      case 'members':
        return <AdminMembers />;
      case 'memberships':
        return <AdminMemberships />;
      case 'attendance':
        return <AdminAttendance />;
      case 'trainers':
        return <AdminTrainers />;
      case 'workouts':
        return <AdminWorkouts />;
      case 'payments':
        return <AdminPayments />;
      case 'notifications':
        return <AdminNotifications />;
      case 'reports':
        return <AdminReports />;
      case 'website-requests':
        return <AdminWebsiteRequests />;
      case 'overview':
      default:
        return <AdminOverview onNavigateTab={setActiveTab} />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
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
    </AdminLayout>
  );
}
