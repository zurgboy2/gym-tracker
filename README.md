# Gym■Log — React Frontend

Personal gym tracker. React frontend → Heroku proxy → Google Apps Script backend.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
# Edit .env.local and set your Heroku URL
```

### 3. Run locally
```bash
npm start
```

### 4. Deploy to GitHub Pages

First, update `package.json` — set `homepage` to your actual GitHub Pages URL:
```json
"homepage": "https://YOUR_USERNAME.github.io/gym-tracker"
```

Then:
```bash
npm run deploy
```

This builds and pushes to the `gh-pages` branch automatically.

## Environment Variables

| Variable | Description |
|---|---|
| `REACT_APP_PROXY_URL` | Base URL of your Heroku Flask app (no trailing slash) |

## Architecture

```
React (GitHub Pages)
  → POST /api/gas/proxy  (Heroku Flask)
    → Google Apps Script doPost
      → Google Drive (exercise JSON files)
```

## Auth flow

1. User enters email → `sendOTP` → GAS emails a 6-digit code
2. User enters code → `verifyOTP` → GAS returns a signed session token (HMAC, 8hr TTL)
3. Token stored in React state (never localStorage) — sent with every subsequent request
4. GAS validates token on every authenticated action
