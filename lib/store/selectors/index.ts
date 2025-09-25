import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "../index"

// Auth selectors
export const selectAuth = (state: RootState) => state.auth
export const selectUser = (state: RootState) => state.auth.user
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated

// Tasks selectors
export const selectTasks = (state: RootState) => state.tasks.tasks
export const selectTaskForm = (state: RootState) => state.tasks.taskForm
export const selectCurrentEditingTask = (state: RootState) => state.tasks.currentEditingTask

// UI selectors
export const selectCurrentView = (state: RootState) => state.ui.currentView
export const selectSearchQuery = (state: RootState) => state.ui.searchQuery
export const selectStatusFilter = (state: RootState) => state.ui.statusFilter
export const selectSelectedCalendarDate = (state: RootState) => state.ui.selectedCalendarDate
export const selectSelectedDate = (state: RootState) => state.ui.selectedDate

// Lists selectors
export const selectCustomLists = (state: RootState) => state.lists.customLists
export const selectNewListName = (state: RootState) => state.lists.newListName

// Computed selectors
export const selectFilteredTasks = createSelector(
  [selectTasks, selectSearchQuery, selectStatusFilter, selectSelectedCalendarDate],
  (tasks, searchQuery, statusFilter, selectedCalendarDate) => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" && task.completed) ||
        (statusFilter === "pending" && !task.completed)

      const matchesDate = selectedCalendarDate ? task.date.toDateString() === selectedCalendarDate.toDateString() : true

      return matchesSearch && matchesStatus && matchesDate
    })
  },
)

export const selectTasksByList = createSelector(
  [selectTasks, (state: RootState, listName: string) => listName],
  (tasks, listName) => tasks.filter((task) => task.list === listName),
)

export const selectTasksCount = createSelector([selectTasks], (tasks) => ({
  total: tasks.length,
  completed: tasks.filter((task) => task.completed).length,
  pending: tasks.filter((task) => !task.completed).length,
}))
