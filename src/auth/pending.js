// In-memory only: never in the URL, router state, storage, or cookies. Lost on reload by design. Holds no OTP.

let p = null
export const pending = { set: (v) => { p = v }, get: () => p, clear: () => { p = null } }
