import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface ListsState {
  customLists: string[]
  newListName: string
  loading: boolean
  error: string | null
}

const initialState: ListsState = {
  customLists: ["Daily Routine", "Study", "Work", "Personal"],
  newListName: "",
  loading: false,
  error: null,
}

const listsSlice = createSlice({
  name: "lists",
  initialState,
  reducers: {
    // Generic list operations
    addList: (state, action: PayloadAction<string>) => {
      const listName = action.payload.trim()
      if (listName && !state.customLists.includes(listName)) {
        state.customLists.push(listName)
      }
    },
    removeList: (state, action: PayloadAction<string>) => {
      state.customLists = state.customLists.filter((list) => list !== action.payload)
    },
    updateList: (state, action: PayloadAction<{ oldName: string; newName: string }>) => {
      const { oldName, newName } = action.payload
      const index = state.customLists.findIndex((list) => list === oldName)
      if (index !== -1 && newName.trim() && !state.customLists.includes(newName.trim())) {
        state.customLists[index] = newName.trim()
      }
    },
    // New list input management
    setNewListName: (state, action: PayloadAction<string>) => {
      state.newListName = action.payload
    },
    clearNewListName: (state) => {
      state.newListName = ""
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

export const { addList, removeList, updateList, setNewListName, clearNewListName, setError, clearError } =
  listsSlice.actions

export default listsSlice.reducer
