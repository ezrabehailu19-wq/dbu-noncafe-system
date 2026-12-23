import {jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { Button, Card } from '../../components/ui'
import { authApi, studentApi } from '../../api/services'
import { useErrMsg } from '../../api/useErrMsg'
import { retryAfter, SessionNotEstablished, timeKey } from '../../api/errors'
import { pending } from '../../auth/pending'
import { useAuth } from '../../auth/useAuth'
import { LanguageSwitcher, useI18n } from '../../i18n'
function useCountdown(start) {
  const [n, setN] = useState(start)
  useEffect(() => { if (n <= 0) return; const t = setTimeout(() => setN(n - 1), 1000); return () => clearTimeout(t) }, [n])
  return [n, setN] 
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
export default function Otp() {
  const { t } = useI18n(); const errMsg = useErrMsg(); const nav = useNavigate(); const { user, setUser } = useAuth()
  // Snapshot taken once at mount. Clearing the in-memory store later (after success) can therefore never change what this page renders.
  // (Root cause of the "verified, then back to the ID page" bug: the old code cleared the store BEFORE the route change committed,
  // and rendered <Navigate to="/identify"> whenever the store was empty.)
  const p = useRef(pending.get()).current
  const [code, setCode] = useState('') // the only place a code lives: this component’s state, cleared after every attempt
  const [expiry, setExpiry] = useCountdown(_nullishCoalesce(_optionalChain([p, 'optionalAccess', _ => _.expiresInSeconds]), () => ( 0)))
  const [cooldown, setCooldown] = useCountdown(_nullishCoalesce(_optionalChain([p, 'optionalAccess', _2 => _2.resendAfterSeconds]), () => ( 0)))
  const [lock, setLock] = useCountdown(0) // backend throttling (429)
  const verify = useMutation({
    mutationFn: async (c) => {
      const v = await authApi.verifyOtp(p.universityId, c)
      // A 200 from verify-otp is NOT proof that a session exists. Ask the server (cookie) before treating the student as signed in.
      try { return { ...v, ...(await studentApi.me()) } } catch (e2) { throw new SessionNotEstablished() } },
    onSuccess: u => { setUser(u); pending.clear(); toast.success(t('otp.verified')); nav('/eligibility', { replace: true }) },
    onError: e => { if (_optionalChain([(e ), 'optionalAccess', _3 => _3.response, 'optionalAccess', _4 => _4.status]) === 429) setLock(retryAfter(e) || 60) }, onSettled: () => setCode('') })
  const resend = useMutation({ mutationFn: () => authApi.resendOtp(p.universityId),
    onSuccess: r => { setExpiry(r.expiresInSeconds); setCooldown(r.resendAfterSeconds); setCode(''); verify.reset(); toast.success(t('otp.resent')) },
    onError: e => { toast.error(errMsg(e)); if (_optionalChain([(e ), 'optionalAccess', _5 => _5.response, 'optionalAccess', _6 => _6.status]) === 429) setCooldown(retryAfter(e) || 60) } })
  if (user) return _jsx(Navigate, { to: "/eligibility", replace: true,} ) // whatever the ordering of state updates, a signed-in student ends on eligibility
  if (!p) return _jsx(Navigate, { to: "/identify", replace: true,} )
  const blocked = lock > 0; const canVerify = code.length === 6 && expiry > 0 && !blocked && !verify.isPending
  const lt = timeKey(lock)
  return _jsxs('div', { className: "grid min-h-screen place-items-center px-4"   , children: [_jsx(LanguageSwitcher, { className: "fixed right-3 top-3"  ,} ), _jsx(Card, { className: "w-full max-w-md" , children: 
    _jsxs('form', { onSubmit: e => { e.preventDefault(); if (canVerify) verify.mutate(code) }, noValidate: true, children: [
    _jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('otp.title')})
    , _jsxs('p', { className: "mt-1 text-sm text-muted"  , children: [t('otp.intro'), p.maskedEmail ? _jsxs(_Fragment, { children: [" (" , p.maskedEmail, ")"]}) : null, "."]})
    , _jsx('label', { htmlFor: "otp", className: "mt-6 block text-sm font-semibold"   , children: t('otp.label')})
    , _jsx('input', { id: "otp", inputMode: "numeric", autoComplete: "one-time-code", value: code, disabled: blocked, onChange: e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6)),
      className: "mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-center text-2xl tracking-[0.5em]"         ,} )
    , verify.isError && _jsxs('p', { role: "alert", className: "mt-3 text-sm text-red-600"  , children: [errMsg(verify.error), blocked ? ` ${t('otp.retryIn', { time: t(lt.key, lt.params) })}` : '']})
    , _jsx('p', { className: "mt-3 text-sm text-muted"  , 'aria-live': "polite", children: expiry > 0 ? t('otp.expiresIn', { time: fmt(expiry) }) : t('otp.expired')})
    , _jsx('p', { className: "mt-2 text-xs text-muted"  , children: t('otp.help')})
    , _jsx(Button, { type: "submit", className: "mt-4 w-full" , disabled: !canVerify, loading: verify.isPending, children: t('otp.verify')})
    , _jsx(Button, { type: "button", variant: "ghost", className: "mt-2 w-full" , disabled: cooldown > 0, loading: resend.isPending, onClick: () => resend.mutate(), children: cooldown > 0 ? t('otp.resendIn', { s: cooldown }) : t('otp.resend')})
    , _jsx(Button, { type: "button", variant: "ghost", className: "mt-1 w-full" , onClick: () => { pending.clear(); nav('/identify', { replace: true }) }, children: t('otp.changeId')})]})})]})
}
