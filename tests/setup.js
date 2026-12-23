import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import toast from 'react-hot-toast'

// Provide localStorage for jsdom tests when the environment does not expose it.
const createMemoryStorage = () => {
  const data = new Map()
  return {
    get length() { return data.size },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => Array.from(data.keys())[index] ?? null,
    removeItem: (key) => data.delete(key),
    setItem: (key, value) => data.set(String(key), String(value)),
  }
}
Object.defineProperty(window, 'localStorage', {
  configurable: true,
  value: createMemoryStorage(),
})
afterEach(() => {
  cleanup()
  toast.remove()
  window.sessionStorage?.clear()
  window.localStorage?.clear()
  window.history.pushState({}, '', '/')
})

// jsdom lacks matchMedia (react-hot-toast reads prefers-reduced-motion).
if (!window.matchMedia) window.matchMedia = (q) => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false })
