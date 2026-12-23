import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime";import { Card } from '../components/ui'
import { useI18n, } from '../i18n'
// Honest placeholder: these routes exist in the nav but are NOT implemented (they need backend endpoints that aren't in the agreed list yet).
export default function Soon({ titleKey }) {
  const { t } = useI18n()
  return _jsxs(Card, { children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t(titleKey)}), _jsx('p', { className: "mt-2 text-muted" , children: t('soon.body')})]})
}
