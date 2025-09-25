"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { CheckSquare, Clock, AlertCircle, TrendingUp } from "lucide-react"
import { fetchTaskStats, fetchTasks } from "../features/tasks/tasksSlice"
import LoadingSpinner from "../components/LoadingSpinner"
import TaskList from "../components/TaskList"
import StatsCard from "../components/StatsCard"

const Dashboard = () => {
  const dispatch = useDispatch()
  const { stats, tasks, isLoading } = useSelector((state) => state.tasks)
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(fetchTaskStats())
    dispatch(fetchTasks({ limit: 5, sortBy: "createdAt", sortOrder: "desc" }))
  }, [dispatch])

  const statsCards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: CheckSquare,
      color: "blue",
      change: "+12%",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: TrendingUp,
      color: "green",
      change: "+8%",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "yellow",
      change: "-3%",
    },
    {
      title: "Overdue",
      value: stats.overdue,
      icon: AlertCircle,
      color: "red",
      change: "+2%",
    },
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's what's happening with your tasks today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Recent Tasks */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Tasks</h2>
          <p className="text-sm text-gray-600">Your latest tasks and updates</p>
        </div>
        <div className="p-6">
          {tasks.length > 0 ? (
            <TaskList tasks={tasks.slice(0, 5)} showActions={false} />
          ) : (
            <div className="text-center py-8">
              <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
              <p className="text-gray-600 mb-4">Get started by creating your first task</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
