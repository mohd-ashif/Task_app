import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./features/auth/authSlice"
import tasksSlice from "./features/tasks/tasksSlice"
import uiSlice from "./features/ui/uiSlice"
import listsSlice from "./features/lists/listsSlice"

export const store = configureStore({
  reducer: {
    auth: authSlice,
    tasks: tasksSlice,
    ui: uiSlice,
    lists: listsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
