import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  color: string
  list: string
  date: Date
  repeat?: boolean
  repeatType?: "daily" | "weekly" | "monthly"
  repeatDays?: number[]
}

export interface TaskForm {
  title: string
  description: string
  color: string
  repeat: boolean
  repeatType: "daily" | "weekly" | "monthly"
  repeatDays: number[]
  list: string
}

interface TasksState {
  tasks: Task[]
  taskForm: TaskForm
  currentEditingTask: Task | null
  loading: boolean
  error: string | null
}

const initialTaskForm: TaskForm = {
  title: "",
  description: "",
  color: "#A7F3D0",
  repeat: false,
  repeatType: "daily",
  repeatDays: [],
  list: "Daily Routine",
}

const initialState: TasksState = {
  tasks: [
    {
      id: 1,
      title: "Read",
      description: "Daily reading task",
      completed: false,
      color: "#FEF3C7",
      list: "Daily Routine",
      date: new Date(),
    },
    {
      id: 2,
      title: "Read",
      description: "Study materials",
      completed: false,
      color: "#DBEAFE",
      list: "Study",
      date: new Date(),
    },
    {
      id: 3,
      title: "Exercise",
      description: "Morning workout",
      completed: true,
      color: "#D1FAE5",
      list: "Daily Routine",
      date: new Date(2024, new Date().getMonth(), 10),
    },
    {
      id: 4,
      title: "Study Math",
      description: "Algebra homework",
      completed: false,
      color: "#FEE2E2",
      list: "Study",
      date: new Date(2024, new Date().getMonth(), 15),
    },
  ],
  taskForm: initialTaskForm,
  currentEditingTask: null,
  loading: false,
  error: null,
}

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // Generic CRUD operations
    addTask: (state, action: PayloadAction<Omit<Task, "id">>) => {
      const newTask: Task = {
        ...action.payload,
        id: Date.now(),
        date: new Date(),
      }
      state.tasks.push(newTask)
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex((task) => task.id === action.payload.id)
      if (index !== -1) {
        state.tasks[index] = action.payload
      }
    },
    deleteTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload)
    },
    toggleTaskCompletion: (state, action: PayloadAction<number>) => {
      const task = state.tasks.find((task) => task.id === action.payload)
      if (task) {
        task.completed = !task.completed
      }
    },
    // Task form management
    updateTaskForm: (state, action: PayloadAction<Partial<TaskForm>>) => {
      state.taskForm = { ...state.taskForm, ...action.payload }
    },
    resetTaskForm: (state) => {
      state.taskForm = initialTaskForm
    },
    setTaskFormFromTask: (state, action: PayloadAction<Task>) => {
      const task = action.payload
      state.taskForm = {
        title: task.title,
        description: task.description,
        color: task.color,
        repeat: task.repeat || false,
        repeatType: task.repeatType || "daily",
        repeatDays: task.repeatDays || [],
        list: task.list,
      }
    },
    // Editing state
    setCurrentEditingTask: (state, action: PayloadAction<Task | null>) => {
      state.currentEditingTask = action.payload
    },
    // Repeat day management
    toggleRepeatDay: (state, action: PayloadAction<number>) => {
      const dayIndex = action.payload
      const currentDays = state.taskForm.repeatDays
      if (currentDays.includes(dayIndex)) {
        state.taskForm.repeatDays = currentDays.filter((day) => day !== dayIndex)
      } else {
        state.taskForm.repeatDays = [...currentDays, dayIndex]
      }
    },
    // Error handling
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  updateTaskForm,
  resetTaskForm,
  setTaskFormFromTask,
  setCurrentEditingTask,
  toggleRepeatDay,
  setError,
  clearError,
} = tasksSlice.actions

export default tasksSlice.reducer
