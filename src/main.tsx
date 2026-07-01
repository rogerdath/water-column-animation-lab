import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import './styles.css';

const GLASS_ASSET = '/assets/water/user_glass_preserved_optimized.svg';
const MAX_LITERS = 3;
const VIEW_BOX = '0 0 360 620';

function WaterColumn({ liters }: { liters: number }) {
  const fillRatio = Math.min(liters / MAX_LITERS, 1);
  const fillHeight = 430 * fillRatio;
  const fillY = 530 - fillHeight;
  const bubbles = useMemo(
    () => Array.from({ length: 14 }, (_, index) => ({
      id: index,
      x: 105 + ((index * 37) % 150),
      size: 4 + (index % 4) * 2,
      delay: index * 0.23,
      duration: 3.3 + (index % 5) * 0.45,
    })),
    [],
  );

  return (
    <svg className="liquid-stage" viewBox={VIEW_BOX} role="img" aria-label={`${liters.toFixed(1)} liters represented as animated water inside the measuring glass`}>
      <defs>
        <clipPath id="glass-interior-clip" clipPathUnits="userSpaceOnUse">
          <path d="M93 94 C95 177 103 374 123 535 C126 563 145 579 180 579 C215 579 234 563 237 535 C257 374 265 177 267 94 C246 106 215 112 180 112 C145 112 114 106 93 94 Z" />
        </clipPath>
        <linearGradient id="water-gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#7be4ff" stopOpacity="0.86" />
          <stop offset="52%" stopColor="#24a7df" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#0a6fb8" stopOpacity="0.88" />
        </linearGradient>
        <filter id="soft-glow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g clipPath="url(#glass-interior-clip)">
        <motion.rect
          x="70"
          width="220"
          rx="30"
          fill="url(#water-gradient)"
          filter="url(#soft-glow)"
          initial={false}
          animate={{ y: fillY, height: fillHeight }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        />
        <motion.path
          d="M61 0 C95 17 118 -15 151 3 C185 21 212 -12 246 3 C281 18 305 -10 332 4 L332 76 L61 76 Z"
          fill="#bdf6ff"
          opacity="0.55"
          initial={false}
          animate={{ y: fillY - 13, x: [-18, 11, -18] }}
          transition={{ y: { type: 'spring', stiffness: 70, damping: 18 }, x: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        />
        <motion.path
          d="M44 0 C83 -14 112 19 152 3 C188 -12 223 19 260 1 C293 -15 320 11 348 2 L348 54 L44 54 Z"
          fill="#ffffff"
          opacity="0.22"
          initial={false}
          animate={{ y: fillY + 12, x: [15, -13, 15] }}
          transition={{ y: { type: 'spring', stiffness: 70, damping: 18 }, x: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' } }}
        />
        {bubbles.map((bubble) => (
          <motion.circle
            key={bubble.id}
            cx={bubble.x}
            cy="560"
            r={bubble.size}
            fill="#e8fbff"
            opacity="0.48"
            animate={{ cy: [560, Math.max(fillY + 24, 132)], x: [bubble.x, bubble.x + 8, bubble.x - 5], opacity: [0, 0.5, 0] }}
            transition={{ duration: bubble.duration, delay: bubble.delay, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
      </g>
    </svg>
  );
}

function BeregnConsumptionPage() {
  const [liters, setLiters] = useState(1.8);
  const percentage = Math.round((liters / MAX_LITERS) * 100);

  return (
    <main className="page-shell">
      <section className="copy-panel" aria-labelledby="page-title">
        <p className="eyebrow">Beregn dit vandindtag</p>
        <h1 id="page-title">Interactive water visualization</h1>
        <p>
          The approved measuring glass SVG is preserved as the fixed vessel shell while animated SVG water layers, waves, and bubbles are clipped inside it.
        </p>
        <label className="range-label" htmlFor="consumption-range">
          Daily consumption <strong>{liters.toFixed(1)} L</strong>
        </label>
        <input
          id="consumption-range"
          type="range"
          min="0"
          max={MAX_LITERS}
          step="0.1"
          value={liters}
          onChange={(event) => setLiters(Number(event.target.value))}
        />
      </section>

      <section className="visual-card" aria-label="Water measuring glass visualization">
        <div className="glass-stack">
          <WaterColumn liters={liters} />
          <img className="glass-shell" src={GLASS_ASSET} alt="Approved measuring glass vessel" />
          <div className="readout">{percentage}%</div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BeregnConsumptionPage />
  </React.StrictMode>,
);
