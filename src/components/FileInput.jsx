import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useRef, useState } from 'react'
import { Upload, X } from 'lucide-react'
import { useI18n, } from '../i18n'
// PLACEHOLDER RULES until DBU confirms them. The backend must re-validate type (by content), size, count, and scan files.
export const UPLOAD_RULES = { types: { 'application/pdf': ['pdf'], 'image/jpeg': ['jpg', 'jpeg'], 'image/png': ['png'] } , maxBytes: 5 * 1024 * 1024, maxFiles: 3 }
export function validateFile(f) {
  const ext = _nullishCoalesce(_optionalChain([f, 'access', _2 => _2.name, 'access', _3 => _3.split, 'call', _4 => _4('.'), 'access', _5 => _5.pop, 'call', _6 => _6(), 'optionalAccess', _7 => _7.toLowerCase, 'call', _8 => _8()]), () => ( ''))
  if (!_optionalChain([UPLOAD_RULES, 'access', _9 => _9.types, 'access', _10 => _10[f.type], 'optionalAccess', _11 => _11.includes, 'call', _12 => _12(ext)])) return 'file.type'
  if (f.size === 0) return 'file.empty'
  if (f.size > UPLOAD_RULES.maxBytes) return 'file.size'
  return null
}
export default function FileInput({ files, onChange, disabled, progress }) {
  const { t } = useI18n(); const ref = useRef(null); const [err, setErr] = useState(null)
  const add = (list) => {
    const next = [...files]; setErr(null)
    for (const f of Array.from(_nullishCoalesce(list, () => ( [])))) { const e = validateFile(f); if (e) { setErr({ key: e, name: f.name }); continue }
      if (next.length >= UPLOAD_RULES.maxFiles) { setErr({ key: 'file.max' }); break } next.push(f) }
    onChange(next); if (ref.current) ref.current.value = ''
  }
  return _jsxs('div', { children: [_jsx('span', { className: "mb-1.5 block text-sm font-semibold"   , children: t('file.label')})
    , _jsx('input', { ref: ref, id: "docs", type: "file", className: "sr-only", multiple: true, accept: ".pdf,.jpg,.jpeg,.png", disabled: disabled, onChange: e => add(e.target.files),} )
    , _jsxs('label', { htmlFor: "docs", className: "flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-4 py-5 text-sm text-muted hover:border-brand"             , children: [_jsx(Upload, { className: "h-4 w-4 flex-none"  , 'aria-hidden': true,} ), _jsxs('span', { children: [t('file.choose'), " " , t('file.rules')]})]})
    , err && _jsxs('p', { role: "alert", className: "mt-1.5 text-sm text-red-600"  , children: [err.name ? `${err.name}: ` : '', t(err.key)]})
    , _jsx('ul', { className: "mt-2 space-y-1.5" , children: files.map((f, i) => _jsxs('li', { className: "flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm"        , children: [
      _jsxs('span', { className: "min-w-0 truncate" , children: [f.name, " " , _jsxs('span', { className: "text-muted", children: ["(", Math.ceil(f.size / 1024), " KB)" ]})]})
      , _jsx('button', { type: "button", 'aria-label': t('file.remove', { name: f.name }), disabled: disabled, onClick: () => onChange(files.filter((_, j) => j !== i)), children: _jsx(X, { className: "h-4 w-4" ,} )})]}, f.name + i))})
    , !!progress && progress < 100 && _jsx('div', { className: "mt-2 h-1.5 rounded bg-slate-200"   , role: "progressbar", 'aria-valuenow': progress, children: _jsx('div', { className: "h-full rounded bg-brand"  , style: { width: `${progress}%` },} )})]})
}
