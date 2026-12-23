import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime";import { useQuery } from '@tanstack/react-query'
import { Card } from '../../components/ui'
import { registrationApi } from '../../api/services'
import { useI18n, } from '../../i18n'

// Shared by the Eligibility page and the Apply page (same query key = one cached server check). The backend re-checks at submit.
export const useEligibility = () => useQuery({ queryKey: ['eligibility'], queryFn: registrationApi.eligibility, staleTime: 30000 })
export const effectiveStatus = (q) => q.isError || !q.data ? 'UNAVAILABLE' : q.data.status
export function BlockedCard({ status, reason }) {
  const { t } = useI18n()
  return _jsxs(Card, { children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t(`elig.${status}.t` )}), _jsx('p', { className: "mt-2 text-muted" , children: t(`elig.${status}.b` )})
    , status === 'NOT_ELIGIBLE' && reason && _jsx('p', { className: "mt-2 text-sm" , children: reason})]})
}
