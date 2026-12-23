 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { api } from './client'

// Uploads (up to 3 x 5 MB) get their own, longer timeout. Ordinary API calls keep the 20 s default in client.ts.
export const UPLOAD_TIMEOUT_MS = 120000
// Vite replaces this at build time; with VITE_USE_MOCK=false the dynamic import below is dead code and the mock module
// (fictional students, demo OTP) is NOT shipped. scripts/check-prod-bundle.mjs verifies this.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
const mock = () => import('./mock')
const d = (p) => p.then(r => r.data)
// No student-facing call puts an id in a URL or query: ownership comes from the session (/me endpoints) and is enforced by the backend.

export const authApi = {
  start: async (universityId) => USE_MOCK ? (await mock()).authMock.start(universityId) : d(api.post('/auth/start', { universityId })),
  verifyOtp: async (universityId, code) => USE_MOCK ? (await mock()).authMock.verifyOtp(universityId, code) : d(api.post('/auth/verify-otp', { universityId, code })),
  resendOtp: async (universityId) => USE_MOCK ? (await mock()).authMock.resendOtp(universityId) : d(api.post('/auth/resend-otp', { universityId })),
  logout: async () => USE_MOCK ? (await mock()).authMock.logout() : d(api.post('/auth/logout')),
}
export const studentApi = { me: async () => USE_MOCK ? (await mock()).authMock.me() : d(api.get('/students/me')) }
export const registrationApi = {
  eligibility: async () => USE_MOCK ? (await mock()).regMock.eligibility() : d(api.get('/registrations/eligibility')),
  // ASSUMPTION (NOT in the agreed endpoint list): GET /terms/current returns the current approved terms. Confirm or replace.
  terms: async () => USE_MOCK ? (await mock()).regMock.terms() : d(api.get('/terms/current')),
  // Idempotency-Key: the backend should return the first result for a repeated key. Acceptance is recorded by the backend from `termsVersion` at submission.
  submit: async (form, key, onProgress) => USE_MOCK ? (await mock()).regMock.submit(key, form)
    : d(api.post('/registrations', form, { headers: { 'Idempotency-Key': key }, timeout: UPLOAD_TIMEOUT_MS, onUploadProgress: e => _optionalChain([onProgress, 'optionalCall', _ => _(Math.round(((_nullishCoalesce(e.loaded, () => ( 0))) / (e.total || 1)) * 100))]) })),
  // The student's own application (404 NOT_FOUND when none). Ownership comes from the session.
  mine: async () => USE_MOCK ? (await mock()).mineMock() : d(api.get('/registrations/me')),
  // Answer to a staff "correction required" request: PUT /registrations/me (multipart; documents optional).
  resubmit: async (form, onProgress) => USE_MOCK ? (await mock()).resubmitMock()
    : d(api.put('/registrations/me', form, { timeout: UPLOAD_TIMEOUT_MS, onUploadProgress: e => _optionalChain([onProgress, 'optionalCall', _2 => _2(Math.round(((_nullishCoalesce(e.loaded, () => ( 0))) / (e.total || 1)) * 100))]) })),
}
export const notificationApi = {
  list: async () => USE_MOCK ? (await mock()).notifMock.list() : d(api.get('/notifications')),
  read: async (id) => { if (USE_MOCK) return; await api.post(`/notifications/${encodeURIComponent(id)}/read`) },
}
