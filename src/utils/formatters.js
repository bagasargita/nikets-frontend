/**
 * Format price to Indonesian Rupiah format
 * @param {number} price - Price in Rupiah
 * @param {object} options - Formatting options
 * @param {boolean} options.useDot - Use dot as thousand separator (default: false)
 * @param {string} options.prefix - Prefix to add (e.g., 'IDR', 'Rp')
 * @returns {string} Formatted price string
 */
export function formatPrice(price, options = {}) {
  if (!price && price !== 0) return '0'
  
  const { useDot = false, prefix = '' } = options
  
  if (useDot) {
    // Format with dots as thousand separators (e.g., 1.500.000)
    return `${prefix}${price.toLocaleString('id-ID')}`.trim()
  }
  
  // Format with M/k abbreviations
  if (price >= 1000000) {
    const millions = Math.floor(price / 1000000)
    const remainder = Math.floor((price % 1000000) / 100000)
    if (remainder > 0) {
      return `${prefix}${millions}.${remainder}M`.trim()
    }
    return `${prefix}${millions}M`.trim()
  } else if (price >= 1000) {
    const thousands = Math.floor(price / 1000)
    const remainder = Math.floor((price % 1000) / 100)
    if (remainder > 0) {
      return `${prefix}${thousands}.${remainder}k`.trim()
    }
    return `${prefix}${thousands}k`.trim()
  }
  
  return `${prefix}${price.toString()}`.trim()
}

/**
 * Format date to short format (e.g., "OCT 24")
 * @param {string|Date} dateString - Date string or Date object
 * @returns {string} Formatted date
 */
export function formatDate(dateString) {
  if (!dateString) return ''
  
  const date = new Date(dateString)
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  return `${months[date.getMonth()]} ${date.getDate()}`
}

/**
 * Format date to full format with day name (e.g., "SAT, 24 AUG 2024")
 * @param {string|Date} dateString - Date string or Date object
 * @param {object} options - Formatting options
 * @param {boolean} options.includeTime - Include time (default: false)
 * @returns {string} Formatted date
 */
export function formatFullDate(dateString, options = {}) {
  if (!dateString) return ''
  
  const { includeTime = false } = options
  const date = new Date(dateString)
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  
  let formatted = `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
  
  if (includeTime) {
    formatted += ` • ${date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
  }
  
  return formatted
}

/**
 * Format date range (e.g., "22-24 September 2024")
 * @param {string|Date} dateString - Start date
 * @param {number} days - Number of days to add (default: 2)
 * @returns {string} Formatted date range
 */
export function formatDateRange(dateString, days = 2) {
  if (!dateString) return ''
  
  const startDate = new Date(dateString)
  const endDate = new Date(startDate)
  endDate.setDate(startDate.getDate() + days)
  
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December']
  
  return `${startDate.getDate()}-${endDate.getDate()} ${months[startDate.getMonth()]} ${startDate.getFullYear()}`
}

/**
 * Get year from date string
 * @param {string|Date} dateString - Date string or Date object
 * @returns {number} Year
 */
export function getEventYear(dateString) {
  if (!dateString) return new Date().getFullYear()
  return new Date(dateString).getFullYear()
}

/**
 * Format date for event display (e.g., "15 DES 2024")
 * @param {string|Date} dateString - Date string or Date object
 * @returns {string} Formatted date
 */
export function formatEventDate(dateString) {
  if (!dateString) return ''
  
  const date = new Date(dateString)
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 
                  'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES']
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Format date for display with full month name (e.g., "24 August 2024")
 * @param {string|Date} dateString - Date string or Date object
 * @returns {string} Formatted date
 */
export function formatDateLong(dateString) {
  if (!dateString) return ''
  
  const date = new Date(dateString)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December']
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}
