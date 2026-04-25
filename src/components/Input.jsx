import React, { useState } from 'react';

export default function Input({ style, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <input
      {...props}
      onFocus={e => { setFocused(true); props.onFocus?.(e); }}
      onBlur={e => { setFocused(false); props.onBlur?.(e); }}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        color: 'var(--text)',
        fontFamily: 'var(--font-mono)',
        fontSize: '13px',
        padding: '11px 14px',
        outline: 'none',
        transition: 'border-color var(--transition)',
        WebkitAppearance: 'none',
        appearance: 'none',
        boxShadow: focused ? '0 0 0 3px rgba(212,245,60,0.07)' : 'none',
        ...style,
      }}
    />
  );
}
