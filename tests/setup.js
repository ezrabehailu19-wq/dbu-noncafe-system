 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import toast from 'react-hot-toast'

// Provide localStorage for jsdom tests when the environment does not expose it.
const createMemoryStorage = () => {
  const data = new Map()
  return {
    get length() { return data.size },
    clear: () => data.clear(),
    getItem: (key) => _nullishCoalesce(data.get(key), () => ( null)),
    key: (index) => _nullishCoalesce(Array.from(data.keys())[index], () => ( null)),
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
  _optionalChain([window, 'access', _ => _.sessionStorage, 'optionalAccess', _2 => _2.clear, 'call', _3 => _3()])
  _optionalChain([window, 'access', _4 => _4.localStorage, 'optionalAccess', _5 => _5.clear, 'call', _6 => _6()])
  window.history.pushState({}, '', '/')
})

// jsdom lacks matchMedia (react-hot-toast reads prefers-reduced-motion).
if (!window.matchMedia) window.matchMedia = (q) => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }) 
