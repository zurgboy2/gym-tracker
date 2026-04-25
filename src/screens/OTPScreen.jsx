import React, { useState, useEffect, useRef } from 'react';
import Screen from '../components/Screen';
import Logo from '../components/Logo';
import Input from '../components/Input';
import Btn from '../components/Btn';
import { verifyOTP } from '../api';

export default function OTPScreen({ userKey, email, onVerified, onBack }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  async function handleVerify() {
    setError('');
    if (!code.trim()) { setError('Please enter the code.'); return; }

    setLoading(true);
    try {
      const result = await verifyOTP(userKey, code.trim());
      if (!result.success) {
        setError(result.message || 'Invalid code.');
      } else {
        onVerified(result.userKey, result.token);
      }
    } catch (e) {
      setError('Could not reach the server. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Logo />

      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(52px, 13vw, 80px)',
        fontWeight: 900,
        lineHeight: 0.88,
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        marginBottom: '12px',
      }}>
        Check<br />your<br />email
      </div>

      <p style={{
        color: 'var(--muted2)',
        fontSize: '11px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '44px',
      }}>
        Code sent to <span style={{ color: 'var(--text2)' }}>{email}</span>
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          ref={inputRef}
          type="number"
          placeholder="000000"
          value={code}
          onChange={e => setCode(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleVerify()}
          style={{
            width: '100%',
            fontSize: '32px',
            textAlign: 'center',
            letterSpacing: '0.25em',
            padding: '16px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text)',
            fontFamily: 'var(--font-mono)',
            outline: 'none',
            MozAppearance: 'textfield',
            WebkitAppearance: 'none',
          }}
        />

        <Btn fullWidth onClick={handleVerify} disabled={loading}>
          {loading ? 'Verifying…' : 'Verify →'}
        </Btn>

        <Btn variant="ghost" fullWidth onClick={onBack} style={{ marginTop: '2px' }}>
          ← Different email
        </Btn>

        {error && (
          <p style={{ color: 'var(--accent2)', fontSize: '12px', marginTop: '2px' }}>
            {error}
          </p>
        )}
      </div>
    </Screen>
  );
}
