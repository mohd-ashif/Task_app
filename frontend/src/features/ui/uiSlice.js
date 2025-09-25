import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  sidebarOpen: true,
  theme: "light",
  modals: {
    createTask: false,
    editTask: false,
    deleteTask: false,
  },
  activeModal: null,
  selectedTaskId: null,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light"
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    openModal: (state, action) => {
      const { modal, taskId = null } = action.payload
      state.modals[modal] = true
      state.activeModal = modal
      state.selectedTaskId = taskId
    },
    closeModal: (state, action) => {
      const modal = action.payload
      state.modals[modal] = false
      if (state.activeModal === modal) {
        state.activeModal = null
        state.selectedTaskId = null
      }
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach((modal) => {
        state.modals[modal] = false
      })
      state.activeModal = null
      state.selectedTaskId = null
    },
  },
})

export const { toggleSidebar, setSidebarOpen, toggleTheme, setTheme, openModal, closeModal, closeAllModals } =
  uiSlice.actions

export default uiSlice.reducer
