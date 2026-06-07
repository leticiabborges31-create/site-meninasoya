/**
 * Safely decodes a JWT payload, handling base64url and malformed tokens.
 * Returns the parsed payload object, or null on any failure.
 */
export function decodeJwtPayload(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    // base64url → base64: replace URL-safe chars and add padding
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const pad = base64.length % 4
    if (pad) base64 += '='.repeat(4 - pad)

    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(json)
  } catch {
    return null
  }
}

/**
 * Returns true if the stored JWT token exists and has not expired.
 */
export function isTokenValid() {
  const token = localStorage.getItem('token')
  if (!token) return false

  const payload = decodeJwtPayload(token)
  if (!payload) return false

  if (payload.exp && Date.now() >= payload.exp * 1000) {
    clearAuth()
    return false
  }

  return true
}

/**
 * Returns the authorities/role string from the stored JWT, or ''.
 */
export function getAuthorities() {
  const token = localStorage.getItem('token')
  if (!token) return ''

  const payload = decodeJwtPayload(token)
  if (!payload) return ''

  return String(payload.authorities || payload.scope || '')
}

/**
 * Clears all authentication data from localStorage.
 */
export function clearAuth() {
  localStorage.removeItem('token')
  localStorage.removeItem('logado')
  localStorage.removeItem('usuario')
}
