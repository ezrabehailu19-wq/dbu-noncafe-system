import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }import { forwardRef, useId, } from 'react'
import { Loader2 } from 'lucide-react'

import { useI18n } from '../i18n'
const cx = (...c) => c.filter(Boolean).join(' ')
export function Button({ variant = 'primary', loading, className, children, ...p }) {
  const v = { primary: 'bg-brand text-white hover:bg-blue-700', secondary: 'bg-white border border-slate-300 text-ink hover:bg-slate-50', ghost: 'text-muted hover:bg-slate-100' }[variant]
  return _jsxs('button', { ...p, disabled: p.disabled || loading, className: cx('inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-colors disabled:opacity-50', v, className), children: [
    loading && _jsx(Loader2, { className: "h-4 w-4 flex-none animate-spin"   , 'aria-hidden': true,} ), children]})
}
export const Input = forwardRef(
  ({ label, error, hint, id, ...p }, ref) => { const generatedId = useId(); const i = _nullishCoalesce(_nullishCoalesce(id, () => ( p.name)), () => ( generatedId))
    return _jsxs('div', { children: [_jsx('label', { htmlFor: i, className: "mb-1.5 block text-sm font-semibold"   , children: label})
      , _jsx('input', { ref: ref, id: i, 'aria-invalid': !!error, 'aria-describedby': [error && i + '-e', hint && i + '-d'].filter(Boolean).join(' ') || undefined, ...p, className: cx('w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm', error ? 'border-red-500' : 'border-slate-300'),} )
      , error && _jsx('p', { id: i + '-e', className: "mt-1.5 text-sm text-red-600"  , role: "alert", children: error})
      , hint && _jsx('p', { id: i + '-d', className: "mt-1.5 text-sm text-muted"  , children: hint})]}) })
export const Card = ({ children, className }) =>
  _jsx('div', { className: cx('rounded-xl border border-slate-200 bg-white p-6 shadow-sm', className), children: children})
const badge = { PENDING: 'bg-amber-50 text-amber-800', CORRECTION_REQUIRED: 'bg-orange-50 text-orange-800', APPROVED: 'bg-teal/10 text-teal', REJECTED: 'bg-red-50 text-red-700' }
export const StatusBadge = ({ status }) => { const { t } = useI18n()
  return _jsx('span', { className: cx('rounded-full px-2.5 py-1 text-xs font-semibold', badge[status]), children: t(`status.${status}`)}) }
export const Logo = ({ light }) => { const { t } = useI18n(); return _jsxs('span', { className: "flex min-w-0 items-center gap-2.5"   , children: [
    _jsx('img', { src: "/dbu-logo.png", width: 57, height: 40, alt: t('logo.alt'), className: "h-10 w-auto flex-none"  ,} )
    , _jsxs('span', { className: "min-w-0 leading-tight" , children: [
      _jsx('span', { className: cx('block truncate text-[11px] font-semibold sm:text-xs', light ? 'text-white/80' : 'text-muted'), children: t('app.univ')})
      , _jsx('span', { className: cx('block font-display text-sm font-bold sm:truncate sm:text-lg', light ? 'text-white' : 'text-navy'), children: t('app.name')})]})]}) }

