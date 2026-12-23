import {jsx as _jsx} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { createContext, useCallback, useContext, useEffect, useMemo, useState, } from 'react'
import { en, } from './en'
import { am } from './am'
 
export const LANGS = ['en', 'am']
const dicts = { en, am }
const STORE = 'dbu:lang' // UI preference only; not a credential, safe in localStorage



const I18n = createContext(null)
const initial = () => { try { const s = localStorage.getItem(STORE); if (s === 'en' || s === 'am') return s } catch (e) { /* storage blocked */ } return 'en' }
export function I18nProvider({ children }) {
  const [lang, setL] = useState(initial)
  const setLang = useCallback((l) => { setL(l); try { localStorage.setItem(STORE, l) } catch (e2) { /* ignore */ } }, [])
  const t = useCallback((k, p) => (_nullishCoalesce(_nullishCoalesce(dicts[lang][k], () => ( en[k])), () => ( k))).replace(/\{(\w+)\}/g, (_, n) => String(_nullishCoalesce(_optionalChain([p, 'optionalAccess', _2 => _2[n]]), () => ( `{${n}}`)))), [lang])
  useEffect(() => { document.documentElement.lang = lang; document.title = dicts[lang]['app.title'] }, [lang])
  const v = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return _jsx(I18n.Provider, { value: v, children: children})
}
export const useI18n = () => useContext(I18n)
export function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useI18n()
  return _jsx('div', { role: "group", 'aria-label': t('lang.label'), className: `inline-flex overflow-hidden rounded-lg border border-slate-300 bg-white text-sm font-semibold ${className}`, children: 
    LANGS.map(l => _jsx('button', { type: "button", lang: l, 'aria-label': l === 'am' ? 'አማርኛ' : 'English', 'aria-pressed': lang === l, onClick: () => setLang(l),
      className: `px-2.5 py-1.5 ${lang === l ? 'bg-brand text-white' : 'text-ink hover:bg-slate-50'}`, children: dicts[l][`lang.${l}`]}, l))})
}

