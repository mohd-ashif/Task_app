import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type ViewType = "login" | "register" | "dashboard" | "newTask"

interface UIState {
  currentView: ViewType
  searchQuery: string
  statusFilter: "all" | "completed" | "pending"
  selectedCalendarDate: Date | null
  selectedDate: Date
  showAddListInput: boolean
  loading: boolean
}

const initialState: UIState = {
  currentView: "login",
  searchQuery: "",
  statusFilter: "all",
  selectedCalendarDate: null,
  selectedDate: new Date(),
  showAddListInput: false,
  loading: false,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Navigation
    setCurrentView: (state, action: PayloadAction<ViewType>) => {
      state.currentView = action.payload
    },
    // Search and filters
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setStatusFilter: (state, action: PayloadAction<"all" | "completed" | "pending">) => {
      state.statusFilter = action.payload
    },
    // Calendar
    setSelectedCalendarDate: (state, action: PayloadAction<Date | null>) => {
      state.selectedCalendarDate = action.payload
    },
    setSelectedDate: (state, action: PayloadAction<Date>) => {
      state.selectedDate = action.payload
    },
    clearDateFilter: (state) => {
      state.selectedCalendarDate = null
    },
    // UI toggles
    setShowAddListInput: (state, action: PayloadAction<boolean>) => {
      state.showAddListInput = action.payload
    },
    toggleAddListInput: (state) => {
      state.showAddListInput = !state.showAddListInput
    },
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
  },
})

export const {
  setCurrentView,
  setSearchQuery,
  setStatusFilter,
  setSelectedCalendarDate,
  setSelectedDate,
  clearDateFilter,
  setShowAddListInput,
  toggleAddListInput,
  setLoading,
} = uiSlice.actions

export default uiSlice.reducer
