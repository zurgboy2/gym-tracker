import React from 'react';

const variants = {
  primary: {
    background: 'var(--accent)',
    color: '#000',
    border: 'none',
    fontWeight: 700,
  },
  secondary: {
    background: 'var(--surface2)',
    color: 'var(--text)',
    border: '1px solid var(--border2)',
    fontWeight: 600,
  },
  ghost: {
    background: 'none',
    color: 'var(--muted2)',
    border: '1px dashed var(--border2)',
    fontWeight: 500,
  },
  back: {
    background: 'none',
    color: 'var(--muted2)',
    border: 'none',
    fontWeight: 500,
    fontSize: '11px',
    letterSpacing: '0.15em',
    padding: '0',
  },
};

export default function Btn({
  children,
  variant = 'primary',
  fullWidth = false,
  style,
  disabled,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={disabled}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: variant === 'back' ? '11px' : '14px',
        letterSpacing: variant === 'back' ? '0.15em' : '0.08em',
        textTransform: 'uppercase',
        borderRadius: 'var(--radius)',
        padding: variant === 'back' ? '0' : '13px 20px',
        width: fullWidth ? '100%' : 'auto',
        transition: 'opacity var(--transition), transform 0.1s ease, box-shadow var(--transition)',
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...variants[variant],
        ...style,
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.opacity = '0.88'; }}
      onMouseLeave={e => { if (!disabled) e.currentTarget.style.opacity = '1'; }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = 'scale(0.975)'; }}
      onMouseUp={e => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {children}
    </button>
  );
}
