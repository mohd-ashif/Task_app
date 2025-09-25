"use client"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useForm } from "react-hook-form"
import { X } from "lucide-react"
import { createTask } from "../features/tasks/tasksSlice"
import { closeModal } from "../features/ui/uiSlice"
import LoadingSpinner from "./LoadingSpinner"

const CreateTaskModal = () => {
  const dispatch = useDispatch()
  const { modals } = useSelector((state) => state.ui)
  const { isLoading } = useSelector((state) => state.tasks)
  const [selectedColor, setSelectedColor] = useState("#3B82F6")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const colors = [
    "#10B981", // Green
    "#8B5CF6", // Purple
    "#F59E0B", // Yellow
    "#06B6D4", // Cyan
    "#EF4444", // Red
    "#3B82F6", // Blue
    "#14B8A6", // Teal
    "#6366F1", // Indigo
    "#EC4899", // Pink
    "#F97316", // Orange
    "#84CC16", // Lime
    "#6B7280", // Gray
  ]

  const onSubmit = async (data) => {
    const taskData = {
      ...data,
      color: selectedColor,
      dueDate: data.dueDate || null,
      tags: data.tags
        ? data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [],
    }

    const result = await dispatch(createTask(taskData))
    if (result.type === "tasks/createTask/fulfilled") {
      reset()
      setSelectedColor("#3B82F6")
      dispatch(closeModal("createTask"))
    }
  }

  const handleClose = () => {
    reset()
    setSelectedColor("#3B82F6")
    dispatch(closeModal("createTask"))
  }

  if (!modals.createTask) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold text-gray-900">New Task</h2>
            <span className="text-2xl">😊</span>
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Task Title */}
          <div>
            <input
              type="text"
              placeholder="Name your new task"
              className={`input ${errors.title ? "border-red-300 focus-visible:ring-red-500" : ""}`}
              {...register("title", { required: "Task title is required" })}
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
          </div>

          {/* Task Description */}
          <div>
            <textarea
              placeholder="Describe your new task"
              rows={3}
              className="input resize-none"
              {...register("description")}
            />
          </div>

          {/* Card Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Card Color</label>
            <div className="grid grid-cols-6 gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === color ? "border-gray-400 scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Repeat Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-gray-700">Repeat</label>
              <label className="text-sm text-gray-600">Set a cycle for your task</label>
              <div className="relative">
                <input type="checkbox" className="sr-only" />
                <div className="w-10 h-6 bg-gray-200 rounded-full shadow-inner"></div>
                <div className="absolute w-4 h-4 bg-white rounded-full shadow inset-y-1 left-1 transition-transform duration-200 ease-in-out"></div>
              </div>
            </div>

            {/* Repeat Options */}
            <div className="space-y-4">
              <div className="flex space-x-2">
                <button
                  type="button"
                  className="flex-1 py-2 px-4 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Daily
                </button>
                <button
                  type="button"
                  className="flex-1 py-2 px-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Weekly
                </button>
                <button
                  type="button"
                  className="flex-1 py-2 px-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Monthly
                </button>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <button
                    key={day}
                    type="button"
                    className="py-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* Repeat Settings */}
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Repeat</span>
                <span className="text-sm text-gray-600">Every week →</span>
              </div>
            </div>
          </div>

          {/* Tags Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-gray-700">Set a tag for your task</label>
            </div>
            <div className="flex space-x-2 mb-3">
              <button
                type="button"
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Daily Routine
              </button>
              <button
                type="button"
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Add More +
              </button>
              <button
                type="button"
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Study Routine
              </button>
            </div>
            <input type="text" placeholder="Enter tags separated by commas" className="input" {...register("tags")} />
          </div>

          {/* Additional Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
              <input type="date" className="input" {...register("dueDate")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select className="input" {...register("priority")}>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">List</label>
            <input type="text" placeholder="Personal" className="input" {...register("list")} defaultValue="Personal" />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? <LoadingSpinner size="sm" /> : <span>✓</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTaskModal
