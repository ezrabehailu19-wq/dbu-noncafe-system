




 
export const NETWORKS = {
  ETHIO_TELECOM: { prefix: '09', placeholder: '09XXXXXXXX' }, SAFARICOM: { prefix: '07', placeholder: '07XXXXXXXX' } }
export const CBE_PLACEHOLDER = '1000XXXXXXXXX' // format pattern only, never a real account number

export function cbeAccountError(v) {
  if (!v) return 'val.cbe.required'
  if (!/^\d+$/.test(v)) return 'val.cbe.digits'
  if (v.length !== 13) return 'val.cbe.length'
  if (!v.startsWith('1000')) return 'val.cbe.prefix'
  return null
}
export function phoneError(v, network) {
  if (!v) return 'val.phone.required'
  if (!/^\d+$/.test(v)) return 'val.phone.digits'
  if (v.length !== 10) return 'val.phone.length'
  if (network) { if (!v.startsWith(NETWORKS[network].prefix)) return `val.phone.prefix.${network}` }
  else if (!/^0[79]/.test(v)) return 'val.phone.prefixAny'
  return null
}
