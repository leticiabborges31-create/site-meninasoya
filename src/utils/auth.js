/**
 * Returns the stored JWT token.
 * @returns {string|null}
 */
export function getToken() {
  return localStorage.getItem('token')
}

/**
 * Returns true when the user is logged in.
 * @returns {boolean}
 */
export function isLogado() {
  return localStorage.getItem('logado') === 'true'
}

/**
 * Clears all auth-related data from localStorage.
 */
export function clearAuth() {
  localStorage.removeItem('logado')
  localStorage.removeItem('usuario')
  localStorage.removeItem('token')
}

/**
 * Clears all auth-related data from localStorage and navigates to login.
 * @param {import('vue-router').Router} router
 */
export function logout(router) {
  clearAuth()
  router.push('/admin')
}
