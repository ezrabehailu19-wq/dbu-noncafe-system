import {jsx as _jsx} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }import { useEffect, useState, } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { authApi, studentApi } from '../api/services'
import { SESSION_EXPIRED } from '../api/client'
import { pending } from './pending'
import { C } from './context'
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true); const [expired, setExpired] = useState(false)
  const qc = useQueryClient()
  const wipe = () => { setUser(null); pending.clear(); qc.clear() } // drops every cached student record from memory
  // Restore the session on page load from the SERVER (cookie). The result must never overwrite a user set by a newer successful sign-in,
  // and a failure must never sign out a user who has just verified (stale-response race).
  useEffect(() => {
    let live = true
    studentApi.me().then(u => { if (live) setUser(cur => _nullishCoalesce(cur, () => ( u))) }).catch(() => { /* not signed in */ }).finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [])
  useEffect(() => {
    // Wipe + flag only. ProtectedRoute does the redirect; the flag (in memory, not router state) survives that redirect so Identify can explain it.
    const h = () => { wipe(); setExpired(true) }
    window.addEventListener(SESSION_EXPIRED, h); return () => window.removeEventListener(SESSION_EXPIRED, h)
  }, [])
  const logout = async () => { try { await authApi.logout() } catch (e) { /* clear locally regardless */ } wipe() }
  return _jsx(C.Provider, { value: { user, loading, expired, clearExpired: () => setExpired(false), setUser, logout }, children: children})
}
