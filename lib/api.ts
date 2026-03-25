const BASE = process.env.NEXT_PUBLIC_API_URL

export function saveToken(token: string) {
  localStorage.setItem("bloom_token", token)
}

export function getToken() {
  return localStorage.getItem("bloom_token")
}

export function clearToken() {
  localStorage.removeItem("bloom_token")
}

async function authFetch(path: string, options: RequestInit = {}) {
  const token = getToken()
  return fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
}

export async function register(email: string, password: string, name: string) {
  const res = await fetch(`${BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, name }),
  })
  return res.json()
}

export async function login(email: string, password: string) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json()
  if (data.session?.access_token) {
    saveToken(data.session.access_token)
  }
  return data
}

export async function getProfile() {
  const res = await authFetch("/api/user")
  return res.json()
}

export async function updateProfile(fields: {
  name?: string
  babyName?: string
  babyDob?: string
  checkInTime?: string
}) {
  const res = await authFetch("/api/user", {
    method: "PATCH",
    body: JSON.stringify(fields),
  })
  return res.json()
}

export async function logMood(score: number, source = "manual") {
  const res = await authFetch("/api/mood", {
    method: "POST",
    body: JSON.stringify({ score, source }),
  })
  return res.json()
}

export async function logGame(gameId: string, opts?: {
  score?: number
  durationSeconds?: number
  moodScore?: number
}) {
  const res = await authFetch("/api/game/log", {
    method: "POST",
    body: JSON.stringify({ gameId, ...opts }),
  })
  return res.json()
}

export async function getGameHistory() {
  const res = await authFetch("/api/game/history")
  return res.json()
}

export async function getChatHistory(sessionId: string) {
  const res = await authFetch(`/api/chat/history?sessionId=${sessionId}`)
  return res.json()
}