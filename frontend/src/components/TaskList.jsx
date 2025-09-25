"use client"

import { useDispatch, useSelector } from "react-redux"
import { MoreVertical, Calendar, Flag } from "lucide-react"
import { toggleTask, deleteTask } from "../features/tasks/tasksSlice"
import { openModal } from "../features/ui/uiSlice"
import { format, isToday, isTomorrow, isPast } from "date-fns"
import { clsx } from "clsx"

const TaskList = ({ tasks, showActions = true }) => {
  const dispatch = useDispatch()
  const { selectedTasks } = useSelector((state) => state.tasks)

  const handleToggleTask = (taskId) => {
    dispatch(toggleTask(taskId))
  }

  const handleEditTask = (taskId) => {
    dispatch(openModal({ modal: "editTask", taskId }))
  }

  const handleDeleteTask = (taskId) => {
    dispatch(deleteTask(taskId))
  }

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null

    const date = new Date(dueDate)
    if (isToday(date)) return "Today"
    if (isTomorrow(date)) return "Tomorrow"
    return format(date, "MMM d")
  }

  const getDueDateColor = (dueDate, completed) => {
    if (!dueDate || completed) return "text-gray-500"

    const date = new Date(dueDate)
    if (isPast(date) && !isToday(date)) return "text-red-600"
    if (isToday(date)) return "text-yellow-600"
    return "text-gray-500"
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="divide-y divide-gray-200">
      {tasks.map((task) => (
        <div key={task._id} className="p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center space-x-4">
            {/* Checkbox */}
            <button
              onClick={() => handleToggleTask(task._id)}
              className={clsx(
                "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                task.completed
                  ? "bg-primary-600 border-primary-600 text-white"
                  : "border-gray-300 hover:border-primary-600",
              )}
            >
              {task.completed && (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>

            {/* Color indicator */}
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: task.color || "#3B82F6" }} />

            {/* Task content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3
                  className={clsx(
                    "text-sm font-medium truncate",
                    task.completed ? "line-through text-gray-500" : "text-gray-900",
                  )}
                >
                  {task.title}
                </h3>
                {task.priority && <Flag className={clsx("w-4 h-4 flex-shrink-0", getPriorityColor(task.priority))} />}
              </div>
              {task.description && (
                <p className={clsx("text-sm mt-1 truncate", task.completed ? "text-gray-400" : "text-gray-600")}>
                  {task.description}
                </p>
              )}
              <div className="flex items-center space-x-4 mt-2">
                {task.list && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{task.list}</span>
                )}
                {task.dueDate && (
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <span className={clsx("text-xs", getDueDateColor(task.dueDate, task.completed))}>
                      {formatDueDate(task.dueDate)}
                    </span>
                  </div>
                )}
                {task.tags && task.tags.length > 0 && (
                  <div className="flex items-center space-x-1">
                    {task.tags.slice(0, 2).map((tag, index) => (
                      <span key={index} className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                    {task.tags.length > 2 && (
                      <span className="text-xs text-gray-500">+{task.tags.length - 2} more</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            {showActions && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEditTask(task._id)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskList
