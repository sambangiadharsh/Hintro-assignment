const BOARD_KEY = 'task-board-state'
const AUTH_KEY = 'task-board-auth'

const defaultBoardState = {
  tasks: [],
  activities: [],
}

function safeParse(json, fallback) {
  try {
    const parsed = JSON.parse(json)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export function loadBoardState() {
  if (typeof window === 'undefined') return defaultBoardState
  try {
    const raw = localStorage.getItem(BOARD_KEY)
    if (!raw || raw === '') return defaultBoardState
    const parsed = safeParse(raw, defaultBoardState)
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : defaultBoardState.tasks,
      activities: Array.isArray(parsed.activities) ? parsed.activities : defaultBoardState.activities,
    }
  } catch {
    return defaultBoardState
  }
}

export function saveBoardState(state) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export function clearBoardState() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(BOARD_KEY)
  } catch {
    // ignore
  }
}

function getAuthRaw() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY)
}

export function loadAuth() {
  try {
    const raw = getAuthRaw()
    if (!raw) return null
    return safeParse(raw, null)
  } catch {
    return null
  }
}

export function saveAuth(email, remember) {
  if (typeof window === 'undefined') return
  try {
    if (remember) {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ email, remembered: true }))
    } else {
      sessionStorage.setItem(AUTH_KEY, JSON.stringify({ email, remembered: false }))
    }
  } catch {
    // ignore
  }
}

export function clearAuth() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(AUTH_KEY)
    sessionStorage.removeItem(AUTH_KEY)
  } catch {
    // ignore
  }
}

export function isAuthenticated() {
  return !!getAuthRaw()
}

export function getStoredRemember() {
  const auth = loadAuth()
  return auth?.remembered ?? false
}

export function getStoredEmail() {
  const auth = loadAuth()
  return auth?.email ?? ''
}
