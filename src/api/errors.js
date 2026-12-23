 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }

import { en } from '../i18n/en'
export class SessionNotEstablished extends Error { constructor() { super('SESSION_NOT_ESTABLISHED') } }
export const retryAfter = (e) => Number(_nullishCoalesce(_nullishCoalesce(_optionalChain([e, 'optionalAccess', _ => _.response, 'optionalAccess', _2 => _2.data, 'optionalAccess', _3 => _3.retryAfterSeconds]), () => ( _optionalChain([e, 'optionalAccess', _4 => _4.response, 'optionalAccess', _5 => _5.headers, 'optionalAccess', _6 => _6['retry-after']]))), () => ( 0))) || 0

export const timeKey = (s) => s >= 60 ? { key: 'time.min', params: { n: Math.ceil(s / 60) } } : { key: 'time.sec', params: { n: s } }
export function errorInfo(e) {
  if (e instanceof SessionNotEstablished) return { key: 'err.SESSION_NOT_ESTABLISHED' }
  const r = _optionalChain([e, 'optionalAccess', _7 => _7.response]); const code = _optionalChain([r, 'optionalAccess', _8 => _8.data, 'optionalAccess', _9 => _9.code]); const ck = `err.${code}` 
  if (_optionalChain([r, 'optionalAccess', _10 => _10.status]) === 429) return retryAfter(e) ? { key: 'err.rate', params: { time: '' + retryAfter(e) } } : { key: 'err.rateNoTime' } // `time` filled by useErrMsg
  if (code && ck in en) return { key: ck }
  if (!r) return { key: 'err.offline' }
  if (r.status === 401) return { key: 'err.401' }
  if (r.status === 403) return { key: 'err.403' }
  if (r.status >= 500) return { key: 'err.5xx' }
  return { key: 'err.generic' }
}
