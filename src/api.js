// ============================================================
//  API — all calls go through the Heroku GAS proxy
//  Set REACT_APP_PROXY_URL in your .env file
// ============================================================

const PROXY_URL = process.env.REACT_APP_PROXY_URL;
const SCRIPT_ID = 'gym_script';

async function call(action, payload = {}, token = null) {
  const body = { script_id: SCRIPT_ID, action, ...payload };
  if (token) body.token = token;

  const res = await fetch(`${PROXY_URL}/api/gas/proxy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// ── Auth ──────────────────────────────────────────────────
export const sendOTP = (email) =>
  call('sendOTP', { email });

export const verifyOTP = (userKey, code) =>
  call('verifyOTP', { userKey, code });

// ── Authenticated ─────────────────────────────────────────
export const getGreeting = (token) =>
  call('getGreeting', {}, token);

export const getExerciseList = (token) =>
  call('getExerciseList', {}, token);

export const getExerciseData = (token, exerciseName) =>
  call('getExerciseData', { exerciseName }, token);

export const getSetMessage = (token, exerciseName, setNumber, reps, weight) =>
  call('getSetMessage', { exerciseName, setNumber, reps, weight }, token);

export const saveSession = (token, exerciseName, date, sets) =>
  call('saveSession', { exerciseName, date, sets }, token);
