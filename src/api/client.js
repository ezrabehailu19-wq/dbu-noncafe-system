 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }﻿import axios from 'axios'
const base = _nullishCoalesce(import.meta.env.VITE_API_BASE_URL, () => ( '/api/v1'))
const mock = import.meta.env.VITE_USE_MOCK !== 'false'
if (import.meta.env.PROD && !mock && !base.startsWith('https://') && !base.startsWith('/')) throw new Error('Production builds require an HTTPS API URL.')
export const SESSION_EXPIRED = 'dbu:session-expired'
// Session = HttpOnly cookie set by the backend; the frontend never sees or stores a token.
// CSRF = double-submit: Axios copies the XSRF-TOKEN cookie into the X-XSRF-TOKEN header (backend must validate it).
export const api = axios.create({ baseURL: base, withCredentials: true, timeout: 20000, xsrfCookieName: 'XSRF-TOKEN', xsrfHeaderName: 'X-XSRF-TOKEN', withXSRFToken: true })
api.interceptors.response.use(r => r, e => {
  const url = _nullishCoalesce(_optionalChain([e, 'access', _ => _.config, 'optionalAccess', _2 => _2.url]), () => ( ''))
  if (_optionalChain([e, 'access', _3 => _3.response, 'optionalAccess', _4 => _4.status]) === 401 && !url.startsWith('/auth/') && !url.startsWith('/staff/') && !url.startsWith('/admin/') && url !== '/students/me') window.dispatchEvent(new Event(SESSION_EXPIRED))
  return Promise.reject(e)
})

