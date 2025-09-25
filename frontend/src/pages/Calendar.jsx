"use client"

import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from "date-fns"
import taskService from "../services/taskService"
import { openModal } from "../features/ui/uiSlice"
import LoadingSpinner from "../components/LoadingSpinner"
import CreateTaskModal from "../components/CreateTaskModal"

const Calendar = () => {
  const dispatch = useDispatch()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [calendarTasks, setCalendarTasks] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchCalendarTasks()
  }, [currentDate])

  const fetchCalendarTasks = async () => {
    setIsLoading(true)
    try {
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() + 1
      const response = await taskService.getCalendarTasks(year, month)
      setCalendarTasks(response.tasks)
    } catch (error) {
      console.error("Failed to fetch calendar tasks:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Pad the calendar to start on Monday
  const startDay = monthStart.getDay()
  const paddingDays = startDay === 0 ? 6 : startDay - 1

  const getTasksForDate = (date) => {
    return calendarTasks.filter((task) => task.dueDate && isSameDay(new Date(task.dueDate), date))
  }

  const handleDateClick = (date) => {
    setSelectedDate(date)
  }

  const handleCreateTask = () => {
    dispatch(openModal({ modal: "createTask" }))
  }

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600">View and manage your tasks by date</p>
        </div>
        <button onClick={handleCreateTask} className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">{format(currentDate, "MMMM yyyy")}</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="px-3 py-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Today
                </button>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-6">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <LoadingSpinner size="lg" />
                </div>
              ) : (
                <div className="grid grid-cols-7 gap-1">
                  {/* Week day headers */}
                  {weekDays.map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}

                  {/* Empty cells for padding */}
                  {Array.from({ length: paddingDays }).map((_, index) => (
                    <div key={`padding-${index}`} className="p-2 h-24"></div>
                  ))}

                  {/* Calendar days */}
                  {calendarDays.map((day) => {
                    const dayTasks = getTasksForDate(day)
                    const isCurrentMonth = isSameMonth(day, currentDate)
                    const isTodayDate = isToday(day)
                    const isSelected = selectedDate && isSameDay(day, selectedDate)

                    return (
                      <div
                        key={day.toISOString()}
                        onClick={() => handleDateClick(day)}
                        className={`p-2 h-24 border border-gray-100 cursor-pointer transition-colors ${
                          isCurrentMonth ? "bg-white hover:bg-gray-50" : "bg-gray-50 text-gray-400"
                        } ${isTodayDate ? "bg-primary-50 border-primary-200" : ""} ${
                          isSelected ? "bg-primary-100 border-primary-300" : ""
                        }`}
                      >
                        <div className="flex flex-col h-full">
                          <div
                            className={`text-sm font-medium mb-1 ${
                              isTodayDate ? "text-primary-600" : isCurrentMonth ? "text-gray-900" : "text-gray-400"
                            }`}
                          >
                            {format(day, "d")}
                          </div>
                          <div className="flex-1 space-y-1 overflow-hidden">
                            {dayTasks.slice(0, 2).map((task) => (
                              <div
                                key={task._id}
                                className="text-xs p-1 rounded truncate"
                                style={{
                                  backgroundColor: task.color + "20",
                                  color: task.color,
                                  borderLeft: `3px solid ${task.color}`,
                                }}
                              >
                                {task.title}
                              </div>
                            ))}
                            {dayTasks.length > 2 && (
                              <div className="text-xs text-gray-500">+{dayTasks.length - 2} more</div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Today's Tasks */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Today</h3>
              <p className="text-sm text-gray-600">{format(new Date(), "EEEE, MMMM d")}</p>
            </div>
            <div className="p-4">
              {getTasksForDate(new Date()).length > 0 ? (
                <div className="space-y-3">
                  {getTasksForDate(new Date()).map((task) => (
                    <div key={task._id} className="flex items-center space-x-3">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: task.color }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                        {task.description && <p className="text-xs text-gray-600 truncate">{task.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No tasks for today</p>
              )}
            </div>
          </div>

          {/* Selected Date Tasks */}
          {selectedDate && !isSameDay(selectedDate, new Date()) && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">{format(selectedDate, "MMMM d")}</h3>
                <p className="text-sm text-gray-600">{format(selectedDate, "EEEE")}</p>
              </div>
              <div className="p-4">
                {getTasksForDate(selectedDate).length > 0 ? (
                  <div className="space-y-3">
                    {getTasksForDate(selectedDate).map((task) => (
                      <div key={task._id} className="flex items-center space-x-3">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: task.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                          {task.description && <p className="text-xs text-gray-600 truncate">{task.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No tasks for this date</p>
                )}
              </div>
            </div>
          )}

          {/* Task Lists */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Tasks</h3>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Today</span>
                  <span className="text-sm font-medium text-gray-900">{getTasksForDate(new Date()).length}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Daily Routine</span>
                    <span className="text-sm font-medium text-gray-900">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Study</span>
                    <span className="text-sm font-medium text-gray-900">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CreateTaskModal />
    </div>
  )
}

export default Calendar
