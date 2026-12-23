import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { registrationApi } from '../../api/services'
import { Check } from 'lucide-react'
import { Card } from '../../components/ui'
import { useAuth } from '../../auth/useAuth'
import { useI18n, } from '../../i18n'
const stages = ['stage.1', 'stage.2', 'stage.3', 'stage.4', 'stage.5', 'stage.6']
export default function Dashboard() {
  const { user } = useAuth(); const { t } = useI18n(); const mine = useQuery({ queryKey: ['my-registration'], queryFn: registrationApi.mine, retry: false }); const st = _optionalChain([mine, 'access', _ => _.data, 'optionalAccess', _2 => _2.status])
  const done = st === 'APPROVED' || st === 'REJECTED' ? 6 : st ? 4 : 2 // stages 1-2 after sign-in; 3-4 once submitted; 5-6 when decided
  return _jsxs('div', { className: "space-y-6", children: [_jsx('h1', { className: "font-display text-3xl font-bold text-navy"   , children: t('dash.welcome', { name: _nullishCoalesce(_optionalChain([user, 'optionalAccess', _3 => _3.name]), () => ( '')) })})
    , _jsxs(Card, { children: [_jsx('h2', { className: "font-semibold", children: t('dash.progress')}), _jsx('ol', { className: "mt-5 grid gap-4 md:grid-cols-6"   , children: stages.map((s, i) =>
      _jsxs('li', { className: "flex items-center gap-3 md:flex-col md:items-start"    , children: [_jsx('span', { className: `grid h-8 w-8 flex-none place-items-center rounded-full text-sm font-semibold ${i < done ? 'bg-teal text-white' : i === done ? 'border-2 border-brand text-brand' : 'bg-slate-100 text-muted'}`, children: i < done ? _jsx(Check, { className: "h-4 w-4" ,} ) : i + 1})
        , _jsx('span', { className: `text-sm ${i === done ? 'font-semibold' : 'text-muted'}`, children: t(s)})]}, s))})]})
    , _jsxs(Card, { children: [_jsx('h2', { className: "font-semibold", children: t('dash.next')}), _jsx('p', { className: "mt-1 text-muted" , children: t('dash.nextBody')})
      , _jsx(Link, { to: st ? '/my-application' : '/eligibility', className: "mt-4 inline-block rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"         , children: st ? t('nav.myApplication') : t('dash.check')})]})]})
}
