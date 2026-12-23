import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Button, Card, StatusBadge } from '../../components/ui'
import { registrationApi } from '../../api/services'
import { useI18n, } from '../../i18n'
// The student's own application, status, history and Cafe-access state. Everything comes from GET /registrations/me
// (ownership is taken from the session by the backend). Staff-only notes are never included by the backend.
export default function MyApplication() {
  const { t, lang } = useI18n()
  const q = useQuery({ queryKey: ['my-registration'], queryFn: registrationApi.mine, retry: false })
  if (q.isLoading) return _jsx('p', { className: "text-muted", role: "status", children: t('common.loading')})
  if (_optionalChain([(q.error ), 'optionalAccess', _ => _.response, 'optionalAccess', _2 => _2.status]) === 404) return _jsxs(Card, { className: "mx-auto max-w-2xl" , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('myapp.title')})
    , _jsx('p', { className: "mt-3 text-muted" , children: t('myapp.none')})
    , _jsx(Link, { to: "/eligibility", className: "mt-5 inline-block rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"         , children: t('myapp.start')})]})
  if (q.isError || !q.data) return _jsxs(Card, { className: "mx-auto max-w-2xl" , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('myapp.title')})
    , _jsx('p', { role: "alert", className: "mt-3 text-red-600" , children: t('myapp.loadError')}), _jsx(Button, { className: "mt-4", variant: "secondary", loading: q.isFetching, onClick: () => q.refetch(), children: t('myapp.retry')})]})
  const r = q.data
  const when = (iso) => new Date(iso).toLocaleString(lang === 'am' ? 'am-ET' : 'en-GB')
  const row = (label, value) => _jsxs('div', { children: [_jsx('dt', { className: "text-sm font-semibold" , children: label}), _jsx('dd', { className: "break-words text-sm text-muted"  , children: value})]})
  return _jsxs('div', { className: "mx-auto max-w-2xl space-y-4"  , children: [
    _jsxs(Card, { children: [_jsxs('div', { className: "flex flex-wrap items-center justify-between gap-3"    , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('myapp.title')}), _jsx(StatusBadge, { status: r.status,} )]})
      , _jsx('p', { className: "mt-3", children: t(r.status === 'APPROVED' ? 'myapp.approved' : r.status === 'REJECTED' ? 'myapp.rejected' : 'myapp.pending')})
      , r.status === 'REJECTED' && r.decisionReason && _jsxs('p', { className: "mt-2 text-sm" , children: [_jsxs('strong', { children: [t('myapp.reason'), ":"]}), " " , r.decisionReason]})
      , _jsxs('dl', { className: "mt-4 grid gap-3 sm:grid-cols-2"   , children: [row(t('myapp.reference'), r.reference), row(t('myapp.submitted'), when(r.submittedAt))
        , row(t('myapp.network'), r.network === 'SAFARICOM' ? 'Safaricom' : 'Ethio Telecom'), row(t('myapp.phone'), r.phoneMasked), row(t('myapp.bank'), r.bankMasked)
        , row(t('myapp.bankv'), t(`myapp.bankv.${r.bankVerification}` ))
        , r.status === 'APPROVED' && row(t('myapp.cafe'), t(`myapp.cafe.${r.cafeAccess}` ))]})]})
    , r.status === 'CORRECTION_REQUIRED' && _jsxs(Card, { children: [_jsx('h2', { className: "font-semibold text-amber-700" , children: t('myapp.correctionTitle')}), _jsx('p', { className: "mt-1 text-muted" , children: t('myapp.correctionBody')})
      , r.correctionReason && _jsxs('p', { className: "mt-2 rounded-lg bg-amber-50 p-3 text-sm"    , children: [_jsxs('strong', { children: [t('myapp.reason'), ":"]}), " " , r.correctionReason]})
      , _jsx(Link, { to: "/apply?correct=1", className: "mt-4 inline-block rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"         , children: t('myapp.update')})]})
    , _jsxs(Card, { children: [_jsx('h2', { className: "font-semibold", children: t('myapp.documents')}), _jsx('ul', { className: "mt-2 list-disc pl-5 text-sm text-muted"    , children: r.documents.map((d, i) => _jsxs('li', { className: "break-words", children: [d.name, " (" , d.type, ", " , Math.max(1, Math.round(d.sizeBytes / 1024)), " KB)" ]}, i))})]})
    , _jsxs(Card, { children: [_jsx('h2', { className: "font-semibold", children: t('myapp.history')}), _jsx('ol', { className: "mt-2 space-y-1 text-sm text-muted"   , children: r.history.map((h, i) => _jsxs('li', { children: [when(h.at), ": " , t(`status.${h.status}` )]}, i))})]})
  ]})
}
