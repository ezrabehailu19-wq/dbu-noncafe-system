import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './ui'
import { LanguageSwitcher, useI18n } from '../i18n'

// All text is rendered as plain React text (no HTML), so policy content cannot inject markup.
// The language switch here is the app-wide switch: reading Terms in Amharic and the rest of the page in Amharic stay consistent.
export default function TermsDialog({ terms, onAccept, onClose }) {
  const { t, lang } = useI18n(); const [agree, setAgree] = useState(false) // never preselected
  const ref = useRef(null)
  const body = _nullishCoalesce(_optionalChain([terms, 'access', _ => _.translations, 'optionalAccess', _2 => _2[lang]]), () => ( (lang === 'en' ? terms : null))) // null = this language isn't published
  const shown = _nullishCoalesce(_nullishCoalesce(body, () => ( _optionalChain([terms, 'access', _3 => _3.translations, 'optionalAccess', _4 => _4.en]))), () => ( terms))
  useEffect(() => {
    _optionalChain([ref, 'access', _5 => _5.current, 'optionalAccess', _6 => _6.focus, 'call', _7 => _7()]); document.body.style.overflow = 'hidden'
    const k = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [])
  return _jsx('div', { className: "fixed inset-0 z-50 grid place-items-center bg-navy/60 p-3"      , onMouseDown: e => { if (e.target === e.currentTarget) onClose() }, children: 
    _jsxs('div', { ref: ref, tabIndex: -1, role: "dialog", 'aria-modal': "true", 'aria-labelledby': "terms-title", className: "flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl bg-white shadow-xl outline-none"        , children: [
      _jsxs('div', { className: "flex items-start justify-between gap-3 border-b px-5 py-4"      , children: [_jsxs('div', { className: "min-w-0", children: [
        _jsx('h2', { id: "terms-title", className: "font-display text-xl font-bold text-navy"   , children: _nullishCoalesce(shown.title, () => ( t('terms.heading')))})
        , _jsx('p', { className: "text-sm text-muted" , children: t('terms.version', { v: terms.version })})]})
        , _jsxs('div', { className: "flex flex-none items-center gap-2"   , children: [_jsx(LanguageSwitcher, {} ), _jsx('button', { 'aria-label': t('terms.close'), onClick: onClose, className: "rounded p-1 hover:bg-slate-100"  , children: _jsx(X, { className: "h-5 w-5" ,} )})]})]})
      , _jsxs('div', { className: "overflow-y-auto px-5 py-4"  , tabIndex: 0, children: [
        !body && _jsx('p', { role: "status", className: "mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"     , children: t('terms.langMissing')})
        , shown.sections.map((s, i) => _jsxs('section', { className: "mb-5", children: [s.heading && _jsx('h3', { className: "mb-1 font-semibold" , children: s.heading})
          , s.paragraphs.map((p, j) => _jsx('p', { className: "mb-2 whitespace-pre-line text-sm leading-relaxed"   , children: p}, j))]}, i))
        , _jsxs('div', { className: "mt-6 border-t pt-4"  , children: [_jsxs('label', { className: "flex items-start gap-2 text-sm font-semibold"    , children: [_jsx('input', { type: "checkbox", className: "mt-1", checked: agree, onChange: e => setAgree(e.target.checked),} ), t('terms.agree')]})
          , _jsxs('div', { className: "mt-4 flex flex-wrap gap-2"   , children: [_jsx(Button, { disabled: !agree, onClick: onAccept, children: t('terms.accept')}), _jsx(Button, { variant: "secondary", onClick: onClose, children: t('terms.closeBtn')})]})]})]})]})})
}
