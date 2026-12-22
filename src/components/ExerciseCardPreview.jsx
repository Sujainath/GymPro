import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Helper to create 2D stick-figure / sculpted anatomical silhouette animations
// Each of the 25 exercises has its own unique posture, joint path, equipment, and muscle highlight.

const JOINT = '#94a3b8';
const BODY = '#252936';
const BODY_STROKE = '#475569';
const LIME = '#CCFF00';

export default function ExerciseCardPreview({ exerciseId, accent = LIME }) {
  const animTransition = useMemo(
    () => ({
      duration: exerciseId === 'plank' ? 2.4 : 2.6,
      repeat: Infinity,
      repeatType: 'mirror',
      ease: 'easeInOut',
    }),
    [exerciseId]
  );

  // Subtle background lab grid
  const bgGrid = (
    <g opacity="0.22">
      <line x1="0" y1="112" x2="220" y2="112" stroke="#334155" strokeWidth="1" />
      <line x1="20" y1="20" x2="200" y2="20" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="3 3" />
      <line x1="20" y1="66" x2="200" y2="66" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="3 3" />
    </g>
  );

  const renderScene = () => {
    switch (exerciseId) {
      case 'bench-press':
        return (
          <>
            {/* Flat Bench & Rack */}
            <rect x="48" y="84" width="108" height="8" rx="3" fill="#1e293b" stroke="#334155" />
            <rect x="64" y="92" width="6" height="20" fill="#334155" />
            <rect x="132" y="92" width="6" height="20" fill="#334155" />
            <line x1="65" y1="36" x2="65" y2="112" stroke="#334155" strokeWidth="3" />
            {/* Supine Athlete */}
            <circle cx="56" cy="76" r="8" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="65" y="75" width="54" height="10" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            {/* Highlighted Chest */}
            <motion.ellipse
              cx="80"
              cy="76"
              rx="11"
              ry="4.5"
              fill={accent}
              animate={{ opacity: [0.35, 0.95] }}
              transition={animTransition}
            />
            {/* Legs bent over bench */}
            <line x1="118" y1="80" x2="146" y2="82" stroke={BODY_STROKE} strokeWidth="7" strokeLinecap="round" />
            <line x1="146" y1="82" x2="148" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            {/* Pressing Arm & Barbell */}
            <motion.g
              animate={{ y: [0, 22] }}
              transition={animTransition}
            >
              <line x1="78" y1="74" x2="78" y2="42" stroke={JOINT} strokeWidth="5" strokeLinecap="round" />
              <line x1="56" y1="40" x2="100" y2="40" stroke="#e2e8f0" strokeWidth="2.5" />
              <rect x="52" y="31" width="6" height="18" rx="2" fill={accent} />
              <rect x="98" y="31" width="6" height="18" rx="2" fill={accent} />
            </motion.g>
            {/* Direction Arrow */}
            <path d="M120 42 L120 62 M116 46 L120 41 L124 46" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.7" />
          </>
        );

      case 'incline-dumbbell-press':
        return (
          <>
            {/* 45 deg Incline Bench */}
            <line x1="68" y1="90" x2="106" y2="54" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <line x1="104" y1="90" x2="132" y2="90" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
            <line x1="82" y1="86" x2="82" y2="112" stroke="#334155" strokeWidth="4" />
            <line x1="124" y1="92" x2="124" y2="112" stroke="#334155" strokeWidth="4" />
            {/* Athlete reclined */}
            <circle cx="98" cy="44" r="8" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="100" y1="53" x2="116" y2="85" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <motion.circle cx="102" cy="60" r="6" fill={accent} animate={{ opacity: [0.4, 0.95] }} transition={animTransition} />
            <line x1="116" y1="86" x2="144" y2="88" stroke={BODY_STROKE} strokeWidth="6.5" strokeLinecap="round" />
            <line x1="144" y1="88" x2="146" y2="111" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            {/* Dumbbells pressing up */}
            <motion.g animate={{ y: [22, 0] }} transition={animTransition}>
              <line x1="102" y1="56" x2="102" y2="28" stroke={JOINT} strokeWidth="5" strokeLinecap="round" />
              <rect x="92" y="23" width="20" height="6" rx="2" fill={accent} />
            </motion.g>
          </>
        );

      case 'push-ups':
        return (
          <>
            {/* Mat */}
            <rect x="42" y="106" width="136" height="5" rx="2" fill="#1e293b" />
            <motion.g
              animate={{
                y: [0, 18],
                rotate: [0, 7],
              }}
              style={{ originX: '158px', originY: '104px' }}
              transition={animTransition}
            >
              {/* Body plank */}
              <circle cx="64" cy="68" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <line x1="72" y1="74" x2="156" y2="103" stroke={BODY_STROKE} strokeWidth="9" strokeLinecap="round" />
              <motion.ellipse cx="84" cy="79" rx="9" ry="4" fill={accent} animate={{ opacity: [0.35, 0.95] }} transition={animTransition} />
            </motion.g>
            {/* Arm bending */}
            <motion.polyline
              points="76,78 76,92 76,106"
              animate={{
                points: ['76,76 76,91 76,106', '76,94 87,98 76,106'],
              }}
              transition={animTransition}
              fill="none"
              stroke={JOINT}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      case 'cable-fly':
        return (
          <>
            {/* Dual Towers */}
            <rect x="34" y="20" width="6" height="92" fill="#334155" />
            <rect x="180" y="20" width="6" height="92" fill="#334155" />
            {/* Standing Athlete front view */}
            <circle cx="110" cy="36" r="8" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="98" y="46" width="24" height="32" rx="6" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <motion.ellipse cx="110" cy="56" rx="10" ry="6" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <line x1="103" y1="78" x2="98" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            <line x1="117" y1="78" x2="122" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            {/* Left & Right sweeping arms + cables */}
            <motion.line
              x1="40"
              y1="42"
              y2="56"
              stroke={accent}
              strokeWidth="1.3"
              strokeDasharray="3 2"
              animate={{ x2: [64, 102] }}
              transition={animTransition}
            />
            <motion.line
              x1="180"
              y1="42"
              y2="56"
              stroke={accent}
              strokeWidth="1.3"
              strokeDasharray="3 2"
              animate={{ x2: [156, 118] }}
              transition={animTransition}
            />
            <motion.line x1="98" y1="52" y2="56" stroke={JOINT} strokeWidth="5" strokeLinecap="round" animate={{ x2: [64, 102] }} transition={animTransition} />
            <motion.line x1="122" y1="52" y2="56" stroke={JOINT} strokeWidth="5" strokeLinecap="round" animate={{ x2: [156, 118] }} transition={animTransition} />
          </>
        );

      case 'pull-ups':
        return (
          <>
            {/* Pullup Rig */}
            <line x1="65" y1="18" x2="155" y2="18" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="65" y1="18" x2="65" y2="112" stroke="#334155" strokeWidth="3" />
            <line x1="155" y1="18" x2="155" y2="112" stroke="#334155" strokeWidth="3" />
            {/* Body rising */}
            <motion.g animate={{ y: [22, 0] }} transition={animTransition}>
              <circle cx="110" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <rect x="99" y="40" width="22" height="28" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <motion.path d="M99 44 L104 64 L116 64 L121 44 Z" fill={accent} animate={{ opacity: [0.35, 0.95] }} transition={animTransition} />
              <line x1="104" y1="68" x2="104" y2="90" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
              <line x1="116" y1="68" x2="116" y2="90" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            </motion.g>
            {/* Arms connecting bar to shoulders */}
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ points: ['99,64 90,40 94,18', '99,42 84,34 94,18'] }}
              transition={animTransition}
            />
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ points: ['121,64 130,40 126,18', '121,42 136,34 126,18'] }}
              transition={animTransition}
            />
          </>
        );

      case 'lat-pulldown':
        return (
          <>
            {/* Machine Frame */}
            <line x1="110" y1="12" x2="110" y2="26" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" />
            <rect x="92" y="84" width="36" height="7" rx="3" fill="#334155" />
            <rect x="107" y="91" width="6" height="21" fill="#334155" />
            {/* Seated Athlete */}
            <circle cx="110" cy="48" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="100" y="57" width="20" height="28" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <motion.ellipse cx="110" cy="68" rx="9" ry="7" fill={accent} animate={{ opacity: [0.35, 0.95] }} transition={animTransition} />
            <line x1="103" y1="84" x2="94" y2="110" stroke={BODY_STROKE} strokeWidth="5" strokeLinecap="round" />
            <line x1="117" y1="84" x2="126" y2="110" stroke={BODY_STROKE} strokeWidth="5" strokeLinecap="round" />
            {/* Bar pulling down */}
            <motion.g animate={{ y: [0, 30] }} transition={animTransition}>
              <line x1="80" y1="24" x2="140" y2="24" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            </motion.g>
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={{ points: ['100,60 88,42 84,24', '100,60 80,68 84,54'] }}
              transition={animTransition}
            />
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={{ points: ['120,60 132,42 136,24', '120,60 140,68 136,54'] }}
              transition={animTransition}
            />
          </>
        );

      case 'seated-cable-row':
        return (
          <>
            {/* Bench + Footplate + Cable Tower */}
            <rect x="44" y="88" width="76" height="7" rx="3" fill="#334155" />
            <rect x="148" y="34" width="8" height="78" fill="#334155" />
            <line x1="120" y1="112" x2="132" y2="86" stroke="#475569" strokeWidth="4" />
            {/* Seated Figure */}
            <line x1="82" y1="85" x2="126" y2="87" stroke={BODY_STROKE} strokeWidth="6.5" strokeLinecap="round" />
            <motion.g
              animate={{ rotate: [10, -8] }}
              style={{ originX: '76px', originY: '84px' }}
              transition={animTransition}
            >
              <circle cx="76" cy="44" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <line x1="76" y1="53" x2="76" y2="84" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
              <motion.ellipse cx="75" cy="64" rx="5" ry="9" fill={accent} animate={{ opacity: [0.4, 0.95] }} transition={animTransition} />
            </motion.g>
            {/* Rowing Arm & Cable */}
            <motion.line x1="148" y1="68" y2="68" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" animate={{ x2: [122, 88] }} transition={animTransition} />
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="5"
              strokeLinecap="round"
              animate={{ points: ['78,58 100,64 122,68', '76,58 60,72 88,68'] }}
              transition={animTransition}
            />
          </>
        );

      case 'deadlift':
        return (
          <>
            {/* Barbell & Plates */}
            <motion.g animate={{ y: [0, -28] }} transition={animTransition}>
              <line x1="88" y1="96" x2="132" y2="96" stroke="#e2e8f0" strokeWidth="2.5" />
              <circle cx="94" cy="96" r="11" fill="none" stroke={accent} strokeWidth="3.5" />
              <circle cx="126" cy="96" r="11" fill="none" stroke={accent} strokeWidth="3.5" />
            </motion.g>
            {/* Lifter Hinging -> Standing */}
            <motion.polyline
              fill="none"
              stroke={BODY_STROKE}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ points: ['112,110 116,88 94,74', '112,110 112,86 110,68'] }}
              transition={animTransition}
            />
            <motion.line
              stroke={BODY_STROKE}
              strokeWidth="10"
              strokeLinecap="round"
              animate={{ x1: [94, 110], y1: [74, 68], x2: [118, 110], y2: [50, 38] }}
              transition={animTransition}
            />
            <motion.circle
              r="7.5"
              fill={BODY}
              stroke={BODY_STROKE}
              strokeWidth="1.5"
              animate={{ cx: [124, 110], cy: [43, 28] }}
              transition={animTransition}
            />
            <motion.circle r="5" fill={accent} animate={{ cx: [102, 110], cy: [66, 56], opacity: [0.45, 0.95] }} transition={animTransition} />
            <motion.line
              stroke={JOINT}
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={{ x1: [116, 110], y1: [52, 42], x2: [114, 112], y2: [94, 68] }}
              transition={animTransition}
            />
          </>
        );

      case 'shoulder-press':
        return (
          <>
            <rect x="90" y="84" width="40" height="7" rx="3" fill="#334155" />
            <rect x="106" y="48" width="8" height="38" rx="3" fill="#1e293b" />
            <rect x="107" y="91" width="6" height="21" fill="#334155" />
            <circle cx="110" cy="40" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="99" y="49" width="22" height="34" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            {/* Delts */}
            <motion.circle cx="97" cy="52" r="5" fill={accent} animate={{ opacity: [0.4, 1] }} transition={animTransition} />
            <motion.circle cx="123" cy="52" r="5" fill={accent} animate={{ opacity: [0.4, 1] }} transition={animTransition} />
            <line x1="102" y1="84" x2="94" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="118" y1="84" x2="126" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            {/* Pressing Arms */}
            <motion.polyline fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ points: ['97,52 80,54 82,38', '97,52 90,32 95,18'] }} transition={animTransition} />
            <motion.polyline fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ points: ['123,52 140,54 138,38', '123,52 130,32 125,18'] }} transition={animTransition} />
            <motion.rect width="14" height="5" rx="2" fill={accent} animate={{ x: [75, 88], y: [34, 14] }} transition={animTransition} />
            <motion.rect width="14" height="5" rx="2" fill={accent} animate={{ x: [131, 118], y: [34, 14] }} transition={animTransition} />
          </>
        );

      case 'lateral-raises':
        return (
          <>
            <circle cx="110" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="99" y="40" width="22" height="34" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <motion.circle cx="98" cy="43" r="5" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.circle cx="122" cy="43" r="5" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <line x1="104" y1="74" x2="100" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="116" y1="74" x2="120" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <motion.line x1="98" y1="43" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [90, 56], y2: [76, 44] }} transition={animTransition} />
            <motion.line x1="122" y1="43" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [130, 164], y2: [76, 44] }} transition={animTransition} />
            <motion.circle r="4.5" fill={accent} animate={{ cx: [89, 54], cy: [78, 44] }} transition={animTransition} />
            <motion.circle r="4.5" fill={accent} animate={{ cx: [131, 166], cy: [78, 44] }} transition={animTransition} />
          </>
        );

      case 'front-raises':
        return (
          <>
            <circle cx="96" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="96" y1="39" x2="96" y2="74" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <motion.circle cx="98" cy="44" r="5" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <line x1="96" y1="74" x2="94" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            <motion.line x1="97" y1="44" stroke={JOINT} strokeWidth="5" strokeLinecap="round" animate={{ x2: [104, 138], y2: [78, 44] }} transition={animTransition} />
            <motion.rect width="10" height="6" rx="2" fill={accent} animate={{ x: [100, 134], y: [75, 41] }} transition={animTransition} />
          </>
        );

      case 'face-pulls':
        return (
          <>
            <rect x="164" y="18" width="7" height="94" fill="#334155" />
            <circle cx="88" cy="34" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="88" y1="43" x2="86" y2="76" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <motion.circle cx="84" cy="48" r="5" fill={accent} animate={{ opacity: [0.4, 1] }} transition={animTransition} />
            <line x1="86" y1="76" x2="74" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="88" y1="76" x2="104" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <motion.line x1="164" y1="38" y2="38" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2" animate={{ x2: [128, 102] }} transition={animTransition} />
            <motion.polyline fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ points: ['90,46 110,44 128,39', '90,46 80,36 102,34'] }} transition={animTransition} />
          </>
        );

      case 'dumbbell-bicep-curl':
        return (
          <>
            <circle cx="104" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="104" y1="40" x2="104" y2="74" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <line x1="104" y1="74" x2="102" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            {/* Upper arm stationary, forearm curling */}
            <line x1="106" y1="44" x2="106" y2="63" stroke={JOINT} strokeWidth="5.5" strokeLinecap="round" />
            <motion.ellipse cx="108" cy="54" rx="4" ry="7" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.line x1="106" y1="63" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [110, 124], y2: [85, 44] }} transition={animTransition} />
            <motion.rect width="10" height="6" rx="2" fill={accent} animate={{ x: [106, 120], y: [82, 41] }} transition={animTransition} />
          </>
        );

      case 'hammer-curl':
        return (
          <>
            <circle cx="104" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="104" y1="40" x2="104" y2="74" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <line x1="104" y1="74" x2="102" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            <line x1="106" y1="44" x2="106" y2="63" stroke={JOINT} strokeWidth="5.5" strokeLinecap="round" />
            <motion.ellipse cx="111" cy="58" rx="3.5" ry="7" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.line x1="106" y1="63" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [108, 122], y2: [86, 44] }} transition={animTransition} />
            {/* Vertical neutral-grip dumbbell */}
            <motion.rect width="6" height="12" rx="2" fill={accent} animate={{ x: [106, 120], y: [80, 38] }} transition={animTransition} />
          </>
        );

      case 'barbell-curl':
        return (
          <>
            <circle cx="110" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <rect x="99" y="40" width="22" height="34" rx="5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <motion.ellipse cx="97" cy="54" rx="3.5" ry="6" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.ellipse cx="123" cy="54" rx="3.5" ry="6" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <line x1="104" y1="74" x2="101" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="116" y1="74" x2="119" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <motion.g animate={{ y: [26, 0] }} transition={animTransition}>
              <line x1="84" y1="54" x2="136" y2="54" stroke="#e2e8f0" strokeWidth="2.5" />
              <rect x="80" y="47" width="6" height="14" rx="2" fill={accent} />
              <rect x="134" y="47" width="6" height="14" rx="2" fill={accent} />
            </motion.g>
          </>
        );

      case 'tricep-pushdown':
        return (
          <>
            <rect x="148" y="18" width="7" height="94" fill="#334155" />
            <circle cx="96" cy="32" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="96" y1="41" x2="94" y2="75" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <line x1="94" y1="75" x2="92" y2="110" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            <line x1="98" y1="45" x2="100" y2="62" stroke={JOINT} strokeWidth="5" strokeLinecap="round" />
            <motion.ellipse cx="95" cy="54" rx="4" ry="7" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.line x1="100" y1="62" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [122, 102], y2: [56, 84] }} transition={animTransition} />
            <motion.line x1="148" y1="22" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2" animate={{ x2: [122, 102], y2: [56, 84] }} transition={animTransition} />
          </>
        );

      case 'overhead-tricep-extension':
        return (
          <>
            <rect x="86" y="84" width="40" height="7" rx="3" fill="#334155" />
            <circle cx="106" cy="48" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="106" y1="57" x2="106" y2="85" stroke={BODY_STROKE} strokeWidth="10" strokeLinecap="round" />
            <line x1="106" y1="84" x2="128" y2="110" stroke={BODY_STROKE} strokeWidth="5.5" strokeLinecap="round" />
            <line x1="104" y1="56" x2="100" y2="32" stroke={JOINT} strokeWidth="5" strokeLinecap="round" />
            <motion.ellipse cx="100" cy="44" rx="4" ry="7" fill={accent} animate={{ opacity: [0.4, 1] }} transition={animTransition} />
            <motion.line x1="100" y1="32" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ x2: [86, 100], y2: [46, 14] }} transition={animTransition} />
            <motion.rect width="12" height="6" rx="2" fill={accent} animate={{ x: [78, 94], y: [43, 10] }} transition={animTransition} />
          </>
        );

      case 'bench-dips':
        return (
          <>
            <rect x="52" y="74" width="38" height="7" rx="3" fill="#334155" />
            <rect x="58" y="81" width="6" height="30" fill="#334155" />
            <rect x="80" y="81" width="6" height="30" fill="#334155" />
            <motion.g animate={{ y: [0, 18] }} transition={animTransition}>
              <circle cx="104" cy="46" r="7" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <line x1="102" y1="54" x2="102" y2="78" stroke={BODY_STROKE} strokeWidth="9.5" strokeLinecap="round" />
              <line x1="102" y1="78" x2="152" y2="106" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" />
            </motion.g>
            <motion.polyline fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round" animate={{ points: ['100,56 94,65 88,74', '100,74 82,70 88,74'] }} transition={animTransition} />
            <motion.circle cx="94" cy="64" r="4.5" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
          </>
        );

      case 'squats':
        return (
          <>
            <line x1="74" y1="28" x2="74" y2="112" stroke="#334155" strokeWidth="3" />
            <motion.g animate={{ y: [0, 26] }} transition={animTransition}>
              <circle cx="110" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <line x1="88" y1="40" x2="132" y2="40" stroke="#e2e8f0" strokeWidth="2.5" />
              <circle cx="92" cy="40" r="8" fill="none" stroke={accent} strokeWidth="3" />
              <circle cx="128" cy="40" r="8" fill="none" stroke={accent} strokeWidth="3" />
            </motion.g>
            {/* Torso + Squatting Legs */}
            <motion.polyline
              fill="none"
              stroke={BODY_STROKE}
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ points: ['108,42 108,74 108,110', '104,68 96,92 108,110'] }}
              transition={animTransition}
            />
            <motion.ellipse rx="5" ry="9" fill={accent} animate={{ cx: [108, 102], cy: [84, 96], opacity: [0.35, 1] }} transition={animTransition} />
          </>
        );

      case 'leg-press':
        return (
          <>
            {/* Reclined Seat & 45 deg Rail */}
            <line x1="58" y1="68" x2="86" y2="96" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
            <line x1="86" y1="96" x2="164" y2="34" stroke="#1e293b" strokeWidth="4" />
            {/* Athlete */}
            <circle cx="62" cy="56" r="7" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="66" y1="64" x2="88" y2="88" stroke={BODY_STROKE} strokeWidth="9" strokeLinecap="round" />
            {/* Legs + Sled */}
            <motion.polyline
              fill="none"
              stroke={JOINT}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ points: ['88,88 118,64 146,44', '88,88 94,58 118,66'] }}
              transition={animTransition}
            />
            <motion.line stroke={accent} strokeWidth="6" strokeLinecap="round" animate={{ x1: [142, 114], y1: [34, 56], x2: [154, 126], y2: [50, 72] }} transition={animTransition} />
            <motion.circle cx="106" cy="70" r="6" fill={accent} animate={{ opacity: [0.4, 1] }} transition={animTransition} />
          </>
        );

      case 'lunges':
        return (
          <>
            <motion.g animate={{ y: [0, 18] }} transition={animTransition}>
              <circle cx="106" cy="30" r="7.5" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
              <line x1="106" y1="39" x2="106" y2="72" stroke={BODY_STROKE} strokeWidth="9.5" strokeLinecap="round" />
            </motion.g>
            {/* Front & Back Legs */}
            <motion.polyline fill="none" stroke={JOINT} strokeWidth="6" strokeLinecap="round" animate={{ points: ['106,72 126,90 132,110', '106,88 134,88 134,110'] }} transition={animTransition} />
            <motion.polyline fill="none" stroke={BODY_STROKE} strokeWidth="6" strokeLinecap="round" animate={{ points: ['106,72 86,92 78,110', '106,88 86,102 74,110'] }} transition={animTransition} />
            <motion.circle cx="122" cy="86" r="5" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
          </>
        );

      case 'leg-extension':
        return (
          <>
            <rect x="64" y="72" width="44" height="7" rx="3" fill="#334155" />
            <rect x="64" y="42" width="7" height="35" rx="3" fill="#334155" />
            <rect x="98" y="79" width="6" height="32" fill="#334155" />
            <circle cx="76" cy="36" r="7" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="76" y1="45" x2="76" y2="70" stroke={BODY_STROKE} strokeWidth="9" strokeLinecap="round" />
            <line x1="76" y1="70" x2="108" y2="70" stroke={BODY_STROKE} strokeWidth="6.5" strokeLinecap="round" />
            <motion.ellipse cx="94" cy="68" rx="10" ry="4" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <motion.line x1="108" y1="70" stroke={JOINT} strokeWidth="5.5" strokeLinecap="round" animate={{ x2: [110, 146], y2: [106, 70] }} transition={animTransition} />
            <motion.circle r="5" fill={accent} animate={{ cx: [110, 144], cy: [102, 70] }} transition={animTransition} />
          </>
        );

      case 'leg-curl':
        return (
          <>
            <rect x="66" y="74" width="66" height="7" rx="3" fill="#334155" />
            <rect x="74" y="81" width="6" height="30" fill="#334155" />
            <rect x="120" y="81" width="6" height="30" fill="#334155" />
            <circle cx="140" cy="64" r="7" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <line x1="94" y1="68" x2="132" y2="68" stroke={BODY_STROKE} strokeWidth="9" strokeLinecap="round" />
            <motion.ellipse cx="82" cy="68" rx="9" ry="4" fill={accent} animate={{ opacity: [0.35, 1] }} transition={animTransition} />
            <line x1="72" y1="69" x2="94" y2="69" stroke={BODY_STROKE} strokeWidth="6.5" strokeLinecap="round" />
            <motion.line x1="72" y1="69" stroke={JOINT} strokeWidth="5.5" strokeLinecap="round" animate={{ x2: [40, 86], y2: [72, 42] }} transition={animTransition} />
            <motion.circle r="4.5" fill={accent} animate={{ cx: [42, 86], cy: [72, 42] }} transition={animTransition} />
          </>
        );

      case 'plank':
        return (
          <>
            <rect x="40" y="106" width="140" height="5" rx="2" fill="#1e293b" />
            <circle cx="62" cy="76" r="7" fill={BODY} stroke={BODY_STROKE} strokeWidth="1.5" />
            <polyline points="72,104 66,104 68,84" fill="none" stroke={JOINT} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="68" y1="82" x2="158" y2="103" stroke={BODY_STROKE} strokeWidth="9" strokeLinecap="round" />
            {/* Breathing Isometric Core Glow */}
            <motion.ellipse
              cx="102"
              cy="91"
              rx="18"
              ry="5"
              fill={accent}
              animate={{ opacity: [0.4, 1], scale: [0.95, 1.08] }}
              transition={animTransition}
            />
          </>
        );

      case 'crunches':
      default:
        return (
          <>
            <rect x="44" y="106" width="132" height="5" rx="2" fill="#1e293b" />
            {/* Bent legs */}
            <polyline points="104,100 128,74 146,104" fill="none" stroke={BODY_STROKE} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Curling torso */}
            <motion.line
              x1="104"
              y1="100"
              stroke={BODY_STROKE}
              strokeWidth="9.5"
              strokeLinecap="round"
              animate={{ x2: [64, 78], y2: [100, 74] }}
              transition={animTransition}
            />
            <motion.circle
              r="7.5"
              fill={BODY}
              stroke={BODY_STROKE}
              strokeWidth="1.5"
              animate={{ cx: [56, 74], cy: [96, 65] }}
              transition={animTransition}
            />
            <motion.ellipse
              cx="94"
              cy="96"
              rx="10"
              ry="4.5"
              fill={accent}
              animate={{ opacity: [0.35, 1], cy: [97, 88] }}
              transition={animTransition}
            />
          </>
        );
    }
  };

  return (
    <div className="relative w-full h-36 rounded-xl bg-[#090a0e] border border-white/[0.06] overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 60%, ${accent}33, transparent 70%)`,
        }}
      />
      <svg viewBox="0 0 220 124" className="w-full h-full">
        {bgGrid}
        {renderScene()}
      </svg>
      <div className="absolute bottom-2 right-2.5 flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-white/50">
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
        LIVE KINEMATICS
      </div>
    </div>
  );
}
