/**
 * Formats an ISO date string (YYYY-MM-DD) to Brazilian format (DD/MM/YYYY).
 * @param {string} data
 * @returns {string}
 */
export function formatarData(data) {
  if (!data) return ''
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

/**
 * Strips HTML tags and common HTML entities from a string.
 * @param {string} html
 * @returns {string}
 */
export function stripHtml(html) {
  if (!html) return ''
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

/**
 * Formats a CPF string (11 digits) as XXX.XXX.XXX-XX.
 * @param {string} cpf
 * @returns {string}
 */
export function formatCpf(cpf) {
  if (!cpf) return '\u2014'
  const d = cpf.replace(/\D/g, '')
  if (d.length !== 11) return cpf
  return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

/**
 * Truncates text to a maximum length, stripping HTML first.
 * @param {string} texto
 * @param {number} max
 * @returns {string}
 */
export function truncarTexto(texto, max = 120) {
  if (!texto) return ''
  const limpo = stripHtml(texto)
  return limpo.length > max ? limpo.slice(0, max) + '...' : limpo
}
