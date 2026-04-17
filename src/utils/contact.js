function digitsOnly(value) {
  return String(value || '').replace(/\D/g, '')
}

export function toE164India(value) {
  const digits = digitsOnly(value)
  if (!digits) return null
  if (digits.length === 10) return `+91${digits}`
  if (digits.startsWith('91') && digits.length === 12) return `+${digits}`
  if (digits.startsWith('0') && digits.length === 11) return `+91${digits.slice(1)}`
  return value.startsWith('+') ? value : `+${digits}`
}

export function telHref(phone) {
  const p = toE164India(phone)
  if (!p) return null
  return `tel:${p}`
}

export function whatsappHref(phone) {
  const p = toE164India(phone)
  if (!p) return null
  const digits = p.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}

