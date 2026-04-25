import React, { useState } from 'react';
import HistoryChart from './HistoryChart';

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return new Date(y, m - 1, d).toLocaleDateString('en-IE', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export default function HistoryExpander({ sessions }) {
  const [open, setOpen]           = useState(false);
  const [chartOpen, setChartOpen] = useState(false);

  if (!sessions || sessions.length === 0) return null;

  return (
    <div style={{
      marginTop: '28px',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius2)',
      overflow: 'hidden',
    }}>
      {/* ── Header toggle ── */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          background: 'var(--surface)',
          border: 'none',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          color: 'var(--muted2)',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          transition: 'color var(--transition)',
        }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--muted2)'}
      >
        <span>Full history · {sessions.length} session{sessions.length !== 1 ? 's' : ''}</span>
        <span style={{
          fontSize: '10px',
          transition: 'transform 0.22s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          display: 'inline-block',
        }}>▼</span>
      </button>

      {open && (
        <div style={{
          padding: '16px',
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}>

          {/* ── Chart toggle ── */}
          {sessions.length >= 2 && (
            <button
              onClick={() => setChartOpen(o => !o)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'none',
                border: `1px solid ${chartOpen ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                padding: '6px 12px',
                marginBottom: '16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: chartOpen ? 'var(--accent)' : 'var(--muted2)',
                cursor: 'pointer',
                transition: 'all var(--transition)',
              }}
            >
              <span>{chartOpen ? '▲' : '▼'}</span>
              {chartOpen ? 'Hide chart' : 'Show progress chart'}
            </button>
          )}

          {/* ── Chart ── */}
          {chartOpen && <HistoryChart sessions={sessions} />}

          {/* ── Sessions table ── */}
          <div style={{ overflowX: 'auto', marginTop: chartOpen ? '20px' : '0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr>
                  {['Date', 'Sets'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left',
                      color: 'var(--muted)',
                      fontSize: '10px',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      padding: '0 8px 10px',
                      borderBottom: '1px solid var(--border)',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sessions.map((s, i) => (
                  <tr key={i}>
                    <td style={{
                      padding: '10px 8px',
                      borderBottom: i < sessions.length - 1 ? '1px solid var(--border)' : 'none',
                      fontFamily: 'var(--font-display)',
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--text)',
                      whiteSpace: 'nowrap',
                      verticalAlign: 'top',
                    }}>
                      {formatDate(s.date)}
                    </td>
                    <td style={{
                      padding: '10px 8px',
                      borderBottom: i < sessions.length - 1 ? '1px solid var(--border)' : 'none',
                      verticalAlign: 'top',
                    }}>
                      {s.sets.map((set, j) => (
                        <span key={j} style={{
                          display: 'inline-block',
                          background: 'var(--surface2)',
                          border: '1px solid var(--border)',
                          borderRadius: '2px',
                          padding: '2px 7px',
                          fontSize: '11px',
                          color: 'var(--muted2)',
                          margin: '2px 3px 2px 0',
                          whiteSpace: 'nowrap',
                        }}>
                          {set.set}. {set.reps}r × {set.weight}kg
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
