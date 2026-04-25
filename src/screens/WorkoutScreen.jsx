import React, { useState, useEffect, useRef } from 'react';
import Screen from '../components/Screen';
import Logo from '../components/Logo';
import Btn from '../components/Btn';
import SetRow from '../components/SetRow';
import HistoryExpander from '../components/HistoryExpander';
import MotivationModal from '../components/MotivationModal';
import {
  getGreeting, getExerciseList, getExerciseData, saveSession,
} from '../api';

function prettify(key) {
  return key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function today() {
  return new Date().toISOString().split('T')[0];
}

let nextId = 1;
function makeSet(reps = '', weight = '') {
  return { id: nextId++, reps, weight };
}

// ── Compare current sets to last session ──────────────────
// Returns 'better' | 'worse' | 'same' | 'first'
function compareToLast(currentSets, lastSession) {
  if (!lastSession || !lastSession.sets || lastSession.sets.length === 0) return 'first';

  const currentVolume = currentSets.reduce(
    (acc, s) => acc + (parseFloat(s.reps) || 0) * (parseFloat(s.weight) || 0), 0
  );
  const lastVolume = lastSession.sets.reduce(
    (acc, s) => acc + (s.reps * s.weight), 0
  );

  if (currentVolume > lastVolume) return 'better';
  if (currentVolume < lastVolume) return 'worse';
  return 'same';
}

const MODAL_MESSAGES = {
  better: [
    'Volume up. That\'s how progress is made.',
    'More than last time. Keep stacking.',
    'Stronger than yesterday. Simple as that.',
  ],
  worse: [
    'Not every session is a PR. Show up again.',
    'Down day. It happens. Rest and come back.',
    'Below last time — but you still showed up.',
  ],
  same: [
    'Consistent. Consistency beats intensity long term.',
    'Same as last time. Solid foundation.',
    'Matched it. Next session, go one more.',
  ],
  first: [
    'First session logged. The baseline starts here.',
    'No comparison yet — this is your starting point.',
    'First entry. Every session from here is data.',
  ],
};

function pickMessage(type) {
  const pool = MODAL_MESSAGES[type] || MODAL_MESSAGES.same;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function WorkoutScreen({ token, onLogout }) {
  const [greeting, setGreeting]         = useState('');
  const [exercises, setExercises]       = useState([]);
  const [exercise, setExercise]         = useState('');
  const [newExInput, setNewExInput]     = useState('');
  const [showNewEx, setShowNewEx]       = useState(false);
  const [exerciseData, setExerciseData] = useState(null);
  const [sets, setSets]                 = useState([]);
  const [date, setDate]                 = useState(today());
  const [saving, setSaving]             = useState(false);
  const [saved, setSaved]               = useState(false);
  const [loadingEx, setLoadingEx]       = useState(false);
  const [modal, setModal]               = useState({ visible: false, type: 'same', message: '' });

  useEffect(() => {
    getGreeting(token).then(msg => setGreeting(msg || 'Welcome back.')).catch(() => {});
    getExerciseList(token).then(list => setExercises(list)).catch(() => {});
  }, [token]);

  async function onSelectExercise(val) {
    setExercise(val);
    setSaved(false);
    setExerciseData(null);
    setSets([]);

    if (val === '__new__') { setShowNewEx(true); return; }
    setShowNewEx(false);
    if (!val) return;

    setLoadingEx(true);
    try {
      const data = await getExerciseData(token, val);
      setExerciseData(data);
      const lastSets = data?.sessions?.[0]?.sets ?? [];
      setSets(lastSets.length > 0
        ? lastSets.map(s => makeSet(s.reps, s.weight))
        : [makeSet()]);
    } catch (e) {
      setSets([makeSet()]);
    } finally {
      setLoadingEx(false);
    }
  }

  function confirmNewExercise() {
    const key = newExInput.trim()
      .toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    if (!key) return;
    setExercises(prev => prev.includes(key) ? prev : [...prev, key].sort());
    setExercise(key);
    setShowNewEx(false);
    setNewExInput('');
    setExerciseData(null);
    setSets([makeSet()]);
  }

  function addSet()       { setSets(prev => [...prev, makeSet()]); }
  function removeSet(id)  { setSets(prev => prev.filter(s => s.id !== id)); }

  function handleSetChange(id, field, value) {
    setSets(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  }

  async function handleSave() {
    if (!exercise || sets.length === 0) return;
    setSaving(true);

    const payload = sets
      .filter(s => s.reps || s.weight)
      .map((s, i) => ({
        set:    i + 1,
        reps:   parseFloat(s.reps)   || 0,
        weight: parseFloat(s.weight) || 0,
      }));

    // Compare before saving
    const lastSession = exerciseData?.sessions?.[0] ?? null;
    const type        = compareToLast(sets, lastSession);
    const message     = pickMessage(type);

    try {
      const result = await saveSession(token, exercise, date, payload);
      if (result.success) {
        setSaved(true);
        setModal({ visible: true, type, message });
        // Refresh history quietly
        getExerciseData(token, exercise).then(fresh => setExerciseData(fresh)).catch(() => {});
      }
    } catch (e) {
      // silent — user sees no save confirmation, they can retry
    } finally {
      setSaving(false);
    }
  }

  const showSets = exercise && exercise !== '__new__' && !showNewEx;

  return (
    <Screen>
      <Logo />

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <Btn variant="back" onClick={onLogout}>← Log out</Btn>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: '1px solid var(--border)',
            color: 'var(--muted2)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.1em',
            padding: '4px 0',
            outline: 'none',
            cursor: 'pointer',
          }}
        />
      </div>

      {/* Greeting */}
      {greeting && (
        <div style={{
          background: 'var(--accent)',
          color: '#000',
          padding: '14px 18px',
          borderRadius: 'var(--radius2)',
          fontFamily: 'var(--font-display)',
          fontSize: '18px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.03em',
          marginBottom: '28px',
          lineHeight: 1.2,
        }}>
          {greeting}
        </div>
      )}

      {/* Exercise selector */}
      <div style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>
        Exercise
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <select
          value={exercise}
          onChange={e => onSelectExercise(e.target.value)}
          style={{
            flex: 1,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: exercise ? 'var(--text)' : 'var(--muted2)',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            padding: '11px 32px 11px 14px',
            outline: 'none',
            cursor: 'pointer',
            WebkitAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23555' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
          }}
        >
          <option value="">— select exercise —</option>
          {exercises.map(ex => (
            <option key={ex} value={ex}>{prettify(ex)}</option>
          ))}
          <option value="__new__">+ New exercise…</option>
        </select>
      </div>

      {/* New exercise input */}
      {showNewEx && (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <input
            autoFocus
            type="text"
            placeholder="e.g. overhead press"
            value={newExInput}
            onChange={e => setNewExInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && confirmNewExercise()}
            style={{
              flex: 1,
              background: 'var(--surface)',
              border: '1px solid var(--accent)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              padding: '11px 14px',
              outline: 'none',
            }}
          />
          <Btn variant="secondary" onClick={confirmNewExercise}>Add</Btn>
        </div>
      )}

      {/* Loading */}
      {loadingEx && (
        <div style={{ display: 'flex', gap: '5px', padding: '24px 0', justifyContent: 'center' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: '5px', height: '5px',
              background: 'var(--accent)',
              borderRadius: '50%',
              animation: `blink 1.2s ${i * 0.2}s infinite`,
            }} />
          ))}
        </div>
      )}

      {/* Sets area */}
      {showSets && !loadingEx && (
        <>
          <div style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px', marginTop: '8px' }}>
            Sets
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '32px 1fr 1fr 40px',
            gap: '8px',
            padding: '0 4px 8px',
            borderBottom: '1px solid var(--border)',
            marginBottom: '8px',
          }}>
            {['Set', 'Reps', 'kg', ''].map((h, i) => (
              <span key={i} style={{
                fontSize: '10px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                textAlign: i === 0 ? 'left' : 'center',
                paddingLeft: i === 0 ? '4px' : 0,
              }}>{h}</span>
            ))}
          </div>

          {sets.map((s, i) => (
            <SetRow
              key={s.id}
              n={i + 1}
              reps={s.reps}
              weight={s.weight}
              onChange={(_, field, val) => handleSetChange(s.id, field, val)}
              onRemove={() => removeSet(s.id)}
            />
          ))}

          <Btn variant="ghost" fullWidth onClick={addSet} style={{ marginTop: '8px' }}>
            + Add set
          </Btn>

          <div style={{ marginTop: '20px' }}>
            <Btn fullWidth onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : 'Save session'}
            </Btn>
          </div>

          {saved && (
            <div style={{
              marginTop: '12px',
              background: 'var(--surface)',
              border: '1px solid var(--accent)',
              borderRadius: 'var(--radius)',
              padding: '13px 16px',
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              textAlign: 'center',
            }}>
              ✓ Session saved
            </div>
          )}

          <HistoryExpander sessions={exerciseData?.sessions ?? []} />
        </>
      )}

      {/* Motivation modal */}
      <MotivationModal
        visible={modal.visible}
        type={modal.type}
        message={modal.message}
        onDismiss={() => setModal(m => ({ ...m, visible: false }))}
      />

      <style>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0.2; }
          40% { opacity: 1; }
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        input[type=number] { -moz-appearance: textfield; }
      `}</style>
    </Screen>
  );
}
