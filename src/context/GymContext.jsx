import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { EXERCISES } from '../data/exercises';
import {
  GymContext,
  createMockJwt,
  decodeMockJwt,
  hashPassword,
} from './gymStoreUtils';

const STORAGE_KEY = 'kinetix_gym_db_v1';
const CUSTOMER_SESSION_KEY = 'kinetix_customer_session_v1';
const ADMIN_SESSION_KEY = 'kinetix_admin_session_v1';
const CHANNEL_NAME = 'kinetix_portal_sync_v1';

function isoDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildInitialDatabase() {
  const today = isoDateOffset(0);
  const demoCustomerHash = hashPassword('Member@123');
  const demoAdminHash = hashPassword('Admin@123');

  return {
    adminAccount: {
      id: 'admin-1',
      name: 'Vikram Oberoi',
      title: 'Founder & Managing Director',
      email: 'admin@kinetix.fit',
      passwordHash: demoAdminHash,
      role: 'admin',
    },

    plans: [
      {
        id: 'plan-basic',
        name: 'Basic',
        price: 3499,
        durationDays: 30,
        tagline: 'Essential Iron & Turf Access',
        color: '#94a3b8',
        features: ['24/7 Biometric Floor Access', '25-Exercise 3D Lab App', 'Locker & Rain Showers'],
      },
      {
        id: 'plan-pro',
        name: 'Pro',
        price: 5999,
        durationDays: 30,
        tagline: 'Complete Strength + Recovery Suite',
        color: '#CCFF00',
        features: ['Unlimited Group Labs', 'Cold Plunge & Infrared Sauna', 'Monthly 1-on-1 Biomechanics'],
      },
      {
        id: 'plan-premium',
        name: 'Premium',
        price: 8999,
        durationDays: 90,
        tagline: 'Quarterly Performance Transformation',
        color: '#38bdf8',
        features: ['All Pro Benefits', '4 Private PT Sessions / Mo', 'InBody 970 Scans & Mobility Lab'],
      },
      {
        id: 'plan-elite',
        name: 'Elite',
        price: 12999,
        durationDays: 30,
        tagline: 'Private Coaching & Concierge Lab',
        color: '#FF5500',
        features: ['8 Private PT Sessions / Mo', 'Private Locker & Laundry Valet', 'Bloodwork & Custom Nutrition'],
      },
    ],

    trainers: [
      {
        id: 'tr-1',
        name: 'Marcus Vance',
        role: 'Head of Strength & Biomechanics',
        specialty: 'Powerlifting & Structural Hypertrophy',
        experience: '12 Years • CSCS, USAW-L2',
        email: 'marcus.vance@kinetix.fit',
        phone: '+91 98201 44120',
        avatar: '/images/trainer-1.jpg',
        available: true,
        schedule: [
          { day: 'Mon / Wed / Fri', time: '06:30 AM – 12:30 PM', focus: 'Barbell & Force Velocity' },
          { day: 'Tue / Thu', time: '04:00 PM – 08:30 PM', focus: '1-on-1 Strength Audits' },
        ],
      },
      {
        id: 'tr-2',
        name: 'Elena Rostova',
        role: 'Director of Hypertrophy & Mobility',
        specialty: 'Body Recomposition & Joint Longevity',
        experience: '9 Years • NASM-PES, FRCms',
        email: 'elena.rostova@kinetix.fit',
        phone: '+91 98201 44188',
        avatar: '/images/trainer-2.jpg',
        available: true,
        schedule: [
          { day: 'Mon / Thu', time: '07:00 AM – 01:00 PM', focus: 'Hypertrophy & Posture' },
          { day: 'Tue / Sat', time: '03:00 PM – 07:30 PM', focus: 'Mobility & Sculpting' },
        ],
      },
      {
        id: 'tr-3',
        name: 'Devon Kane',
        role: 'Metabolic & Athletic Conditioning Lead',
        specialty: 'HIIT Turf & Hybrid Endurance',
        experience: '11 Years • EXOS-XPS',
        email: 'devon.kane@kinetix.fit',
        phone: '+91 98201 44290',
        avatar: '/images/trainer-3.jpg',
        available: true,
        schedule: [
          { day: 'Daily (Excl. Sun)', time: '05:30 AM – 10:30 AM', focus: 'VO2 & Sled Conditioning' },
          { day: 'Wed / Fri', time: '05:00 PM – 09:00 PM', focus: 'Hybrid Athlete Prep' },
        ],
      },
    ],

    workoutPlans: [
      {
        id: 'wp-hypertrophy',
        name: 'Anatomical Hypertrophy Split',
        level: 'Intermediate',
        goal: 'Muscle Hypertrophy',
        durationWeeks: 10,
        weeklySchedule: [
          { day: 'Monday', focus: 'Chest & Triceps Push', exerciseIds: ['bench-press', 'incline-dumbbell-press', 'cable-fly', 'tricep-pushdown'] },
          { day: 'Tuesday', focus: 'Back & Biceps Pull', exerciseIds: ['pull-ups', 'lat-pulldown', 'seated-cable-row', 'dumbbell-bicep-curl'] },
          { day: 'Wednesday', focus: 'Active Recovery & Core', exerciseIds: ['plank', 'crunches', 'face-pulls'] },
          { day: 'Thursday', focus: 'Lower Body Power', exerciseIds: ['squats', 'leg-press', 'leg-extension', 'leg-curl'] },
          { day: 'Friday', focus: 'Shoulders & Arms Sculpt', exerciseIds: ['shoulder-press', 'lateral-raises', 'hammer-curl', 'overhead-tricep-extension'] },
          { day: 'Saturday', focus: 'Posterior Chain & Lunges', exerciseIds: ['deadlift', 'lunges', 'barbell-curl'] },
          { day: 'Sunday', focus: 'Thermal Contrast Recovery', exerciseIds: [] },
        ],
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8–10', rest: '90 sec' },
          { exerciseId: 'incline-dumbbell-press', sets: 4, reps: '10–12', rest: '75 sec' },
          { exerciseId: 'cable-fly', sets: 3, reps: '12–15', rest: '60 sec' },
          { exerciseId: 'pull-ups', sets: 4, reps: '8–10', rest: '90 sec' },
          { exerciseId: 'squats', sets: 4, reps: '6–8', rest: '120 sec' },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12–15', rest: '60 sec' },
        ],
      },
      {
        id: 'wp-strength',
        name: 'Titan Strength Foundation',
        level: 'Advanced',
        goal: 'Strength & Power',
        durationWeeks: 12,
        weeklySchedule: [
          { day: 'Monday', focus: 'Heavy Squat & Quads', exerciseIds: ['squats', 'leg-press', 'lunges', 'plank'] },
          { day: 'Tuesday', focus: 'Heavy Bench & Shoulders', exerciseIds: ['bench-press', 'shoulder-press', 'bench-dips'] },
          { day: 'Wednesday', focus: 'Mobility & Core', exerciseIds: ['plank', 'crunches'] },
          { day: 'Thursday', focus: 'Deadlift & Back Thickness', exerciseIds: ['deadlift', 'seated-cable-row', 'lat-pulldown'] },
          { day: 'Friday', focus: 'Upper Hypertrophy Accessory', exerciseIds: ['incline-dumbbell-press', 'barbell-curl', 'face-pulls'] },
          { day: 'Saturday', focus: 'Posterior Hamstrings & Arms', exerciseIds: ['leg-curl', 'hammer-curl', 'overhead-tricep-extension'] },
          { day: 'Sunday', focus: 'Rest & Recovery', exerciseIds: [] },
        ],
        exercises: [
          { exerciseId: 'squats', sets: 5, reps: '5', rest: '150 sec' },
          { exerciseId: 'bench-press', sets: 5, reps: '5', rest: '120 sec' },
          { exerciseId: 'deadlift', sets: 4, reps: '4–5', rest: '180 sec' },
          { exerciseId: 'shoulder-press', sets: 4, reps: '6–8', rest: '90 sec' },
          { exerciseId: 'seated-cable-row', sets: 4, reps: '8–10', rest: '90 sec' },
        ],
      },
      {
        id: 'wp-sculpt',
        name: 'Lean Athletic Conditioning',
        level: 'Beginner',
        goal: 'Fat Loss & Conditioning',
        durationWeeks: 8,
        weeklySchedule: [
          { day: 'Monday', focus: 'Full Body Circuit A', exerciseIds: ['push-ups', 'lat-pulldown', 'lunges', 'plank'] },
          { day: 'Tuesday', focus: 'Upper Sculpt', exerciseIds: ['lateral-raises', 'front-raises', 'dumbbell-bicep-curl', 'tricep-pushdown'] },
          { day: 'Wednesday', focus: 'Core & Posture', exerciseIds: ['plank', 'crunches', 'face-pulls'] },
          { day: 'Thursday', focus: 'Lower Engine', exerciseIds: ['leg-press', 'leg-extension', 'leg-curl'] },
          { day: 'Friday', focus: 'Full Body Circuit B', exerciseIds: ['incline-dumbbell-press', 'seated-cable-row', 'bench-dips'] },
          { day: 'Saturday', focus: 'Active Conditioning', exerciseIds: ['lunges', 'crunches'] },
          { day: 'Sunday', focus: 'Rest & Sauna', exerciseIds: [] },
        ],
        exercises: [
          { exerciseId: 'push-ups', sets: 3, reps: '15', rest: '45 sec' },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '12', rest: '60 sec' },
          { exerciseId: 'lunges', sets: 3, reps: '12 / leg', rest: '60 sec' },
          { exerciseId: 'lateral-raises', sets: 3, reps: '15', rest: '45 sec' },
          { exerciseId: 'plank', sets: 3, reps: '60 sec', rest: '45 sec' },
        ],
      },
    ],

    members: [
      {
        id: 'mem-1',
        name: 'Arjun Mehta',
        email: 'arjun@kinetix.fit',
        passwordHash: demoCustomerHash,
        phone: '+91 98112 34091',
        avatar: '/images/transform-after.jpg',
        age: 29,
        heightCm: 179,
        weightKg: 76.4,
        goal: 'Lean Muscle Hypertrophy',
        emergencyContact: 'Rohan Mehta (+91 98112 90011)',
        planId: 'plan-pro',
        planStartDate: isoDateOffset(-22),
        planExpiryDate: isoDateOffset(8), // expiring soon -> triggers expiry alert!
        status: 'Active',
        trainerId: 'tr-1',
        workoutPlanId: 'wp-hypertrophy',
        joinedAt: isoDateOffset(-120),
        upcomingSession: `${isoDateOffset(1)} at 07:00 AM — Chest & Bar Velocity Check`,
        measurements: { chestCm: 104, waistCm: 79, armsCm: 39.5, thighsCm: 59, bodyFatPct: 11.8 },
        weightHistory: [
          { date: isoDateOffset(-75), weight: 81.2 },
          { date: isoDateOffset(-60), weight: 80.1 },
          { date: isoDateOffset(-45), weight: 78.9 },
          { date: isoDateOffset(-30), weight: 77.6 },
          { date: isoDateOffset(-15), weight: 76.9 },
          { date: today, weight: 76.4 },
        ],
        completedWorkouts: [
          { date: isoDateOffset(-3), workoutName: 'Back & Biceps Pull', exercisesCount: 4 },
          { date: isoDateOffset(-2), workoutName: 'Lower Body Power', exercisesCount: 4 },
          { date: isoDateOffset(-1), workoutName: 'Shoulders & Arms Sculpt', exercisesCount: 4 },
        ],
        membershipHistory: [
          { planName: 'Basic', startDate: isoDateOffset(-120), expiryDate: isoDateOffset(-90), amount: 3499 },
          { planName: 'Pro', startDate: isoDateOffset(-22), expiryDate: isoDateOffset(8), amount: 5999 },
        ],
      },
      {
        id: 'mem-2',
        name: 'Priya Sharma',
        email: 'priya@kinetix.fit',
        passwordHash: demoCustomerHash,
        phone: '+91 98450 22104',
        avatar: '/images/trainer-2.jpg',
        age: 27,
        heightCm: 166,
        weightKg: 58.2,
        goal: 'Fat Loss & Athletic Toning',
        emergencyContact: 'Neha Sharma (+91 98450 22199)',
        planId: 'plan-elite',
        planStartDate: isoDateOffset(-10),
        planExpiryDate: isoDateOffset(20),
        status: 'Active',
        trainerId: 'tr-2',
        workoutPlanId: 'wp-sculpt',
        joinedAt: isoDateOffset(-90),
        upcomingSession: `${isoDateOffset(2)} at 06:00 PM — Mobility & Upper Sculpt`,
        measurements: { chestCm: 89, waistCm: 66, armsCm: 29, thighsCm: 53, bodyFatPct: 18.2 },
        weightHistory: [
          { date: isoDateOffset(-45), weight: 61.5 },
          { date: isoDateOffset(-20), weight: 59.6 },
          { date: today, weight: 58.2 },
        ],
        completedWorkouts: [
          { date: isoDateOffset(-1), workoutName: 'Full Body Circuit A', exercisesCount: 4 },
        ],
        membershipHistory: [
          { planName: 'Elite', startDate: isoDateOffset(-10), expiryDate: isoDateOffset(20), amount: 12999 },
        ],
      },
      {
        id: 'mem-3',
        name: 'Kabir Malhotra',
        email: 'kabir@kinetix.fit',
        passwordHash: demoCustomerHash,
        phone: '+91 99001 77320',
        avatar: '/images/trainer-3.jpg',
        age: 34,
        heightCm: 183,
        weightKg: 86.0,
        goal: 'Powerlifting & Maximal Strength',
        emergencyContact: 'Simran Malhotra (+91 99001 77321)',
        planId: 'plan-premium',
        planStartDate: isoDateOffset(-95),
        planExpiryDate: isoDateOffset(-5),
        status: 'Expired',
        trainerId: 'tr-1',
        workoutPlanId: 'wp-strength',
        joinedAt: isoDateOffset(-180),
        upcomingSession: 'Pending Renewal',
        measurements: { chestCm: 112, waistCm: 85, armsCm: 42, thighsCm: 64, bodyFatPct: 14.5 },
        weightHistory: [
          { date: isoDateOffset(-30), weight: 85.4 },
          { date: today, weight: 86.0 },
        ],
        completedWorkouts: [],
        membershipHistory: [
          { planName: 'Premium', startDate: isoDateOffset(-95), expiryDate: isoDateOffset(-5), amount: 8999 },
        ],
      },
      {
        id: 'mem-4',
        name: 'Ananya Verma',
        email: 'ananya@kinetix.fit',
        passwordHash: demoCustomerHash,
        phone: '+91 97654 11223',
        avatar: '/images/trainer-2.jpg',
        age: 25,
        heightCm: 164,
        weightKg: 56.0,
        goal: 'Core Strength & Posture',
        emergencyContact: 'Rajesh Verma (+91 97654 11200)',
        planId: 'plan-basic',
        planStartDate: isoDateOffset(-4),
        planExpiryDate: isoDateOffset(26),
        status: 'Active',
        trainerId: 'tr-3',
        workoutPlanId: 'wp-sculpt',
        joinedAt: isoDateOffset(-4),
        upcomingSession: `${isoDateOffset(1)} at 08:00 AM — Movement Screen`,
        measurements: { chestCm: 86, waistCm: 64, armsCm: 27, thighsCm: 51, bodyFatPct: 19.0 },
        weightHistory: [{ date: today, weight: 56.0 }],
        completedWorkouts: [],
        membershipHistory: [
          { planName: 'Basic', startDate: isoDateOffset(-4), expiryDate: isoDateOffset(26), amount: 3499 },
        ],
      },
    ],

    attendance: [
      { id: 'att-1', memberId: 'mem-1', date: today, checkIn: '06:42 AM', checkOut: '08:05 AM', status: 'Checked Out' },
      { id: 'att-2', memberId: 'mem-2', date: today, checkIn: '07:15 AM', checkOut: null, status: 'Checked In' },
      { id: 'att-3', memberId: 'mem-4', date: today, checkIn: '08:10 AM', checkOut: '09:12 AM', status: 'Checked Out' },
      { id: 'att-4', memberId: 'mem-1', date: isoDateOffset(-1), checkIn: '06:50 AM', checkOut: '08:15 AM', status: 'Checked Out' },
      { id: 'att-5', memberId: 'mem-1', date: isoDateOffset(-2), checkIn: '07:05 AM', checkOut: '08:20 AM', status: 'Checked Out' },
      { id: 'att-6', memberId: 'mem-2', date: isoDateOffset(-2), checkIn: '06:10 PM', checkOut: '07:25 PM', status: 'Checked Out' },
    ],

    payments: [
      {
        id: 'pay-101',
        receiptNo: 'KX-2026-0101',
        memberId: 'mem-1',
        planName: 'Pro',
        amount: 5999,
        date: isoDateOffset(-22),
        method: 'UPI / Razorpay',
        status: 'Paid',
      },
      {
        id: 'pay-102',
        receiptNo: 'KX-2026-0102',
        memberId: 'mem-2',
        planName: 'Elite',
        amount: 12999,
        date: isoDateOffset(-10),
        method: 'Credit Card',
        status: 'Paid',
      },
      {
        id: 'pay-103',
        receiptNo: 'KX-2026-0103',
        memberId: 'mem-4',
        planName: 'Basic',
        amount: 3499,
        date: isoDateOffset(-4),
        method: 'UPI',
        status: 'Paid',
      },
      {
        id: 'pay-104',
        receiptNo: 'KX-2026-0104',
        memberId: 'mem-3',
        planName: 'Premium Renewal',
        amount: 8999,
        date: today,
        method: 'Bank Transfer',
        status: 'Pending',
      },
    ],

    notifications: [
      {
        id: 'notif-1',
        targetMemberId: 'mem-1',
        type: 'expiry',
        title: 'Membership Renewal Reminder',
        message: 'Your Pro plan expires in 8 days. Renew early to retain priority cold-plunge booking.',
        createdAt: isoDateOffset(-1),
        readBy: [],
      },
      {
        id: 'notif-2',
        targetMemberId: 'mem-1',
        type: 'workout',
        title: 'New Hypertrophy Split Assigned',
        message: 'Coach Marcus assigned the 10-Week Anatomical Hypertrophy Split with 3D Exercise Labs.',
        createdAt: isoDateOffset(-3),
        readBy: [],
      },
      {
        id: 'notif-3',
        targetMemberId: 'ALL',
        type: 'announcement',
        title: 'Recovery Lounge Extended Hours',
        message: 'Cold Plunge & Infrared Sauna suites are now open until 11:30 PM on weekdays.',
        createdAt: isoDateOffset(-2),
        readBy: [],
      },
      {
        id: 'notif-4',
        targetMemberId: 'mem-3',
        type: 'payment',
        title: 'Pending Renewal Invoice',
        message: 'Your Premium quarterly invoice of ₹8,999 is pending payment.',
        createdAt: today,
        readBy: [],
      },
    ],

    supportTickets: [
      {
        id: 'sup-1',
        memberId: 'mem-1',
        memberName: 'Arjun Mehta',
        subject: 'InBody 970 Scan Slot',
        message: 'Would like to schedule my monthly body composition scan with Coach Marcus this Friday morning.',
        rating: 5,
        status: 'Open',
        createdAt: isoDateOffset(-1),
      },
    ],

    websiteLeads: [
      {
        id: 'lead-1',
        name: 'Siddharth Rao',
        mobile: '+91 98204 55110',
        protocolOrPlan: 'TITAN STRENGTH PROTOCOL',
        status: 'New',
        createdAt: today,
      },
    ],
  };
}

function loadDatabase() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.members) && Array.isArray(parsed.plans)) {
        return {
          ...parsed,
          websiteLeads: Array.isArray(parsed.websiteLeads) ? parsed.websiteLeads : [],
        };
      }
    }
  } catch {
    // ignore corrupted local storage
  }
  const initial = buildInitialDatabase();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function loadRoleSession(key) {
  try {
    const token = localStorage.getItem(key);
    const decoded = decodeMockJwt(token);
    return decoded ? { token, user: decoded } : null;
  } catch {
    return null;
  }
}

export function GymProvider({ children }) {
  const [db, setDb] = useState(() => loadDatabase());
  const [customerSession, setCustomerSession] = useState(() => loadRoleSession(CUSTOMER_SESSION_KEY));
  const [adminSession, setAdminSession] = useState(() => loadRoleSession(ADMIN_SESSION_KEY));

  // Persist DB & broadcast to other tabs
  const commitDb = useCallback((updater) => {
    setDb((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        if (typeof BroadcastChannel !== 'undefined') {
          const ch = new BroadcastChannel(CHANNEL_NAME);
          ch.postMessage({ type: 'DB_SYNC', timestamp: Date.now() });
          ch.close();
        }
      } catch {
        // storage quota fallback
      }
      return next;
    });
  }, []);

  // Real-time synchronization across browser tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setDb(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
      if (e.key === CUSTOMER_SESSION_KEY) {
        setCustomerSession(loadRoleSession(CUSTOMER_SESSION_KEY));
      }
      if (e.key === ADMIN_SESSION_KEY) {
        setAdminSession(loadRoleSession(ADMIN_SESSION_KEY));
      }
    };

    let bc = null;
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel(CHANNEL_NAME);
      bc.onmessage = () => {
        setDb(loadDatabase());
      };
    }

    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      bc?.close();
    };
  }, []);

  // ==================== AUTHENTICATION ====================
  const loginCustomer = useCallback(
    (email, password) => {
      const normalized = email.trim().toLowerCase();
      const member = db.members.find((m) => m.email.toLowerCase() === normalized);
      if (!member) {
        return { ok: false, error: 'No member account found with that email address.' };
      }
      if (member.passwordHash !== hashPassword(password)) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }
      if (member.status === 'Deactivated') {
        return { ok: false, error: 'Account is deactivated. Please contact club management.' };
      }
      const payload = { id: member.id, role: 'customer', email: member.email, name: member.name };
      const token = createMockJwt(payload);
      localStorage.setItem(CUSTOMER_SESSION_KEY, token);
      setCustomerSession({ token, user: payload });
      return { ok: true, user: payload };
    },
    [db.members]
  );

  const registerCustomer = useCallback(
    ({ name, email, password, phone, age, heightCm, weightKg, goal, planId }) => {
      const normalized = email.trim().toLowerCase();
      if (db.members.some((m) => m.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const chosenPlan = db.plans.find((p) => p.id === planId) || db.plans[1] || db.plans[0];
      const today = isoDateOffset(0);
      const expiry = isoDateOffset(chosenPlan.durationDays || 30);
      const newMemberId = `mem-${Date.now()}`;
      const newMember = {
        id: newMemberId,
        name: name.trim(),
        email: normalized,
        passwordHash: hashPassword(password),
        phone: phone || '+91 98000 00000',
        avatar: '/images/transform-before.jpg',
        age: Number(age) || 26,
        heightCm: Number(heightCm) || 175,
        weightKg: Number(weightKg) || 72,
        goal: goal || 'Strength & Aesthetics',
        emergencyContact: 'Not Set',
        planId: chosenPlan.id,
        planStartDate: today,
        planExpiryDate: expiry,
        status: 'Active',
        trainerId: db.trainers[0]?.id || null,
        workoutPlanId: db.workoutPlans[0]?.id || null,
        joinedAt: today,
        upcomingSession: `${isoDateOffset(2)} at 07:30 AM — Onboarding Movement Screen`,
        measurements: { chestCm: 98, waistCm: 80, armsCm: 36, thighsCm: 56, bodyFatPct: 16.0 },
        weightHistory: [{ date: today, weight: Number(weightKg) || 72 }],
        completedWorkouts: [],
        membershipHistory: [
          { planName: chosenPlan.name, startDate: today, expiryDate: expiry, amount: chosenPlan.price },
        ],
      };

      const newPayment = {
        id: `pay-${Date.now()}`,
        receiptNo: `KX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        memberId: newMemberId,
        planName: chosenPlan.name,
        amount: chosenPlan.price,
        date: today,
        method: 'Online Registration',
        status: 'Paid',
      };

      const welcomeNotif = {
        id: `notif-${Date.now()}`,
        targetMemberId: newMemberId,
        type: 'payment',
        title: `Welcome to KINETIX (${chosenPlan.name})`,
        message: `Your ${chosenPlan.name} membership is active until ${expiry}. Invoice ₹${chosenPlan.price.toLocaleString('en-IN')} confirmed.`,
        createdAt: today,
        readBy: [],
      };

      commitDb((prev) => ({
        ...prev,
        members: [newMember, ...prev.members],
        payments: [newPayment, ...prev.payments],
        notifications: [welcomeNotif, ...prev.notifications],
      }));

      const payload = { id: newMemberId, role: 'customer', email: normalized, name: newMember.name };
      const token = createMockJwt(payload);
      localStorage.setItem(CUSTOMER_SESSION_KEY, token);
      setCustomerSession({ token, user: payload });
      return { ok: true, user: payload };
    },
    [commitDb, db.members, db.plans, db.trainers, db.workoutPlans]
  );

  const loginAdmin = useCallback(
    (email, password) => {
      const normalized = email.trim().toLowerCase();
      if (normalized !== db.adminAccount.email.toLowerCase()) {
        return { ok: false, error: 'Unauthorized: Invalid administrator email.' };
      }
      if (hashPassword(password) !== db.adminAccount.passwordHash) {
        return { ok: false, error: 'Invalid administrator credentials.' };
      }
      const payload = {
        id: db.adminAccount.id,
        role: 'admin',
        email: db.adminAccount.email,
        name: db.adminAccount.name,
      };
      const token = createMockJwt(payload);
      localStorage.setItem(ADMIN_SESSION_KEY, token);
      setAdminSession({ token, user: payload });
      return { ok: true, user: payload };
    },
    [db.adminAccount]
  );

  const logout = useCallback((role) => {
    if (!role || role === 'customer') {
      localStorage.removeItem(CUSTOMER_SESSION_KEY);
      setCustomerSession(null);
    }
    if (!role || role === 'admin') {
      localStorage.removeItem(ADMIN_SESSION_KEY);
      setAdminSession(null);
    }
  }, []);

  // ==================== SHARED MUTATIONS (ADMIN + CUSTOMER SYNC) ====================
  const updateMemberProfile = useCallback(
    (memberId, updates) => {
      commitDb((prev) => ({
        ...prev,
        members: prev.members.map((m) => (m.id === memberId ? { ...m, ...updates } : m)),
      }));
    },
    [commitDb]
  );

  const addMember = useCallback(
    (data) => {
      const chosenPlan = db.plans.find((p) => p.id === data.planId) || db.plans[0];
      const today = isoDateOffset(0);
      const startDate = data.planStartDate || today;
      const expiryDate = data.planExpiryDate || isoDateOffset(chosenPlan.durationDays || 30);
      const id = `mem-${Date.now()}`;
      const newMember = {
        id,
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        passwordHash: hashPassword(data.password || 'Member@123'),
        phone: data.phone || '+91 98000 00000',
        avatar: data.avatar || '/images/transform-before.jpg',
        age: Number(data.age) || 26,
        heightCm: Number(data.heightCm) || 175,
        weightKg: Number(data.weightKg) || 74,
        goal: data.goal || 'Strength & Aesthetics',
        emergencyContact: data.emergencyContact || 'Not Provided',
        planId: chosenPlan.id,
        planStartDate: startDate,
        planExpiryDate: expiryDate,
        status: data.status || 'Active',
        trainerId: data.trainerId || db.trainers[0]?.id || null,
        workoutPlanId: data.workoutPlanId || db.workoutPlans[0]?.id || null,
        joinedAt: today,
        upcomingSession: `${isoDateOffset(1)} at 07:00 AM — Initial Assessment`,
        measurements: { chestCm: 98, waistCm: 80, armsCm: 36, thighsCm: 56, bodyFatPct: 16.0 },
        weightHistory: [{ date: today, weight: Number(data.weightKg) || 74 }],
        completedWorkouts: [],
        membershipHistory: [
          { planName: chosenPlan.name, startDate, expiryDate, amount: chosenPlan.price },
        ],
      };

      commitDb((prev) => ({
        ...prev,
        members: [newMember, ...prev.members],
      }));
      return newMember;
    },
    [commitDb, db.plans, db.trainers, db.workoutPlans]
  );

  const deleteMember = useCallback(
    (memberId) => {
      commitDb((prev) => ({
        ...prev,
        members: prev.members.filter((m) => m.id !== memberId),
      }));
    },
    [commitDb]
  );

  const renewOrAssignMembership = useCallback(
    (memberId, planId, customExpiryDate = null, method = 'UPI / Card') => {
      const today = isoDateOffset(0);
      const chosenPlan = db.plans.find((p) => p.id === planId) || db.plans[0];
      const nextExpiry = customExpiryDate || isoDateOffset(chosenPlan.durationDays || 30);
      const receiptNo = `KX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const payment = {
        id: `pay-${Date.now()}`,
        receiptNo,
        memberId,
        planName: chosenPlan.name,
        amount: chosenPlan.price,
        date: today,
        method,
        status: 'Paid',
        expiryDate: nextExpiry,
      };

      commitDb((prev) => {
        const plan = prev.plans.find((p) => p.id === planId) || prev.plans[0];
        const updatedMembers = prev.members.map((m) => {
          if (m.id !== memberId) return m;
          return {
            ...m,
            planId: plan.id,
            planStartDate: today,
            planExpiryDate: nextExpiry,
            status: 'Active',
            membershipHistory: [
              { planName: plan.name, startDate: today, expiryDate: nextExpiry, amount: plan.price },
              ...(m.membershipHistory || []),
            ],
          };
        });

        const notif = {
          id: `notif-${Date.now()}`,
          targetMemberId: memberId,
          type: 'payment',
          title: `Membership Updated: ${plan.name}`,
          message: `Your ${plan.name} plan is active through ${nextExpiry}. Receipt ${receiptNo} (₹${plan.price.toLocaleString('en-IN')}) issued.`,
          createdAt: today,
          readBy: [],
        };

        return {
          ...prev,
          members: updatedMembers,
          payments: [payment, ...prev.payments],
          notifications: [notif, ...prev.notifications],
        };
      });

      return payment;
    },
    [commitDb, db.plans]
  );

  const upsertPlan = useCallback(
    (planData) => {
      commitDb((prev) => {
        const exists = prev.plans.some((p) => p.id === planData.id);
        if (exists) {
          return {
            ...prev,
            plans: prev.plans.map((p) => (p.id === planData.id ? { ...p, ...planData } : p)),
          };
        }
        return {
          ...prev,
          plans: [...prev.plans, { ...planData, id: `plan-${Date.now()}` }],
        };
      });
    },
    [commitDb]
  );

  const recordAttendance = useCallback(
    (memberId, action = 'checkin') => {
      const today = isoDateOffset(0);
      const timeNow = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });

      commitDb((prev) => {
        if (action === 'checkout') {
          return {
            ...prev,
            attendance: prev.attendance.map((att) =>
              att.memberId === memberId && att.date === today && att.status === 'Checked In'
                ? { ...att, checkOut: timeNow, status: 'Checked Out' }
                : att
            ),
          };
        }
        const newLog = {
          id: `att-${Date.now()}`,
          memberId,
          date: today,
          checkIn: timeNow,
          checkOut: null,
          status: 'Checked In',
        };
        return {
          ...prev,
          attendance: [newLog, ...prev.attendance],
        };
      });
    },
    [commitDb]
  );

  const upsertTrainer = useCallback(
    (trainerData) => {
      commitDb((prev) => {
        const exists = prev.trainers.some((t) => t.id === trainerData.id);
        if (exists) {
          return {
            ...prev,
            trainers: prev.trainers.map((t) => (t.id === trainerData.id ? { ...t, ...trainerData } : t)),
          };
        }
        return {
          ...prev,
          trainers: [
            ...prev.trainers,
            {
              ...trainerData,
              id: `tr-${Date.now()}`,
              avatar: trainerData.avatar || '/images/trainer-1.jpg',
              schedule: trainerData.schedule || [
                { day: 'Mon – Fri', time: '07:00 AM – 01:00 PM', focus: trainerData.specialty || 'Coaching' },
              ],
            },
          ],
        };
      });
    },
    [commitDb]
  );

  const upsertWorkoutPlan = useCallback(
    (wpData) => {
      commitDb((prev) => {
        const exists = prev.workoutPlans.some((w) => w.id === wpData.id);
        if (exists) {
          return {
            ...prev,
            workoutPlans: prev.workoutPlans.map((w) => (w.id === wpData.id ? { ...w, ...wpData } : w)),
          };
        }
        return {
          ...prev,
          workoutPlans: [...prev.workoutPlans, { ...wpData, id: `wp-${Date.now()}` }],
        };
      });
    },
    [commitDb]
  );

  const assignWorkoutToMember = useCallback(
    (memberId, workoutPlanId) => {
      const today = isoDateOffset(0);
      commitDb((prev) => {
        const wp = prev.workoutPlans.find((w) => w.id === workoutPlanId);
        const notif = {
          id: `notif-${Date.now()}`,
          targetMemberId: memberId,
          type: 'workout',
          title: `New Workout Assigned: ${wp?.name || 'Custom Plan'}`,
          message: `Your coach assigned "${wp?.name}" (${wp?.exercises?.length || 0} exercises). Open My Workouts to start.`,
          createdAt: today,
          readBy: [],
        };
        return {
          ...prev,
          members: prev.members.map((m) =>
            m.id === memberId ? { ...m, workoutPlanId } : m
          ),
          notifications: [notif, ...prev.notifications],
        };
      });
    },
    [commitDb]
  );

  const completeMemberWorkout = useCallback(
    (memberId, workoutName, exercisesCount) => {
      const today = isoDateOffset(0);
      commitDb((prev) => ({
        ...prev,
        members: prev.members.map((m) =>
          m.id === memberId
            ? {
                ...m,
                completedWorkouts: [
                  { date: today, workoutName, exercisesCount },
                  ...(m.completedWorkouts || []),
                ],
              }
            : m
        ),
      }));
    },
    [commitDb]
  );

  const logMemberProgress = useCallback(
    (memberId, weightKg, measurements) => {
      const today = isoDateOffset(0);
      commitDb((prev) => ({
        ...prev,
        members: prev.members.map((m) =>
          m.id === memberId
            ? {
                ...m,
                weightKg: Number(weightKg) || m.weightKg,
                measurements: { ...m.measurements, ...measurements },
                weightHistory: [
                  ...(m.weightHistory || []),
                  { date: today, weight: Number(weightKg) || m.weightKg },
                ],
              }
            : m
        ),
      }));
    },
    [commitDb]
  );

  const recordPayment = useCallback(
    (paymentData) => {
      const today = isoDateOffset(0);
      commitDb((prev) => {
        const receiptNo = `KX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const newPay = {
          id: `pay-${Date.now()}`,
          receiptNo,
          date: today,
          status: 'Paid',
          ...paymentData,
          amount: Number(paymentData.amount),
        };
        const notif = {
          id: `notif-${Date.now()}`,
          targetMemberId: paymentData.memberId,
          type: 'payment',
          title: `Payment ${newPay.status}: ₹${newPay.amount.toLocaleString('en-IN')}`,
          message: `${newPay.planName} (${newPay.receiptNo}) recorded via ${newPay.method}.`,
          createdAt: today,
          readBy: [],
        };
        return {
          ...prev,
          payments: [newPay, ...prev.payments],
          notifications: [notif, ...prev.notifications],
        };
      });
    },
    [commitDb]
  );

  const markPaymentPaid = useCallback(
    (paymentId) => {
      const today = isoDateOffset(0);
      commitDb((prev) => {
        const target = prev.payments.find((p) => p.id === paymentId);
        const updatedPayments = prev.payments.map((p) =>
          p.id === paymentId ? { ...p, status: 'Paid', date: today } : p
        );
        const notif = target
          ? [
              {
                id: `notif-${Date.now()}`,
                targetMemberId: target.memberId,
                type: 'payment',
                title: `Payment Confirmed: ₹${target.amount.toLocaleString('en-IN')}`,
                message: `Receipt ${target.receiptNo} for ${target.planName} has been settled.`,
                createdAt: today,
                readBy: [],
              },
            ]
          : [];
        return {
          ...prev,
          payments: updatedPayments,
          notifications: [...notif, ...prev.notifications],
        };
      });
    },
    [commitDb]
  );

  const sendNotification = useCallback(
    ({ targetMemberId = 'ALL', type = 'announcement', title, message }) => {
      const today = isoDateOffset(0);
      commitDb((prev) => ({
        ...prev,
        notifications: [
          {
            id: `notif-${Date.now()}`,
            targetMemberId,
            type,
            title,
            message,
            createdAt: today,
            readBy: [],
          },
          ...prev.notifications,
        ],
      }));
    },
    [commitDb]
  );

  const markNotificationRead = useCallback(
    (notifId, readerId) => {
      commitDb((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === notifId && !(n.readBy || []).includes(readerId)
            ? { ...n, readBy: [...(n.readBy || []), readerId] }
            : n
        ),
      }));
    },
    [commitDb]
  );

  const submitSupportTicket = useCallback(
    ({ memberId, memberName, subject, message, rating }) => {
      const today = isoDateOffset(0);
      commitDb((prev) => ({
        ...prev,
        supportTickets: [
          {
            id: `sup-${Date.now()}`,
            memberId,
            memberName,
            subject,
            message,
            rating: Number(rating) || 5,
            status: 'Open',
            createdAt: today,
          },
          ...prev.supportTickets,
        ],
      }));
    },
    [commitDb]
  );

  const submitWebsiteLead = useCallback(
    ({ name, mobile, protocolOrPlan }) => {
      const today = isoDateOffset(0);
      commitDb((prev) => ({
        ...prev,
        websiteLeads: [
          {
            id: `lead-${Date.now()}`,
            name: name.trim(),
            mobile: mobile.trim(),
            protocolOrPlan: protocolOrPlan || 'General Membership',
            status: 'New',
            createdAt: today,
          },
          ...(prev.websiteLeads || []),
        ],
      }));
    },
    [commitDb]
  );

  const updateLeadStatus = useCallback(
    (leadId, status) => {
      commitDb((prev) => ({
        ...prev,
        websiteLeads: (prev.websiteLeads || []).map((l) =>
          l.id === leadId ? { ...l, status } : l
        ),
      }));
    },
    [commitDb]
  );

  const deleteWebsiteLead = useCallback(
    (leadId) => {
      commitDb((prev) => ({
        ...prev,
        websiteLeads: (prev.websiteLeads || []).filter((l) => l.id !== leadId),
      }));
    },
    [commitDb]
  );

  const currentCustomer = useMemo(() => {
    if (customerSession?.user?.role !== 'customer') return null;
    return db.members.find((m) => m.id === customerSession.user.id) || null;
  }, [db.members, customerSession]);

  const value = {
    db,
    customerSession,
    adminSession,
    session: customerSession || adminSession,
    currentCustomer,
    allExercises: EXERCISES,
    loginCustomer,
    registerCustomer,
    loginAdmin,
    logout,
    updateMemberProfile,
    addMember,
    deleteMember,
    renewOrAssignMembership,
    upsertPlan,
    recordAttendance,
    upsertTrainer,
    upsertWorkoutPlan,
    assignWorkoutToMember,
    completeMemberWorkout,
    logMemberProgress,
    recordPayment,
    markPaymentPaid,
    sendNotification,
    markNotificationRead,
    submitSupportTicket,
    submitWebsiteLead,
    updateLeadStatus,
    deleteWebsiteLead,
  };

  return <GymContext.Provider value={value}>{children}</GymContext.Provider>;
}
