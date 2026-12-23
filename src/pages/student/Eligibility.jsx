import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Button, Card } from '../../components/ui'
import { useI18n } from '../../i18n'
import { BlockedCard, effectiveStatus, useEligibility } from './eligibilityShared'
// Landing page after OTP verification (workflow step 10-12). Eligibility is decided by the backend; this page only displays the result.
export default function Eligibility() {
  const { t } = useI18n(); const q = useEligibility()
  if (q.isLoading) return _jsx('p', { className: "text-muted", role: "status", children: t('elig.checking')})
  const st = effectiveStatus(q)
  if (st !== 'ELIGIBLE') return _jsxs('div', { className: "mx-auto max-w-2xl space-y-4"  , children: [_jsx(BlockedCard, { status: st, reason: _optionalChain([q, 'access', _ => _.data, 'optionalAccess', _2 => _2.reason]),} )
    , (st === 'UNAVAILABLE' || st === 'PERIOD_CLOSED') && _jsx(Button, { variant: "secondary", loading: q.isFetching, onClick: () => q.refetch(), children: t('elig.retry')})]})
  return _jsxs(Card, { className: "mx-auto max-w-2xl" , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('elig.title')})
    , _jsxs('p', { className: "mt-3 flex items-center gap-2 font-semibold text-teal"     , children: [_jsx(Check, { className: "h-5 w-5 flex-none"  , 'aria-hidden': true,} ), t('elig.okTitle')]})
    , _jsx('p', { className: "mt-1 text-muted" , children: t('elig.okBody')})
    , _jsx(Link, { to: "/apply", className: "mt-5 inline-block rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"         , children: t('elig.continue')})]})
}
