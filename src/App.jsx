import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GymProvider } from './context/GymContext';
import { useGym } from './context/gymStoreUtils';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExerciseLibrarySection from './components/ExerciseLibrarySection';
import ProgramsSection from './components/ProgramsSection';
import MembershipSection from './components/MembershipSection';
import TrainersSection from './components/TrainersSection';
import TransformationsAndChallenges from './components/TransformationsAndChallenges';
import TestimonialsFaqContact from './components/TestimonialsFaqContact';
import ExerciseDetailModal from './components/ExerciseDetailModal';
import JoinModal from './components/JoinModal';
import { EXERCISES } from './data/exercises';
import { CustomerLoginPage, CustomerRegisterPage } from './customer/CustomerAuthPages';
import CustomerDashboard from './customer/CustomerDashboard';
import AdminLoginPage from './admin/AdminLoginPage';
import AdminDashboard from './admin/AdminDashboard';

function MainWebsite() {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [joinPlan, setJoinPlan] = useState(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handleNavigateExercise = useCallback(
    (delta) => {
      if (!selectedExercise) return;
      const idx = EXERCISES.findIndex((ex) => ex.id === selectedExercise.id);
      if (idx === -1) return;
      const nextIdx = (idx + delta + EXERCISES.length) % EXERCISES.length;
      setSelectedExercise(EXERCISES[nextIdx]);
    },
    [selectedExercise]
  );

  return (
    <div className="relative min-h-screen bg-[#050507] text-white selection:bg-[#CCFF00] selection:text-black">
      <LoadingScreen />

      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#CCFF00] via-[#e2ff66] to-[#FF5500] origin-left z-50 pointer-events-none"
      />

      <div
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(204, 255, 0, 0.045), transparent 60%)`,
        }}
      />

      <Navbar onOpenJoin={(plan) => setJoinPlan(plan)} />

      <main>
        <HeroSection onOpenJoin={(plan) => setJoinPlan(plan)} />
        <AboutSection />
        <ExerciseLibrarySection onSelectExercise={(ex) => setSelectedExercise(ex)} />
        <ProgramsSection onSelectProgram={(prog) => setJoinPlan(prog)} />
        <MembershipSection onOpenJoin={(plan) => setJoinPlan(plan)} />
        <TrainersSection onBookTrainer={(label) => setJoinPlan(label)} />
        <TransformationsAndChallenges />
        <TestimonialsFaqContact />
      </main>

      <ExerciseDetailModal
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
        onNavigate={handleNavigateExercise}
      />

      {joinPlan && (
        <JoinModal key={joinPlan} planName={joinPlan} onClose={() => setJoinPlan(null)} />
      )}
    </div>
  );
}

function ProtectedRoute({ allowedRole, children }) {
  const { customerSession, adminSession } = useGym();
  const activeSession = allowedRole === 'admin' ? adminSession : customerSession;

  if (!activeSession?.user || activeSession.user.role !== allowedRole) {
    return <Navigate to={allowedRole === 'admin' ? '/admin/login' : '/login'} replace />;
  }

  return children;
}

export default function App() {
  return (
    <GymProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainWebsite />} />
          <Route path="/login" element={<CustomerLoginPage />} />
          <Route path="/register" element={<CustomerRegisterPage />} />
          <Route
            path="/customer/dashboard"
            element={
              <ProtectedRoute allowedRole="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GymProvider>
  );
}
