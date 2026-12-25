const memoryFallback = new Map()

export function saveData(key, value) {
  const serialized = JSON.stringify(value)
  try {
    window.localStorage.setItem(key, serialized)
  } catch {
    memoryFallback.set(key, serialized)
  }
}

export function loadData(key, defaultValue = null) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw !== null) return JSON.parse(raw)
  } catch {
    const mem = memoryFallback.get(key)
    if (mem !== undefined) return JSON.parse(mem)
  }
  return defaultValue
}

export function removeData(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    memoryFallback.delete(key)
  }
}