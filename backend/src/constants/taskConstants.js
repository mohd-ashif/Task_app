/**
 * Task-related constants
 */

const TASK_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
}

const TASK_REPEAT_TYPES = {
  NONE: "none",
  DAILY: "daily",
  WEEKLY: "weekly",
  MONTHLY: "monthly",
}

const TASK_COLORS = {
  BLUE: "#3B82F6",
  GREEN: "#10B981",
  YELLOW: "#F59E0B",
  RED: "#EF4444",
  PURPLE: "#8B5CF6",
  PINK: "#EC4899",
  INDIGO: "#6366F1",
  TEAL: "#14B8A6",
  ORANGE: "#F97316",
  GRAY: "#6B7280",
}

const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

const DEFAULT_LISTS = ["Personal", "Work", "Shopping", "Health", "Learning"]

module.exports = {
  TASK_PRIORITIES,
  TASK_REPEAT_TYPES,
  TASK_COLORS,
  WEEKDAYS,
  DEFAULT_LISTS,
}
