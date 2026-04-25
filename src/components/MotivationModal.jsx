import React, { useEffect, useRef } from 'react';

const ICONS = {
  better: '↑',
  worse:  '↓',
  same:   '→',
  first:  '★',
};

const COLOURS = {
  better: { bg: 'var(--accent)',   text: '#000' },
  worse:  { bg: 'var(--accent2)',  text: '#fff' },
  same:   { bg: 'var(--surface3)', text: 'var(--text)' },
  first:  { bg: 'var(--accent)',   text: '#000' },
};

export default function MotivationModal({ visible, type = 'same', message, onDismiss }) {
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    if (!visible) return;
    const handler = e => { if (e.key === 'Escape') onDismiss(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [visible, onDismiss]);

  if (!visible) return null;

  const colours = COLOURS[type] || COLOURS.same;
  const icon    = ICONS[type]   || '→';

  return (
    <>
      {/* Backdrop */}
      <div
        ref={overlayRef}
        onClick={onDismiss}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.75)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          animation: 'fadeIn 0.2s ease',
        }}
      >
        {/* Card — stop propagation so clicking card doesn't close */}
        <div
          onClick={e => e.stopPropagation()}
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border2)',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '340px',
            overflow: 'hidden',
            animation: 'slideUp 0.28s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          {/* Colour band */}
          <div style={{
            background: colours.bg,
            color: colours.text,
            padding: '28px 24px 20px',
            textAlign: 'center',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '72px',
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: '4px',
            }}>
              {icon}
            </div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              opacity: 0.75,
            }}>
              {type === 'better' ? 'Personal best' :
               type === 'worse'  ? 'Tough session' :
               type === 'first'  ? 'First session' : 'Consistent'}
            </div>
          </div>

          {/* Message */}
          <div style={{ padding: '20px 24px 24px' }}>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              color: 'var(--text2)',
              lineHeight: 1.6,
              textAlign: 'center',
              marginBottom: '20px',
            }}>
              {message}
            </p>

            <button
              onClick={onDismiss}
              style={{
                width: '100%',
                background: colours.bg,
                color: colours.text,
                border: 'none',
                borderRadius: 'var(--radius)',
                padding: '12px',
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Let's go
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
      `}</style>
    </>
  );
}
