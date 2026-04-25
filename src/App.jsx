import React, { useReducer, useCallback, useRef, useEffect } from 'react';
import EmailScreen from './screens/EmailScreen';
import OTPScreen from './screens/OTPScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import Toast from './components/Toast';

// ── State ──────────────────────────────────────────────────
const initialState = {
  screen: 'email',       // 'email' | 'otp' | 'workout'
  userKey: null,
  email: null,
  token: null,           // session token from GAS — never persisted
  toast: { message: '', negative: false, visible: false },
};

function reducer(state, action) {
  switch (action.type) {
    case 'CODE_SENT':
      return { ...state, screen: 'otp', userKey: action.userKey, email: action.email };
    case 'VERIFIED':
      return { ...state, screen: 'workout', userKey: action.userKey, token: action.token };
    case 'LOGOUT':
      return { ...initialState };
    case 'BACK_TO_EMAIL':
      return { ...state, screen: 'email', userKey: null, email: null };
    case 'SHOW_TOAST':
      return { ...state, toast: { message: action.message, negative: action.negative, visible: true } };
    case 'HIDE_TOAST':
      return { ...state, toast: { ...state.toast, visible: false } };
    default:
      return state;
  }
}

// ── App ────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const toastTimer = useRef(null);

  const showToast = useCallback((message, negative = false) => {
    clearTimeout(toastTimer.current);
    dispatch({ type: 'SHOW_TOAST', message, negative });
    toastTimer.current = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3500);
  }, []);

  // Cleanup on unmount
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  return (
    <>
      {state.screen === 'email' && (
        <EmailScreen
          onCodeSent={(userKey, email) => dispatch({ type: 'CODE_SENT', userKey, email })}
        />
      )}

      {state.screen === 'otp' && (
        <OTPScreen
          userKey={state.userKey}
          email={state.email}
          onVerified={(userKey, token) => dispatch({ type: 'VERIFIED', userKey, token })}
          onBack={() => dispatch({ type: 'BACK_TO_EMAIL' })}
        />
      )}

      {state.screen === 'workout' && (
        <WorkoutScreen
          token={state.token}
          onLogout={() => dispatch({ type: 'LOGOUT' })}
          showToast={showToast}
        />
      )}

      <Toast
        message={state.toast.message}
        negative={state.toast.negative}
        visible={state.toast.visible}
      />
    </>
  );
}
