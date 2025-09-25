"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Plus, Search, Filter, MoreVertical } from "lucide-react"
import { fetchTasks, fetchLists, setFilters, clearFilters } from "../features/tasks/tasksSlice"
import { openModal } from "../features/ui/uiSlice"
import LoadingSpinner from "../components/LoadingSpinner"
import TaskList from "../components/TaskList"
import TaskFilters from "../components/TaskFilters"
import CreateTaskModal from "../components/CreateTaskModal"

const Tasks = () => {
  const dispatch = useDispatch()
  const { tasks, filters, pagination, isLoading } = useSelector((state) => state.tasks)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    dispatch(fetchTasks())
    dispatch(fetchLists())
  }, [dispatch, filters])

  const handleSearch = (e) => {
    dispatch(setFilters({ search: e.target.value }))
  }

  const handleCreateTask = () => {
    dispatch(openModal({ modal: "createTask" }))
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="text-gray-600">Manage and organize your tasks</p>
        </div>
        <button onClick={handleCreateTask} className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleSearch}
              className="input pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary flex items-center space-x-2 ${showFilters ? "bg-primary-50 text-primary-700" : ""}`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <button className="btn-ghost p-2">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <TaskFilters onClear={handleClearFilters} />
          </div>
        )}
      </div>

      {/* Task List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : tasks.length > 0 ? (
          <TaskList tasks={tasks} />
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600 mb-4">
              {filters.search || filters.completed !== null || filters.priority || filters.list
                ? "Try adjusting your filters or search terms"
                : "Get started by creating your first task"}
            </p>
            <button onClick={handleCreateTask} className="btn-primary">
              Create Task
            </button>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-between bg-white rounded-lg shadow-sm border border-gray-200 px-6 py-4">
          <div className="text-sm text-gray-600">
            Showing {(pagination.current - 1) * pagination.limit + 1} to{" "}
            {Math.min(pagination.current * pagination.limit, pagination.total)} of {pagination.total} tasks
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => dispatch(fetchTasks({ page: pagination.current - 1 }))}
              disabled={pagination.current === 1}
              className="btn-secondary btn-sm disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {pagination.current} of {pagination.pages}
            </span>
            <button
              onClick={() => dispatch(fetchTasks({ page: pagination.current + 1 }))}
              disabled={pagination.current === pagination.pages}
              className="btn-secondary btn-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <CreateTaskModal />
    </div>
  )
}

export default Tasks
