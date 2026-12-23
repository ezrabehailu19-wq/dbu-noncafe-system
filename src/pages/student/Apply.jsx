import {jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment} from "react/jsx-runtime"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { NETWORKS, CBE_PLACEHOLDER, cbeAccountError, phoneError, } from '../../validation'
import { Check, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button, Card, Input } from '../../components/ui'
import FileInput from '../../components/FileInput'
import TermsDialog from '../../components/TermsDialog'
import { registrationApi } from '../../api/services'
import { useErrMsg } from '../../api/useErrMsg'
import { useI18n, } from '../../i18n'
import { BlockedCard, effectiveStatus, useEligibility } from './eligibilityShared'
import { useAuth } from '../../auth/useAuth'

// One object-level check so EVERY field reports its error even before a network is chosen (a failing enum would otherwise skip the whole superRefine).
const schema = z.object({ network: z.string().nullish(), phone: z.string(), bankAccountNumber: z.string() })
  .superRefine((v, c) => {
    const net = v.network === 'ETHIO_TELECOM' || v.network === 'SAFARICOM' ? v.network : ''
    if (!net) c.addIssue({ code: 'custom', path: ['network'], message: 'val.network.required' })
    const pe = phoneError(v.phone, net); if (pe) c.addIssue({ code: 'custom', path: ['phone'], message: pe })
    const be = cbeAccountError(v.bankAccountNumber); if (be) c.addIssue({ code: 'custom', path: ['bankAccountNumber'], message: be }) })

const masked = (n) => `•••• ${n.slice(-4)}`
export default function Apply() {
  const { t, lang } = useI18n(); const errMsg = useErrMsg(); const s = useAuth().user ; const nav = useNavigate(); const correcting = useSearchParams()[0].get('correct') === '1' // answering a staff correction request
  const elig = useEligibility(); const qc = useQueryClient()
  const terms = useQuery({ queryKey: ['terms'], queryFn: registrationApi.terms, staleTime: 0 })
  const [step, setStep] = useState('form'); const [data, setData] = useState(null)
  const [files, setFiles] = useState([]); const [noFiles, setNoFiles] = useState(false); const [progress, setProgress] = useState(0)
  const [reading, setReading] = useState(false); const [acceptedVersion, setAcceptedVersion] = useState(null); const [acceptedAt, setAcceptedAt] = useState(null)
  const [result, setResult] = useState(null)
  const key = useRef(crypto.randomUUID()); const sent = useRef(false) // one idempotency key per form; `sent` blocks double-clicks
  const { register, handleSubmit, trigger, watch, formState: { errors, isValid } } = useForm({ resolver: zodResolver(schema) , mode: 'onChange' })
  const network = watch('network') 
  const accepted = !!terms.data && acceptedVersion === terms.data.version // a newer published version voids acceptance
  const submit = useMutation({
    // Official name, ID, and department are deliberately NOT sent: the backend reads them from the Registrar.
    mutationFn: (v) => { const f = new FormData(); f.append('network', v.network); f.append('phone', v.phone); f.append('bankAccountNumber', v.bankAccountNumber); f.append('termsVersion', acceptedVersion); files.forEach(x => f.append('documents', x)); return correcting ? registrationApi.resubmit(f, setProgress) : registrationApi.submit(f, key.current, setProgress) },
    onSuccess: r => { setResult(r); qc.invalidateQueries({ queryKey: ['eligibility'] }); qc.invalidateQueries({ queryKey: ['my-registration'] }) }, // a cached ELIGIBLE must not survive a successful submit
    onError: e => { sent.current = false; toast.error(errMsg(e)); terms.refetch() } })
  const onReview = (v) => { if (!files.length && !correcting) return setNoFiles(true); setNoFiles(false); setData(v); setStep('review') }
  const doSubmit = () => { if (sent.current || submit.isPending || !accepted || !data) return; sent.current = true; submit.mutate(data) }
  const em = (m) => m ? t(m ) : undefined // zod messages are i18n keys
  if (result) return _jsxs(Card, { className: "mx-auto max-w-xl" , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('done.title')})
    , _jsxs('p', { className: "mt-2", children: [t('done.ref'), " " , _jsx('strong', { children: result.reference})]}), _jsx('p', { className: "mt-2 text-muted" , children: t(`bank.${result.bankVerification}` )})
    , _jsx(Button, { className: "mt-5", onClick: () => nav('/dashboard'), children: t('done.back')})]})
  if (elig.isLoading && !correcting) return _jsx('p', { className: "text-muted", role: "status", children: t('elig.checking')})
  const st = effectiveStatus(elig)
  if (st !== 'ELIGIBLE' && !correcting) return _jsx(BlockedCard, { status: st, reason: _optionalChain([elig, 'access', _ => _.data, 'optionalAccess', _2 => _2.reason]),} )
  const ro = (l, v) => _jsxs('div', { children: [_jsx('span', { className: "mb-1.5 block text-sm font-semibold"   , children: l}), _jsxs('div', { className: "flex items-center justify-between gap-2 rounded-lg bg-slate-100 px-3.5 py-2.5 text-sm"        , children: [_jsx('span', { className: "min-w-0 break-words" , children: v}), _jsx(Lock, { className: "h-3.5 w-3.5 flex-none text-muted"   , 'aria-label': t('field.readonly'),} )]})]})
  const official = _jsxs('div', { className: "grid gap-4 sm:grid-cols-2"  , children: [ro(t('field.name'), s.name), ro(t('field.id'), s.universityId), ro(t('field.dept'), s.department), s.year != null && ro(t('field.year'), s.year)]})
  const netLabel = (k) => t(`network.${k}` )
  return _jsxs(Card, { className: "mx-auto max-w-2xl" , children: [_jsx('h1', { className: "font-display text-2xl font-bold text-navy"   , children: t('apply.title')})
    , step === 'form' ? _jsxs(_Fragment, { children: [
      _jsx('p', { className: "mt-1 text-sm text-muted"  , children: t('apply.officialNote')})
      , _jsxs('form', { className: "mt-6 space-y-5" , onSubmit: handleSubmit(onReview), noValidate: true, children: [official
        , _jsxs('fieldset', { children: [_jsx('legend', { className: "mb-1.5 block text-sm font-semibold"   , children: t('apply.network')})
          , _jsx('div', { className: "flex flex-wrap gap-4"  , children: (Object.keys(NETWORKS) ).map(k => _jsxs('label', { className: "flex items-center gap-2 text-sm"   , children: [
            _jsx('input', { type: "radio", value: k, ...register('network', { onChange: () => trigger('phone') }),} ), t('apply.networkOption', { label: netLabel(k), prefix: NETWORKS[k].prefix })]}, k))})
          , errors.network && _jsx('p', { role: "alert", className: "mt-1.5 text-sm text-red-600"  , children: em(errors.network.message)})]})
        , _jsx(Input, { label: network ? t('apply.phoneStarts', { prefix: NETWORKS[network].prefix }) : t('apply.phone'), inputMode: "numeric", autoComplete: "tel-national",
          placeholder: network ? NETWORKS[network].placeholder : '09XXXXXXXX / 07XXXXXXXX', error: em(_optionalChain([errors, 'access', _3 => _3.phone, 'optionalAccess', _4 => _4.message])),
          hint: network ? t('apply.phoneHintNet', { label: netLabel(network), prefix: NETWORKS[network].prefix }) : t('apply.phoneHintNone'), ...register('phone'),} )
        , _jsx(Input, { label: t('apply.cbe'), inputMode: "numeric", autoComplete: "off", placeholder: CBE_PLACEHOLDER, error: em(_optionalChain([errors, 'access', _5 => _5.bankAccountNumber, 'optionalAccess', _6 => _6.message])), hint: t('apply.cbeHint'), ...register('bankAccountNumber'),} )
        , _jsx(FileInput, { files: files, onChange: f => { setFiles(f); setNoFiles(false) }, progress: progress,} )
        , noFiles && _jsx('p', { role: "alert", className: "text-sm text-red-600" , children: t('apply.docsRequired')})
        , _jsx(Button, { type: "submit", disabled: !isValid, children: t('apply.review')})]})]})
    : _jsxs('div', { className: "mt-4 space-y-5" , children: [_jsx('p', { className: "text-sm text-muted" , children: t('review.intro')}), official
      , _jsxs('dl', { className: "grid gap-3 text-sm sm:grid-cols-2"   , children: [_jsxs('div', { children: [_jsx('dt', { className: "font-semibold", children: t('review.phone')}), _jsxs('dd', { children: [data.phone, " (" , netLabel(data.network), ")"]})]}), _jsxs('div', { children: [_jsx('dt', { className: "font-semibold", children: t('review.cbe')}), _jsx('dd', { children: masked(data.bankAccountNumber)})]})
        , _jsxs('div', { className: "sm:col-span-2", children: [_jsx('dt', { className: "font-semibold", children: t('review.docs')}), _jsx('dd', { className: "break-words", children: files.map(f => f.name).join(', ')})]})]})
      , _jsxs('div', { className: "rounded-xl border border-slate-200 p-4"   , children: [_jsx('h2', { className: "font-semibold", children: t('terms.heading')})
        , terms.isError ? _jsxs('p', { role: "alert", className: "mt-2 text-sm text-red-600"  , children: [t('terms.loadFail'), " " , _jsx('button', { className: "underline", onClick: () => terms.refetch(), children: t('terms.retry')})]})
          : _jsxs('div', { className: "mt-2 flex flex-wrap items-center gap-3"    , children: [_jsx(Button, { variant: "secondary", disabled: !terms.data, onClick: () => setReading(true), children: t('terms.read')})
            , accepted ? _jsxs('span', { className: "flex items-center gap-1.5 text-sm font-semibold text-teal"     , role: "status", children: [_jsx(Check, { className: "h-4 w-4 flex-none"  ,} ), t('terms.acceptedAt', { v: acceptedVersion, time: _nullishCoalesce(_optionalChain([acceptedAt, 'optionalAccess', _7 => _7.toLocaleTimeString, 'call', _8 => _8(lang)]), () => ( '')) })]}) : _jsx('span', { className: "text-sm text-muted" , children: t('terms.notAccepted')})]})]})
      , _jsxs('div', { className: "flex flex-wrap gap-2"  , children: [_jsx(Button, { variant: "secondary", disabled: submit.isPending, onClick: () => setStep('form'), children: t('review.back')})
        , _jsx(Button, { disabled: !accepted, loading: submit.isPending, onClick: doSubmit, children: t('review.submit')})]})
      , !accepted && _jsx('p', { className: "text-sm text-muted" , children: t('review.needAccept')})]})
    , reading && terms.data && _jsx(TermsDialog, { terms: terms.data, onClose: () => setReading(false), onAccept: () => { setAcceptedVersion(terms.data.version); setAcceptedAt(new Date()); setReading(false) },} )
  ]})
}
