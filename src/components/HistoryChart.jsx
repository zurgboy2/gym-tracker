import React, { useState } from 'react';

function formatDateShort(iso) {
  const [y, m, d] = iso.split('-');
  return new Date(y, m - 1, d).toLocaleDateString('en-IE', {
    day: 'numeric', month: 'short',
  });
}

// Total volume per session: sum of reps * weight across all sets
function sessionVolume(session) {
  return session.sets.reduce((acc, s) => acc + (s.reps * s.weight), 0);
}

// Max weight lifted in a session (peak set)
function sessionMaxWeight(session) {
  return Math.max(...session.sets.map(s => s.weight), 0);
}

export default function HistoryChart({ sessions }) {
  const [metric, setMetric] = useState('volume'); // 'volume' | 'maxWeight'

  if (!sessions || sessions.length < 2) return null;

  // Sessions are stored newest-first — reverse for chronological chart
  const chronological = [...sessions].reverse();

  const points = chronological.map(s => ({
    date: s.date,
    value: metric === 'volume' ? sessionVolume(s) : sessionMaxWeight(s),
  }));

  const W = 480, H = 160;
  const padL = 44, padR = 16, padT = 16, padB = 36;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  const values = points.map(p => p.value);
  const minV   = Math.min(...values);
  const maxV   = Math.max(...values);
  const range  = maxV - minV || 1;

  function xPos(i) { return padL + (i / (points.length - 1)) * chartW; }
  function yPos(v) { return padT + chartH - ((v - minV) / range) * chartH; }

  const polyline = points.map((p, i) => `${xPos(i)},${yPos(p.value)}`).join(' ');

  // Area fill path
  const areaPath = [
    `M ${xPos(0)},${padT + chartH}`,
    ...points.map((p, i) => `L ${xPos(i)},${yPos(p.value)}`),
    `L ${xPos(points.length - 1)},${padT + chartH}`,
    'Z',
  ].join(' ');

  // Y axis ticks
  const yTicks = [minV, minV + range * 0.5, maxV];

  // Which points to label on X axis (first, last, and maybe middle)
  const xLabelIndices = new Set([0, points.length - 1]);
  if (points.length > 4) xLabelIndices.add(Math.floor(points.length / 2));

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Metric toggle */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        {[
          { key: 'volume',    label: 'Volume (kg·reps)' },
          { key: 'maxWeight', label: 'Peak weight (kg)' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setMetric(key)}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '5px 10px',
              borderRadius: 'var(--radius)',
              border: `1px solid ${metric === key ? 'var(--accent)' : 'var(--border)'}`,
              background: metric === key ? 'rgba(212,245,60,0.08)' : 'none',
              color: metric === key ? 'var(--accent)' : 'var(--muted2)',
              cursor: 'pointer',
              transition: 'all var(--transition)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SVG Chart */}
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: '100%', minWidth: '260px', display: 'block' }}
        >
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="var(--accent)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"    />
            </linearGradient>
          </defs>

          {/* Y grid lines */}
          {yTicks.map((v, i) => (
            <g key={i}>
              <line
                x1={padL} y1={yPos(v)} x2={W - padR} y2={yPos(v)}
                stroke="var(--border)" strokeWidth="1" strokeDasharray="3,3"
              />
              <text
                x={padL - 6} y={yPos(v) + 4}
                textAnchor="end"
                fill="var(--muted)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                {Math.round(v)}
              </text>
            </g>
          ))}

          {/* Area fill */}
          <path d={areaPath} fill="url(#areaGrad)" />

          {/* Line */}
          <polyline
            points={polyline}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Data points + X labels */}
          {points.map((p, i) => (
            <g key={i}>
              <circle
                cx={xPos(i)} cy={yPos(p.value)} r="3"
                fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5"
              />
              {xLabelIndices.has(i) && (
                <text
                  x={xPos(i)} y={H - 4}
                  textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'}
                  fill="var(--muted)"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {formatDateShort(p.date)}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
