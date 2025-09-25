import api from "./api"

const taskService = {
  // Get all tasks with filters
  getTasks: async (params = {}) => {
    const response = await api.get("/tasks", { params })
    return response.data
  },

  // Get single task
  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`)
    return response.data
  },

  // Create new task
  createTask: async (taskData) => {
    const response = await api.post("/tasks", taskData)
    return response.data
  },

  // Update task
  updateTask: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData)
    return response.data
  },

  // Delete task
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`)
    return response.data
  },

  // Toggle task completion
  toggleTask: async (id) => {
    const response = await api.patch(`/tasks/${id}/toggle`)
    return response.data
  },

  // Get task lists
  getLists: async () => {
    const response = await api.get("/tasks/lists/all")
    return response.data
  },

  // Get tasks by calendar date
  getCalendarTasks: async (year, month) => {
    const response = await api.get(`/tasks/calendar/${year}/${month}`)
    return response.data
  },

  // Bulk update tasks
  bulkUpdateTasks: async (taskIds, updates) => {
    const response = await api.patch("/tasks/bulk", { taskIds, updates })
    return response.data
  },

  // Get task statistics
  getTaskStats: async () => {
    const response = await api.get("/tasks/stats/overview")
    return response.data
  },
}

export default taskService
