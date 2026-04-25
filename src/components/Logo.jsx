import React from 'react';

export default function Logo() {
  return (
    <div style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: '11px',
      letterSpacing: '0.3em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      marginBottom: '52px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    }}>
      GYM
      <span style={{
        display: 'inline-block',
        width: '7px',
        height: '7px',
        background: 'var(--accent)',
        borderRadius: '1px',
      }} />
      LOG
    </div>
  );
}
