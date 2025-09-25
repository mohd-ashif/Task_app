/**
 * Task utility functions
 */

/**
 * Get priority color and styling
 */
export const getPriorityConfig = (priority) => {
  const configs = {
    high: {
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
      label: "High Priority",
    },
    medium: {
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      label: "Medium Priority",
    },
    low: {
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
      label: "Low Priority",
    },
  }

  return configs[priority] || configs.medium
}

/**
 * Get task completion percentage for a list
 */
export const getCompletionPercentage = (tasks) => {
  if (!tasks || tasks.length === 0) return 0

  const completedTasks = tasks.filter((task) => task.completed).length
  return Math.round((completedTasks / tasks.length) * 100)
}

/**
 * Filter tasks based on criteria
 */
export const filterTasks = (tasks, filters) => {
  return tasks.filter((task) => {
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      const matchesTitle = task.title.toLowerCase().includes(searchTerm)
      const matchesDescription = task.description?.toLowerCase().includes(searchTerm)
      const matchesTags = task.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))

      if (!matchesTitle && !matchesDescription && !matchesTags) {
        return false
      }
    }

    // Completion filter
    if (filters.completed !== null && task.completed !== filters.completed) {
      return false
    }

    // Priority filter
    if (filters.priority && task.priority !== filters.priority) {
      return false
    }

    // List filter
    if (filters.list && task.list !== filters.list) {
      return false
    }

    return true
  })
}

/**
 * Sort tasks based on criteria
 */
export const sortTasks = (tasks, sortBy, sortOrder = "desc") => {
  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue, bValue

    switch (sortBy) {
      case "title":
        aValue = a.title.toLowerCase()
        bValue = b.title.toLowerCase()
        break
      case "dueDate":
        aValue = a.dueDate ? new Date(a.dueDate) : new Date("9999-12-31")
        bValue = b.dueDate ? new Date(b.dueDate) : new Date("9999-12-31")
        break
      case "priority":
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        aValue = priorityOrder[a.priority] || 0
        bValue = priorityOrder[b.priority] || 0
        break
      case "createdAt":
      default:
        aValue = new Date(a.createdAt)
        bValue = new Date(b.createdAt)
        break
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
    return 0
  })

  return sortedTasks
}

/**
 * Generate task statistics
 */
export const generateTaskStats = (tasks) => {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const pending = total - completed

  const overdue = tasks.filter((task) => {
    if (task.completed || !task.dueDate) return false
    const dueDate = new Date(task.dueDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return dueDate < today
  }).length

  const byPriority = {
    high: tasks.filter((task) => task.priority === "high").length,
    medium: tasks.filter((task) => task.priority === "medium").length,
    low: tasks.filter((task) => task.priority === "low").length,
  }

  const byList = tasks.reduce((acc, task) => {
    const list = task.list || "Uncategorized"
    acc[list] = (acc[list] || 0) + 1
    return acc
  }, {})

  return {
    total,
    completed,
    pending,
    overdue,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    byPriority,
    byList,
  }
}

/**
 * Validate task data
 */
export const validateTask = (taskData) => {
  const errors = {}

  if (!taskData.title || taskData.title.trim().length === 0) {
    errors.title = "Task title is required"
  }

  if (taskData.title && taskData.title.length > 200) {
    errors.title = "Task title must be less than 200 characters"
  }

  if (taskData.description && taskData.description.length > 1000) {
    errors.description = "Task description must be less than 1000 characters"
  }

  if (taskData.dueDate) {
    const dueDate = new Date(taskData.dueDate)
    if (isNaN(dueDate.getTime())) {
      errors.dueDate = "Invalid due date"
    }
  }

  if (taskData.priority && !["low", "medium", "high"].includes(taskData.priority)) {
    errors.priority = "Invalid priority level"
  }

  if (taskData.color && !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(taskData.color)) {
    errors.color = "Invalid color format"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
