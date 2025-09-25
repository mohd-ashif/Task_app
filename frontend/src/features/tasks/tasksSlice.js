import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import taskService from "../../services/taskService"
import toast from "react-hot-toast"

// Initial state
const initialState = {
  tasks: [],
  lists: [],
  stats: {
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
  },
  filters: {
    search: "",
    completed: null,
    priority: null,
    list: null,
    sortBy: "createdAt",
    sortOrder: "desc",
  },
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 20,
  },
  isLoading: false,
  error: null,
  selectedTasks: [],
}

// Async thunks
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async (params = {}, { rejectWithValue, getState }) => {
  try {
    const { filters } = getState().tasks
    const queryParams = { ...filters, ...params }
    const response = await taskService.getTasks(queryParams)
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to fetch tasks"
    return rejectWithValue(message)
  }
})

export const createTask = createAsyncThunk("tasks/createTask", async (taskData, { rejectWithValue }) => {
  try {
    const response = await taskService.createTask(taskData)
    toast.success("Task created successfully!")
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to create task"
    return rejectWithValue(message)
  }
})

export const updateTask = createAsyncThunk("tasks/updateTask", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await taskService.updateTask(id, data)
    toast.success("Task updated successfully!")
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to update task"
    return rejectWithValue(message)
  }
})

export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id, { rejectWithValue }) => {
  try {
    await taskService.deleteTask(id)
    toast.success("Task deleted successfully!")
    return id
  } catch (error) {
    const message = error.response?.data?.message || "Failed to delete task"
    return rejectWithValue(message)
  }
})

export const toggleTask = createAsyncThunk("tasks/toggleTask", async (id, { rejectWithValue }) => {
  try {
    const response = await taskService.toggleTask(id)
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to toggle task"
    return rejectWithValue(message)
  }
})

export const fetchLists = createAsyncThunk("tasks/fetchLists", async (_, { rejectWithValue }) => {
  try {
    const response = await taskService.getLists()
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to fetch lists"
    return rejectWithValue(message)
  }
})

export const fetchTaskStats = createAsyncThunk("tasks/fetchTaskStats", async (_, { rejectWithValue }) => {
  try {
    const response = await taskService.getTaskStats()
    return response
  } catch (error) {
    const message = error.response?.data?.message || "Failed to fetch task statistics"
    return rejectWithValue(message)
  }
})

export const bulkUpdateTasks = createAsyncThunk(
  "tasks/bulkUpdateTasks",
  async ({ taskIds, updates }, { rejectWithValue }) => {
    try {
      const response = await taskService.bulkUpdateTasks(taskIds, updates)
      toast.success(`${response.modifiedCount} tasks updated successfully!`)
      return { taskIds, updates, modifiedCount: response.modifiedCount }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update tasks"
      return rejectWithValue(message)
    }
  },
)

// Tasks slice
const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = {
        search: "",
        completed: null,
        priority: null,
        list: null,
        sortBy: "createdAt",
        sortOrder: "desc",
      }
    },
    setSelectedTasks: (state, action) => {
      state.selectedTasks = action.payload
    },
    toggleTaskSelection: (state, action) => {
      const taskId = action.payload
      const index = state.selectedTasks.indexOf(taskId)
      if (index > -1) {
        state.selectedTasks.splice(index, 1)
      } else {
        state.selectedTasks.push(taskId)
      }
    },
    clearSelectedTasks: (state) => {
      state.selectedTasks = []
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false
        state.tasks = action.payload.tasks
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Create Task
      .addCase(createTask.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isLoading = false
        state.tasks.unshift(action.payload.task)
        state.error = null
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Update Task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((task) => task._id === action.payload.task._id)
        if (index !== -1) {
          state.tasks[index] = action.payload.task
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.payload
      })
      // Delete Task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task._id !== action.payload)
        state.selectedTasks = state.selectedTasks.filter((id) => id !== action.payload)
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.error = action.payload
      })
      // Toggle Task
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((task) => task._id === action.payload.task._id)
        if (index !== -1) {
          state.tasks[index] = action.payload.task
        }
      })
      .addCase(toggleTask.rejected, (state, action) => {
        state.error = action.payload
      })
      // Fetch Lists
      .addCase(fetchLists.fulfilled, (state, action) => {
        state.lists = action.payload.lists
      })
      .addCase(fetchLists.rejected, (state, action) => {
        state.error = action.payload
      })
      // Fetch Task Stats
      .addCase(fetchTaskStats.fulfilled, (state, action) => {
        state.stats = action.payload.stats
      })
      .addCase(fetchTaskStats.rejected, (state, action) => {
        state.error = action.payload
      })
      // Bulk Update Tasks
      .addCase(bulkUpdateTasks.fulfilled, (state, action) => {
        const { taskIds, updates } = action.payload
        state.tasks = state.tasks.map((task) => {
          if (taskIds.includes(task._id)) {
            return { ...task, ...updates }
          }
          return task
        })
        state.selectedTasks = []
      })
      .addCase(bulkUpdateTasks.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export const { setFilters, clearFilters, setSelectedTasks, toggleTaskSelection, clearSelectedTasks, clearError } =
  tasksSlice.actions

export default tasksSlice.reducer
