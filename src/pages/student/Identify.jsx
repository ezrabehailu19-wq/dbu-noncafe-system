import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation } from '@tanstack/react-query'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button, Card, Input, Logo } from '../../components/ui'
import { authApi, USE_MOCK } from '../../api/services'
import { useErrMsg } from '../../api/useErrMsg'
import { pending } from '../../auth/pending'
import { useAuth } from '../../auth/useAuth'
import { LanguageSwitcher, useI18n, } from '../../i18n'
const schema = z.object({ universityId: z.string().trim().min(1, 'val.id.required').max(30, 'val.id.long').regex(/^[A-Za-z0-9/]+$/, 'val.id.chars') })

export default function Identify() {
  const nav = useNavigate(); const { t } = useI18n(); const errMsg = useErrMsg(); const { user, loading, expired, clearExpired } = useAuth() // `expired` is set by the global 401 handler
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
  // The same screen follows for every well-formed ID, so the UI never confirms or denies that an ID exists.
  const m = useMutation({ mutationFn: (v) => authApi.start(v.universityId), onSuccess: (r, v) => { clearExpired(); pending.set({ universityId: v.universityId, ...r }); nav('/verify') } })
  if (loading) return _jsx('p', { className: "p-10 text-muted" , role: "status", children: t('common.loading')})
  if (user) return _jsx(Navigate, { to: "/eligibility", replace: true,} ) // already signed in: never ask for the ID again
  const ee = _optionalChain([errors, 'access', _ => _.universityId, 'optionalAccess', _2 => _2.message])
  return _jsxs('div', { className: "grid min-h-screen place-items-center px-4"   , children: [_jsx(LanguageSwitcher, { className: "fixed right-3 top-3"  ,} ), _jsxs('div', { className: "w-full max-w-md" , children: [_jsx('div', { className: "mb-6 flex justify-center"  , children: _jsx(Logo, {} )})
    , _jsxs(Card, { children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('identify.title')})
      , expired && _jsx('p', { role: "alert", className: "mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"     , children: t('err.401')})
      , _jsx('p', { className: "mt-1 text-sm text-muted"  , children: t('identify.intro')})
      , _jsxs('form', { className: "mt-6 space-y-4" , onSubmit: handleSubmit(v => { if (!m.isPending) m.mutate(v) }), noValidate: true, children: [
        _jsx(Input, { label: t('identify.idLabel'), autoComplete: "off", error: ee ? t(ee ) : undefined, ...register('universityId'),} )
        , m.isError && _jsx('p', { role: "alert", className: "rounded-lg bg-red-50 p-3 text-sm text-red-700"    , children: errMsg(m.error)})
        , _jsx(Button, { type: "submit", loading: m.isPending, className: "w-full", children: t('identify.continue')})]})
      , USE_MOCK && _jsx('p', { className: "mt-4 text-xs text-muted"  , children: "Mock mode (dev only): ID DBU1400001 with code 123456. Any other ID looks identical until the code step."                 })]})]})]})
}
