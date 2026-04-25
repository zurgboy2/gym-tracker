import React, { useState, useRef, useEffect } from 'react';

export default function SetRow({ n, reps, weight, onChange, onRemove, flash }) {
  const rowRef = useRef(null);

  useEffect(() => {
    if (!flash || !rowRef.current) return;
    const el = rowRef.current;
    el.style.background = flash === 'better'
      ? 'rgba(212,245,60,0.12)'
      : 'rgba(255,79,79,0.1)';
    const t = setTimeout(() => { el.style.background = 'transparent'; }, 600);
    return () => clearTimeout(t);
  }, [flash]);

  return (
    <div
      ref={rowRef}
      style={{
        display: 'grid',
        gridTemplateColumns: '32px 1fr 1fr 40px',
        gap: '8px',
        alignItems: 'center',
        padding: '4px',
        borderRadius: 'var(--radius)',
        transition: 'background 0.55s ease',
        marginBottom: '6px',
      }}
    >
      {/* Set number */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '20px',
        fontWeight: 700,
        color: 'var(--muted)',
        lineHeight: 1,
        paddingLeft: '4px',
      }}>
        {n}
      </div>

      {/* Reps */}
      <SetInput
        value={reps}
        placeholder="0"
        onChange={v => onChange(n, 'reps', v)}
      />

      {/* Weight */}
      <SetInput
        value={weight}
        placeholder="0"
        step="0.5"
        onChange={v => onChange(n, 'weight', v)}
      />

      {/* Remove */}
      <button
        onClick={() => onRemove(n)}
        title="Remove set"
        style={{
          width: '34px',
          height: '34px',
          background: 'none',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          color: 'var(--muted)',
          fontSize: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 'auto',
          cursor: 'pointer',
          transition: 'border-color var(--transition), color var(--transition)',
          lineHeight: 1,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--accent2)';
          e.currentTarget.style.color = 'var(--accent2)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.color = 'var(--muted)';
        }}
      >
        ×
      </button>
    </div>
  );
}

function SetInput({ value, onChange, placeholder, step }) {
  const [focused, setFocused] = useState(false);

  return (
    <input
      type="number"
      value={value}
      placeholder={placeholder}
      step={step || '1'}
      min="0"
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%',
        textAlign: 'center',
        fontSize: '20px',
        fontWeight: 500,
        fontFamily: 'var(--font-mono)',
        padding: '10px 6px',
        background: focused ? 'var(--surface2)' : 'var(--surface)',
        border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        color: 'var(--text)',
        outline: 'none',
        transition: 'border-color var(--transition), background var(--transition)',
        boxShadow: focused ? '0 0 0 3px rgba(212,245,60,0.07)' : 'none',
        MozAppearance: 'textfield',
        WebkitAppearance: 'none',
      }}
    />
  );
}
