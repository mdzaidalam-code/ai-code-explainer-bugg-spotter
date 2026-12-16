const STORAGE_KEY = 'code-explainer-history'
const MAX_ITEMS = 20

export function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    // Corrupted data or storage blocked by the browser: start fresh
    return []
  }
}

export function saveHistory(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage full or unavailable. The app keeps working without saving.
    console.warn('Could not save analysis history to localStorage.')
  }
}

export function createHistoryEntry(code, result) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    code,
    result,
  }
}

export function trimHistory(items) {
  return items.slice(0, MAX_ITEMS)
}