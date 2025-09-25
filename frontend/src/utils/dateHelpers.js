import { format, isToday, isTomorrow, isPast, isThisWeek, isThisMonth } from "date-fns"

/**
 * Format date for display in different contexts
 */
export const formatTaskDate = (date, context = "default") => {
  if (!date) return null

  const taskDate = new Date(date)

  switch (context) {
    case "relative":
      if (isToday(taskDate)) return "Today"
      if (isTomorrow(taskDate)) return "Tomorrow"
      if (isThisWeek(taskDate)) return format(taskDate, "EEEE")
      if (isThisMonth(taskDate)) return format(taskDate, "MMM d")
      return format(taskDate, "MMM d, yyyy")

    case "short":
      return format(taskDate, "MMM d")

    case "long":
      return format(taskDate, "EEEE, MMMM d, yyyy")

    case "time":
      return format(taskDate, "h:mm a")

    default:
      return format(taskDate, "MMM d, yyyy")
  }
}

/**
 * Get date status for styling
 */
export const getDateStatus = (date, completed = false) => {
  if (!date || completed) return "normal"

  const taskDate = new Date(date)

  if (isPast(taskDate) && !isToday(taskDate)) return "overdue"
  if (isToday(taskDate)) return "today"
  if (isTomorrow(taskDate)) return "tomorrow"

  return "normal"
}

/**
 * Get color classes based on date status
 */
export const getDateColorClasses = (status) => {
  switch (status) {
    case "overdue":
      return "text-red-600 bg-red-50"
    case "today":
      return "text-yellow-600 bg-yellow-50"
    case "tomorrow":
      return "text-blue-600 bg-blue-50"
    default:
      return "text-gray-600 bg-gray-50"
  }
}

/**
 * Group tasks by date
 */
export const groupTasksByDate = (tasks) => {
  const groups = {
    overdue: [],
    today: [],
    tomorrow: [],
    thisWeek: [],
    later: [],
  }

  tasks.forEach((task) => {
    if (!task.dueDate) {
      groups.later.push(task)
      return
    }

    const taskDate = new Date(task.dueDate)
    const status = getDateStatus(task.dueDate, task.completed)

    if (status === "overdue") {
      groups.overdue.push(task)
    } else if (status === "today") {
      groups.today.push(task)
    } else if (status === "tomorrow") {
      groups.tomorrow.push(task)
    } else if (isThisWeek(taskDate)) {
      groups.thisWeek.push(task)
    } else {
      groups.later.push(task)
    }
  })

  return groups
}

/**
 * Calculate calendar weeks for a month
 */
export const getCalendarWeeks = (date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), 1)
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0)

  const weeks = []
  let currentWeek = []

  // Add padding days from previous month
  const startDay = start.getDay()
  const paddingDays = startDay === 0 ? 6 : startDay - 1

  for (let i = paddingDays; i > 0; i--) {
    const paddingDate = new Date(start)
    paddingDate.setDate(start.getDate() - i)
    currentWeek.push(paddingDate)
  }

  // Add days of current month
  for (let day = 1; day <= end.getDate(); day++) {
    const currentDate = new Date(date.getFullYear(), date.getMonth(), day)
    currentWeek.push(currentDate)

    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  }

  // Add padding days from next month
  if (currentWeek.length > 0) {
    const remainingDays = 7 - currentWeek.length
    for (let i = 1; i <= remainingDays; i++) {
      const paddingDate = new Date(end)
      paddingDate.setDate(end.getDate() + i)
      currentWeek.push(paddingDate)
    }
    weeks.push(currentWeek)
  }

  return weeks
}
