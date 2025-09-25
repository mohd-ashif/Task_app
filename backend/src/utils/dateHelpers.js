/**
 * Date utility functions for task management
 */

/**
 * Check if a date is today
 * @param {Date} date - Date to check
 * @returns {boolean}
 */
const isToday = (date) => {
  if (!date) return false
  const today = new Date()
  const checkDate = new Date(date)

  return (
    checkDate.getDate() === today.getDate() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getFullYear() === today.getFullYear()
  )
}

/**
 * Check if a date is tomorrow
 * @param {Date} date - Date to check
 * @returns {boolean}
 */
const isTomorrow = (date) => {
  if (!date) return false
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const checkDate = new Date(date)

  return (
    checkDate.getDate() === tomorrow.getDate() &&
    checkDate.getMonth() === tomorrow.getMonth() &&
    checkDate.getFullYear() === tomorrow.getFullYear()
  )
}

/**
 * Check if a date is overdue
 * @param {Date} date - Date to check
 * @returns {boolean}
 */
const isOverdue = (date) => {
  if (!date) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const checkDate = new Date(date)
  checkDate.setHours(0, 0, 0, 0)

  return checkDate < today
}

/**
 * Get the start and end of a day
 * @param {Date} date - Date to get bounds for
 * @returns {Object} - Object with start and end dates
 */
const getDayBounds = (date) => {
  const start = new Date(date)
  start.setHours(0, 0, 0, 0)

  const end = new Date(date)
  end.setHours(23, 59, 59, 999)

  return { start, end }
}

/**
 * Get the start and end of a week
 * @param {Date} date - Date within the week
 * @returns {Object} - Object with start and end dates
 */
const getWeekBounds = (date) => {
  const start = new Date(date)
  const day = start.getDay()
  const diff = start.getDate() - day + (day === 0 ? -6 : 1) // Adjust when day is Sunday
  start.setDate(diff)
  start.setHours(0, 0, 0, 0)

  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  end.setHours(23, 59, 59, 999)

  return { start, end }
}

/**
 * Get the start and end of a month
 * @param {Date} date - Date within the month
 * @returns {Object} - Object with start and end dates
 */
const getMonthBounds = (date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), 1)
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999)

  return { start, end }
}

/**
 * Format date for display
 * @param {Date} date - Date to format
 * @param {string} format - Format type ('short', 'long', 'time')
 * @returns {string} - Formatted date string
 */
const formatDate = (date, format = "short") => {
  if (!date) return ""

  const d = new Date(date)

  switch (format) {
    case "short":
      return d.toLocaleDateString()
    case "long":
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    case "time":
      return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    default:
      return d.toLocaleDateString()
  }
}

module.exports = {
  isToday,
  isTomorrow,
  isOverdue,
  getDayBounds,
  getWeekBounds,
  getMonthBounds,
  formatDate,
}
