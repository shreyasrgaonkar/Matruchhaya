// ============================================================
//  auth.js — Matruchhaya shared auth helper
//  Include this script on every page that needs auth.
//  ▶ Replace the URL below with your deployed Apps Script URL.
// ============================================================

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzxBGLGq42yoMuKnGsJLqErEscsPgw33Tp4q_KKfNggjwkwmq1Aq9y6CxJp4Iw2e2tG/exec";

// ── Save / load session from sessionStorage (tab-lifetime) ──
function saveSession(user) {
  sessionStorage.setItem("matruchhyaUser", JSON.stringify(user));
}

function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem("matruchhyaUser") || "null");
  } catch { return null; }
}

function clearSession() {
  sessionStorage.removeItem("matruchhyaUser");
}

// ── API calls ────────────────────────────────────────────────
async function apiSignup({ name, email, city, password }) {
  const res  = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ action: "signup", name, email, city, password })
  });
  return res.json();
}

async function apiLogin({ identifier, password }) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ action: "login", identifier, password })
  });
  return res.json();
}
