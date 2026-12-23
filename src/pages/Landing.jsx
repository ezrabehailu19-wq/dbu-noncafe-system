import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime";import { Link } from 'react-router-dom'
import { Logo, Card } from '../components/ui'
import { LanguageSwitcher, useI18n, } from '../i18n'
const steps = ['landing.s1', 'landing.s2', 'landing.s3', 'landing.s4', 'landing.s5', 'landing.s6']
export default function Landing() {
  const { t } = useI18n()
  return _jsxs('div', { className: "min-h-screen", children: [_jsxs('header', { className: "bg-navy", children: [_jsxs('div', { className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4"       , children: [_jsx(Logo, { light: true,} ), _jsx(LanguageSwitcher, { className: "flex-none",} )]})
    , _jsxs('div', { className: "mx-auto max-w-6xl px-4 pb-20 pt-14"    , children: [_jsx('h1', { className: "max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-5xl"      , children: t('landing.title')})
      , _jsx('p', { className: "mt-4 max-w-xl text-lg text-white/80"   , children: t('landing.sub')})
      , _jsx(Link, { to: "/identify", className: "mt-8 inline-block rounded-lg bg-teal px-6 py-3 font-semibold text-white hover:bg-teal/90"        , children: t('landing.start')})
      , _jsx('p', { className: "mt-3 text-sm text-white/60"  , children: t('landing.period')})]})]})
    , _jsxs('main', { className: "mx-auto max-w-6xl px-4 py-12"   , children: [_jsx('h2', { className: "font-display text-2xl font-bold text-navy"   , children: t('landing.how')})
      , _jsx('ol', { className: "mt-6 grid gap-4 md:grid-cols-3"   , children: steps.map((s, i) => _jsx('li', { children: _jsxs(Card, { className: "h-full", children: [_jsx('span', { className: "text-sm font-semibold text-teal"  , children: t('landing.step', { n: i + 1 })}), _jsx('p', { className: "mt-1 font-semibold" , children: t(s)})]})}, s))})
      , _jsxs(Card, { className: "mt-10", children: [_jsx('h2', { className: "font-display text-xl font-bold text-navy"   , children: t('landing.helpTitle')}), _jsx('p', { className: "mt-2 text-muted" , children: t('landing.helpBody')})]})]})
    , _jsx('footer', { className: "border-t bg-white py-6 text-center text-sm text-muted"     , children: t('landing.footer')})]})
}
