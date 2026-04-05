const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value) {
  const v = String(value ?? '').trim()
  if (!v) return 'Email is required'
  if (!EMAIL_REGEX.test(v)) return 'Enter a valid email address'
  return ''
}

export function validatePassword(value) {
  const v = String(value ?? '')
  if (!v) return 'Password is required'
  if (v.length < 8) return 'Password must be at least 8 characters'
  if (!/[a-zA-Z]/.test(v)) return 'Password must include at least one letter'
  if (!/[0-9]/.test(v)) return 'Password must include at least one number'
  return ''
}
