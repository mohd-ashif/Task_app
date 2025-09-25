import { createAsyncThunk } from "@reduxjs/toolkit"
import type { Task } from "../features/tasks/tasksSlice"

// Generic task operations
export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (taskData: Omit<Task, "id" | "date">, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      return {
        ...taskData,
        id: Date.now(),
        date: new Date(),
      }
    } catch (error) {
      return rejectWithValue("Failed to create task. Please try again.")
    }
  },
)

export const updateTaskAsync = createAsyncThunk("tasks/updateTaskAsync", async (task: Task, { rejectWithValue }) => {
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    return task
  } catch (error) {
    return rejectWithValue("Failed to update task. Please try again.")
  }
})

export const deleteTaskAsync = createAsyncThunk(
  "tasks/deleteTaskAsync",
  async (taskId: number, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      return taskId
    } catch (error) {
      return rejectWithValue("Failed to delete task. Please try again.")
    }
  },
)
