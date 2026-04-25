import React, { useEffect, useRef } from 'react';

export default function Screen({ children, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.38s ease, transform 0.38s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, []);

  return (
    <div
      ref={ref}
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 22px 48px',
        maxWidth: '540px',
        margin: '0 auto',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
