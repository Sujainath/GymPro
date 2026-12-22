export const HERO_STATS = [
  { label: 'Active Athletes', value: 12480, suffix: '+', detail: 'Global Performance Members' },
  { label: 'Elite Coaches', value: 48, suffix: '', detail: 'CSCS & Biomechanics Specialists' },
  { label: 'Goal Achievement', value: 98, suffix: '%', detail: 'Verified 16-Week Transformations' },
  { label: 'Lab Access', value: 24, suffix: '/7', detail: 'Biometric Smart Entry' },
];

export const ABOUT_FEATURES = [
  {
    code: '01',
    title: 'Biomechanics-First Iron',
    description:
      'Calibrated Eleiko competition racks, custom prime-plate machines, and force-plate diagnostic stations engineered for optimal torque curves.',
  },
  {
    code: '02',
    title: 'Thermal & Cryo Recovery',
    description:
      'Contrast suites featuring 39°F cold plunges, full-spectrum infrared saunas, and Normatec compression lounges built into every membership.',
  },
  {
    code: '03',
    title: '3D Motion & Form Telemetry',
    description:
      'Interactive 3D kinematic coaching and bar-velocity tracking ensure every rep hits peak neuromuscular recruitment without joint wear.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'basic',
    name: 'BASIC',
    tagline: 'Essential Iron & Turf Access',
    monthlyPrice: 3499,
    annualPrice: 2899,
    accent: 'neutral',
    featured: false,
    badge: 'Foundation',
    perks: [
      '24/7 Biometric Main Floor & Cardio Access',
      'Full 25+ Interactive 3D Exercise Lab App',
      'Locker Suite, Rain Showers & Towel Service',
      'Quarterly InBody 970 Composition Scan',
      '2 Guest Passes Per Month',
    ],
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Complete Strength + Recovery Suite',
    monthlyPrice: 5999,
    annualPrice: 4999,
    accent: 'lime',
    featured: true,
    badge: 'Most Popular',
    perks: [
      'Everything in Basic + Unlimited Group Labs',
      'Unlimited Cold Plunge & Infrared Sauna Suites',
      'Monthly 1-on-1 Biomechanics Coaching Session',
      'Personalized Periodized Hypertrophy Programming',
      'Velocity-Based Lifting & VO2 Metabolic Lab',
      '5 Guest Passes Per Month + Priority Booking',
    ],
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Private Coaching & Concierge Lab',
    monthlyPrice: 12999,
    annualPrice: 10799,
    accent: 'orange',
    featured: false,
    badge: 'Apex Concierge',
    perks: [
      'Everything in Pro + 8 Private PT Sessions / Mo',
      'Dedicated Private Locker & Laundry Valet',
      'Custom Nutrition, Bloodwork & Recovery Protocol',
      '24/7 Direct Coach Messaging & Form Reviews',
      'Access to All International KINETIX Flagships',
      'Unlimited VIP Guest Privileges',
    ],
  },
];

export const TRAINERS = [
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Head of Strength & Biomechanics',
    specialty: 'Powerlifting • Structural Hypertrophy',
    experience: '12 Years • CSCS, USAW-L2',
    image: '/images/trainer-1.jpg',
    metrics: '410+ Athlete PRs Coached',
    bio: 'Former collegiate strength director specializing in bar-path kinematics, posterior-chain power, and pain-free maximal force production.',
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Director of Hypertrophy & Mobility',
    specialty: 'Body Recomposition • Joint Longevity',
    experience: '9 Years • NASM-PES, FRCms',
    image: '/images/trainer-2.jpg',
    metrics: '280+ Physique Transformations',
    bio: 'Combines precision tempo hypertrophy with functional range conditioning to build sculpted, resilient physiques that move effortlessly.',
  },
  {
    id: 'devon-kane',
    name: 'Devon Kane',
    role: 'Metabolic & Athletic Conditioning Lead',
    specialty: 'HIIT Turf • Hybrid Endurance',
    experience: '11 Years • EXOS-XPS, CrossFit L3',
    image: '/images/trainer-3.jpg',
    metrics: '15x Hybrid Race Podium Coach',
    bio: 'Designs high-output anaerobic threshold blocks, sled power circuits, and tactical conditioning programs for hybrid athletes.',
  },
];

export const WORKOUT_PROGRAMS = [
  {
    id: 'iron-foundation',
    title: 'TITAN STRENGTH PROTOCOL',
    duration: '12 Weeks • 4 Days / Wk',
    level: 'Intermediate → Advanced',
    focus: 'Maximal Force & Compound Mastery',
    image: '/images/program-strength.jpg',
    accent: '#CCFF00',
    highlights: ['Linear & Wave Periodization', 'Squat / Bench / Deadlift Peaks', 'Bar-Speed Telemetry'],
  },
  {
    id: 'kinetic-sculpt',
    title: 'ANATOMICAL HYPERTROPHY',
    duration: '10 Weeks • 5 Days / Wk',
    level: 'All Levels',
    focus: 'Aesthetic Symmetry & Muscle Density',
    image: '/images/program-hypertrophy.jpg',
    accent: '#CCFF00',
    highlights: ['Controlled 3-1-1-0 Eccentrics', 'Upper/Lower + Push/Pull/Legs', 'Peak Contraction Isolations'],
  },
  {
    id: 'apex-engine',
    title: 'METABOLIC ENGINE LAB',
    duration: '8 Weeks • 4–5 Days / Wk',
    level: 'Intermediate',
    focus: 'VO2 Max, Fat Loss & Sled Power',
    image: '/images/program-conditioning.jpg',
    accent: '#FF5500',
    highlights: ['Zone 2 + Threshold Intervals', 'Prowler Turf & Battle Ropes', 'Core Anti-Rotation Conditioning'],
  },
];

export const TRANSFORMATIONS = [
  {
    id: 'daniel-r',
    member: 'Daniel R., 31',
    program: '16-Week Anatomical Hypertrophy',
    stats: '-18 lbs Fat  |  +11 lbs Lean Muscle  |  9.4% Body Fat',
    quote:
      'Seeing every movement pattern in 3D and dialing in strict eccentric tempos completely changed how my chest and back responded.',
    beforeImg: '/images/transform-before.jpg',
    afterImg: '/images/transform-after.jpg',
  },
];

export const FITNESS_CHALLENGES = [
  {
    id: '30-day-iron',
    tag: 'LIVE CHALLENGE',
    title: '30-Day Core & Posture Reset',
    participants: '1,840 Joined',
    reward: '1 Month Pro Upgrade + Custom Kit',
    target: 'Daily 3-min Plank accumulation + Face Pull corrective streak',
    progress: 74,
  },
  {
    id: '100k-tonnage',
    tag: 'STRENGTH LAB',
    title: '100,000 lb Monthly Tonnage Club',
    participants: '920 Joined',
    reward: 'Engraved Obsidian Club Keychain',
    target: 'Log 100k total volume across Squats, Deadlifts & Bench Press',
    progress: 58,
  },
  {
    id: 'hyrox-engine',
    tag: 'CONDITIONING',
    title: 'Sub-20 Min Sled & Turf Gauntlet',
    participants: '615 Joined',
    reward: 'Private Cryo & Massage Recovery Pass',
    target: '800m turf sled push/pull intervals + metabolic finisher',
    progress: 42,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Adrian Sterling',
    title: 'Venture Partner • Pro Member',
    rating: 5,
    quote:
      'I have trained at luxury clubs in London, Tokyo, and New York. Nothing touches the lighting, calibrated iron, and 3D biomechanics coaching inside KINETIX.',
  },
  {
    name: 'Sophia Chen',
    title: 'Architect • Elite Member',
    rating: 5,
    quote:
      'Every detail feels intentional—from the acoustics on the lifting floor to the infrared recovery lounge. My deadlift jumped 85 lbs in five months safely.',
  },
  {
    name: 'Julian Mercer',
    title: 'Marathoner & Hybrid Athlete',
    rating: 5,
    quote:
      'The interactive exercise breakdowns fixed my shoulder impingement during presses in week one. Worth every rupee.',
  },
];

export const FAQS = [
  {
    q: 'Do I need prior lifting experience to join KINETIX?',
    a: 'Not at all. Every new member receives an onboarding movement screen plus full access to our 25-exercise 3D Biomechanics Library, so you know exact posture, breathing, and tempo from day one.',
  },
  {
    q: 'Are recovery suites (cold plunge & sauna) included in memberships?',
    a: 'Cold plunge, infrared sauna, and Normatec compression lounges are unlimited on Pro and Elite tiers. Basic members can add single-session recovery passes anytime.',
  },
  {
    q: 'Can I pause or switch my membership tier anytime?',
    a: 'Yes. All monthly memberships have zero long-term lock-in contracts and can be upgraded, downgraded, or frozen up to 60 days per year directly from your member portal.',
  },
  {
    q: 'How does personal training work with the Workout Programs?',
    a: 'Your coach pairs our structured hypertrophy, strength, or conditioning blocks with weekly form audits, velocity metrics, and progressive overload targets tailored to your schedule.',
  },
  {
    q: 'What hours is the club open?',
    a: 'Flagship clubs operate 24/7 via biometric palm/app access, with staffed concierge, espresso & protein bar, and recovery suites active from 5:00 AM to 11:00 PM daily.',
  },
];
