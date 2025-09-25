import { createAsyncThunk } from "@reduxjs/toolkit"
import type { User } from "../features/auth/authSlice"

// Generic auth operations
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock user data
      const user: User = {
        id: "1",
        name: "John Doe",
        email: credentials.email,
      }

      return user
    } catch (error) {
      return rejectWithValue("Login failed. Please check your credentials.")
    }
  },
)

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData: { name: string; email: string; password: string }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock user data
      const user: User = {
        id: "1",
        name: userData.name,
        email: userData.email,
      }

      return user
    } catch (error) {
      return rejectWithValue("Registration failed. Please try again.")
    }
  },
)
