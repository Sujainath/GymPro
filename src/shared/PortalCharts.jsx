import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function AnimatedStatNumber({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const numeric = Number(value) || 0;

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let raf;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(numeric * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [numeric]);

  return (
    <span className="font-numeric tabular-nums">
      {prefix}
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function AreaLineChart({
  data = [],
  accent = '#CCFF00',
  valuePrefix = '',
  valueSuffix = '',
  height = 190,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data.length) {
    return (
      <div className="h-44 flex items-center justify-center text-xs font-mono-tech text-white/40">
        NO DATA POINTS RECORDED
      </div>
    );
  }

  const values = data.map((d) => Number(d.value) || 0);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const pad = Math.max(1, (maxVal - minVal) * 0.2);
  const yMin = Math.max(0, minVal - pad);
  const yMax = maxVal + pad;

  const w = 520;
  const h = height;
  const padX = 28;
  const padY = 22;

  const pts = data.map((d, i) => {
    const x =
      data.length === 1
        ? w / 2
        : padX + (i / (data.length - 1)) * (w - padX * 2);
    const y =
      h - padY - ((d.value - yMin) / Math.max(1e-5, yMax - yMin)) * (h - padY * 2);
    return { ...d, x, y };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${h - padY} L ${pts[0].x} ${h - padY} Z`;

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id={`areaGrad-${accent.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal Reference Lines */}
        {[0.2, 0.5, 0.8].map((r, i) => (
          <line
            key={i}
            x1={padX}
            y1={padY + r * (h - padY * 2)}
            x2={w - padX}
            y2={padY + r * (h - padY * 2)}
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="4 4"
          />
        ))}

        {/* Area */}
        <motion.path
          d={areaPath}
          fill={`url(#areaGrad-${accent.replace('#', '')})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke={accent}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />

        {/* Interactive Nodes */}
        {pts.map((p, i) => (
          <g
            key={i}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === i ? 6 : 4}
              fill={hoveredIdx === i ? '#ffffff' : accent}
              stroke="#050507"
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={h - 4}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>

      {hoveredIdx !== null && pts[hoveredIdx] && (
        <div
          className="pointer-events-none absolute -top-2 px-2.5 py-1 rounded-lg bg-black/90 border border-white/15 text-[11px] font-mono-tech text-white shadow-xl"
          style={{
            left: `${Math.min(82, Math.max(10, (pts[hoveredIdx].x / w) * 100))}%`,
            transform: 'translateX(-50%)',
          }}
        >
          <span className="text-white/55 mr-1.5">{pts[hoveredIdx].label}:</span>
          <strong style={{ color: accent }}>
            {valuePrefix}
            {pts[hoveredIdx].value.toLocaleString('en-IN')}
            {valueSuffix}
          </strong>
        </div>
      )}
    </div>
  );
}

export function BarMetricChart({ data = [], accent = '#CCFF00', valuePrefix = '' }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="flex items-end justify-between gap-2.5 h-44 pt-6">
      {data.map((d, idx) => {
        const pct = Math.max(6, Math.round((d.value / max) * 100));
        return (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
            <span className="text-[10px] font-mono-tech text-white/50 group-hover:text-white transition">
              {valuePrefix}
              {d.value.toLocaleString('en-IN')}
            </span>
            <div className="w-full max-w-[38px] flex-1 bg-white/[0.04] rounded-xl overflow-hidden flex items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.7, delay: idx * 0.06, ease: 'easeOut' }}
                className="w-full rounded-t-xl transition-opacity group-hover:opacity-100 opacity-85"
                style={{
                  background: `linear-gradient(180deg, ${d.color || accent} 0%, ${d.color || accent}44 100%)`,
                }}
              />
            </div>
            <span className="text-[10px] font-mono-tech uppercase text-white/55 truncate max-w-full">
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white/[0.04] border border-white/10" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 h-72 rounded-3xl bg-white/[0.04] border border-white/10" />
        <div className="lg:col-span-4 h-72 rounded-3xl bg-white/[0.04] border border-white/10" />
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="p-10 rounded-3xl glass-panel border-white/10 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] flex items-center justify-center mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h4 className="font-display text-xl font-bold uppercase text-white">{title}</h4>
      <p className="mt-1.5 max-w-md text-sm text-white/60">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 px-5 py-2.5 rounded-xl bg-[#CCFF00] text-black font-mono-tech text-xs font-bold uppercase cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
