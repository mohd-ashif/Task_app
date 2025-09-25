"use client"

import { useDispatch, useSelector } from "react-redux"
import { setFilters } from "../features/tasks/tasksSlice"

const TaskFilters = ({ onClear }) => {
  const dispatch = useDispatch()
  const { filters, lists } = useSelector((state) => state.tasks)

  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Status Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
        <select
          value={filters.completed === null ? "" : filters.completed.toString()}
          onChange={(e) => handleFilterChange("completed", e.target.value === "" ? null : e.target.value === "true")}
          className="input"
        >
          <option value="">All Tasks</option>
          <option value="false">Pending</option>
          <option value="true">Completed</option>
        </select>
      </div>

      {/* Priority Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
        <select
          value={filters.priority || ""}
          onChange={(e) => handleFilterChange("priority", e.target.value || null)}
          className="input"
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* List Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">List</label>
        <select
          value={filters.list || ""}
          onChange={(e) => handleFilterChange("list", e.target.value || null)}
          className="input"
        >
          <option value="">All Lists</option>
          {lists.map((list) => (
            <option key={list.name} value={list.name}>
              {list.name} ({list.total})
            </option>
          ))}
        </select>
      </div>

      {/* Sort Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
        <div className="flex space-x-2">
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange("sortBy", e.target.value)}
            className="input flex-1"
          >
            <option value="createdAt">Created Date</option>
            <option value="dueDate">Due Date</option>
            <option value="title">Title</option>
            <option value="priority">Priority</option>
          </select>
          <select
            value={filters.sortOrder}
            onChange={(e) => handleFilterChange("sortOrder", e.target.value)}
            className="input w-20"
          >
            <option value="desc">↓</option>
            <option value="asc">↑</option>
          </select>
        </div>
      </div>

      {/* Clear Filters */}
      <div className="md:col-span-4 flex justify-end">
        <button onClick={onClear} className="btn-ghost text-sm">
          Clear All Filters
        </button>
      </div>
    </div>
  )
}

export default TaskFilters
