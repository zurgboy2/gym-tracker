import React, { useEffect, useRef } from 'react';

const styles = {
  toast: {
    position: 'fixed',
    bottom: '28px',
    left: '50%',
    transform: 'translateX(-50%) translateY(100px)',
    background: 'var(--surface2)',
    border: '1px solid var(--border2)',
    borderLeft: '3px solid var(--accent)',
    borderRadius: 'var(--radius2)',
    padding: '12px 18px',
    fontSize: '12px',
    color: 'var(--text2)',
    maxWidth: '360px',
    width: 'calc(100% - 40px)',
    zIndex: 999,
    opacity: 0,
    transition: 'transform 0.32s cubic-bezier(0.22,1,0.36,1), opacity 0.32s ease',
    pointerEvents: 'none',
    letterSpacing: '0.02em',
  },
  toastShow: {
    transform: 'translateX(-50%) translateY(0)',
    opacity: 1,
  },
  toastNeg: {
    borderLeftColor: 'var(--accent2)',
  },
};

export default function Toast({ message, negative, visible }) {
  return (
    <div style={{
      ...styles.toast,
      ...(visible ? styles.toastShow : {}),
      ...(negative ? styles.toastNeg : {}),
    }}>
      {message}
    </div>
  );
}
