import React, { useState, useEffect, useRef } from 'react';
import Screen from '../components/Screen';
import Logo from '../components/Logo';
import Input from '../components/Input';
import Btn from '../components/Btn';
import { sendOTP } from '../api';

export default function EmailScreen({ onCodeSent }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  async function handleSubmit() {
    setError('');
    const trimmed = email.trim();
    if (!trimmed) { setError('Please enter your email.'); return; }

    setLoading(true);
    try {
      const result = await sendOTP(trimmed);
      if (!result.success) {
        setError(result.message || 'Something went wrong.');
      } else {
        onCodeSent(result.userKey, trimmed);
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
        fontSize: 'clamp(56px, 15vw, 88px)',
        fontWeight: 900,
        lineHeight: 0.88,
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        marginBottom: '12px',
      }}>
        Who's<br />lifting?
      </div>

      <p style={{
        color: 'var(--muted2)',
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        marginBottom: '44px',
      }}>
        Enter your email to receive a login code
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Input
          ref={inputRef}
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          style={{ width: '100%', fontSize: '15px', padding: '14px 16px' }}
        />

        <Btn fullWidth onClick={handleSubmit} disabled={loading}>
          {loading ? 'Sending…' : 'Send code →'}
        </Btn>

        {error && (
          <p style={{ color: 'var(--accent2)', fontSize: '12px', marginTop: '2px' }}>
            {error}
          </p>
        )}
      </div>

      {/* Decorative rule */}
      <div style={{
        marginTop: 'auto',
        paddingTop: '48px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
        <span style={{ color: 'var(--muted)', fontSize: '10px', letterSpacing: '0.2em' }}>
          PRIVATE ACCESS
        </span>
        <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      </div>
    </Screen>
  );
}
