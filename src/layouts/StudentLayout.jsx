import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { Logo } from '../components/ui'
import { useAuth } from '../auth/useAuth'
import { LanguageSwitcher, useI18n, } from '../i18n'
const links = [['/dashboard', 'nav.dashboard'], ['/eligibility', 'nav.eligibility'], ['/apply', 'nav.apply'], ['/my-application', 'nav.myApplication'], ['/notifications', 'nav.notifications']]
export default function StudentLayout() {
  const [open, setOpen] = useState(false); const { user, logout } = useAuth(); const nav = useNavigate(); const { t } = useI18n()
  const close = () => setOpen(false)
  const signOut = async () => { close(); await logout(); nav('/') }
  useEffect(() => { // Esc closes the mobile menu
    if (!open) return
    const h = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [open])
  const cls = ({ isActive }) => `rounded-lg px-3 py-2.5 text-sm font-semibold md:py-2 ${isActive ? 'bg-brand/10 text-brand' : 'text-muted hover:text-ink'}`
  return _jsxs('div', { className: "min-h-screen", children: [
    open && _jsx('div', { className: "fixed inset-0 z-30 bg-slate-900/30 md:hidden"    , 'aria-hidden': true, onClick: close,} )
    , _jsx('header', { className: "relative z-40 border-b border-slate-200 bg-white"    , children: _jsxs('div', { className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5"       , children: [
      _jsx('div', { className: "min-w-0 flex-1 md:flex-none"  , children: _jsx(Logo, {} )})
      , _jsxs('nav', { id: "main-nav", 'aria-label': t('nav.main'), className: `${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-200 bg-white p-3 shadow-lg md:static md:flex md:flex-1 md:flex-row md:flex-wrap md:border-0 md:p-0 md:shadow-none md:justify-center`, children: [
        links.map(([to, k]) => _jsx(NavLink, { to: to, className: cls, onClick: close, children: t(k)}, to))
        , _jsxs('button', { onClick: signOut, className: "mt-1 flex items-center gap-2 rounded-lg border-t border-slate-200 px-3 py-3 text-left text-sm font-semibold text-red-600 md:hidden"             , children: [_jsx(LogOut, { className: "h-4 w-4" , 'aria-hidden': true,} ), t('nav.signOut')]})]})
      , _jsxs('div', { className: "flex flex-none items-center gap-2 sm:gap-3"    , children: [_jsx('span', { className: "hidden max-w-[10rem] truncate text-sm text-muted xl:block"     , children: _optionalChain([user, 'optionalAccess', _ => _.name])})
        , _jsx(LanguageSwitcher, {} )
        , _jsxs('button', { onClick: signOut, className: "hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-ink hover:bg-slate-50 md:inline-flex"             , children: [_jsx(LogOut, { className: "h-4 w-4" , 'aria-hidden': true,} ), t('nav.signOut')]})
        , _jsx('button', { className: "grid h-10 w-10 place-items-center rounded-lg border border-slate-300 md:hidden"       , 'aria-label': open ? t('nav.closeMenu') : t('nav.openMenu'), 'aria-expanded': open, 'aria-controls': "main-nav", onClick: () => setOpen(!open), children: open ? _jsx(X, {} ) : _jsx(Menu, {} )})]})]})})
    , _jsx('main', { className: "mx-auto max-w-6xl px-4 py-8"   , children: _jsx(Outlet, {} )})]})
}
