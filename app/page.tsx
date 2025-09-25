"use client"

import type React from "react"

import { useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Plus, Check, Moon, Bell, BookOpen, Search, Filter, Edit, LogOut, Trash2, ArrowLeft } from "lucide-react"

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import {
  selectAuth,
  selectCurrentView,
  selectTasks,
  selectTaskForm,
  selectCurrentEditingTask,
  selectSearchQuery,
  selectStatusFilter,
  selectSelectedCalendarDate,
  selectSelectedDate,
  selectCustomLists,
  selectNewListName,
  selectFilteredTasks,
} from "@/lib/store/selectors"
import { loginSuccess, logout } from "@/lib/store/features/auth/authSlice"
import {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  updateTaskForm,
  resetTaskForm,
  setTaskFormFromTask,
  setCurrentEditingTask,
  toggleRepeatDay,
} from "@/lib/store/features/tasks/tasksSlice"
import {
  setCurrentView,
  setSearchQuery,
  setStatusFilter,
  setSelectedCalendarDate,
  clearDateFilter,
  setShowAddListInput,
} from "@/lib/store/features/ui/uiSlice"
import { addList, setNewListName, clearNewListName } from "@/lib/store/features/lists/listsSlice"

export default function ListifyApp() {
  const dispatch = useAppDispatch()
  const { user, isAuthenticated } = useAppSelector(selectAuth)
  const currentView = useAppSelector(selectCurrentView)
  const tasks = useAppSelector(selectTasks)
  const taskForm = useAppSelector(selectTaskForm)
  const currentEditingTask = useAppSelector(selectCurrentEditingTask)
  const searchQuery = useAppSelector(selectSearchQuery)
  const statusFilter = useAppSelector(selectStatusFilter)
  const selectedCalendarDate = useAppSelector(selectSelectedCalendarDate)
  const selectedDate = useAppSelector(selectSelectedDate)
  const customLists = useAppSelector(selectCustomLists)
  const newListName = useAppSelector(selectNewListName)
  const filteredTasks = useAppSelector(selectFilteredTasks)
  const showAddListInput = useAppSelector((state) => state.ui.showAddListInput)

  const { toast } = useToast()

  const colors = [
    "#A7F3D0", // Light green
    "#E879F9", // Purple
    "#FED7AA", // Peach
    "#A7F3D0", // Light blue (cyan)
    "#FEF08A", // Yellow
    "#4ADE80", // Green
    "#22D3EE", // Cyan
    "#3B82F6", // Blue
    "#8B5CF6", // Purple
    "#EC4899", // Magenta
    "#EF4444", // Red
    "#D1D5DB", // Gray
  ]

  const loginFormRef = useRef(null)
  const registerFormRef = useRef(null)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "long" })
  }

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault()
    dispatch(loginSuccess({ id: "1", name: "John Doe", email: "john@example.com" }))
    dispatch(setCurrentView("dashboard"))
    toast({
      title: "Login Successful",
      description: "Welcome back to Listify!",
    })
  }

  const handleRegister = (e?: React.FormEvent) => {
    e?.preventDefault()
    dispatch(loginSuccess({ id: "1", name: "John Doe", email: "john@example.com" }))
    dispatch(setCurrentView("dashboard"))
    toast({
      title: "Registration Successful",
      description: "Welcome to Listify!",
    })
  }

  const handleLogout = () => {
    dispatch(logout())
    dispatch(setCurrentView("login"))
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
  }

  const handleCreateTask = () => {
    if (!taskForm.title.trim()) {
      toast({
        title: "Error",
        description: "Task title is required.",
        variant: "destructive",
      })
      return
    }

    if (currentEditingTask) {
      // Edit mode
      const updatedTask = {
        ...currentEditingTask,
        title: taskForm.title,
        description: taskForm.description,
        color: taskForm.color,
        list: taskForm.list,
      }
      dispatch(updateTask(updatedTask))
      dispatch(setCurrentEditingTask(null))
      dispatch(resetTaskForm())
      dispatch(setCurrentView("dashboard"))
      toast({
        title: "Task Updated",
        description: `"${updatedTask.title}" has been updated.`,
      })
    } else {
      // Create mode
      const newTask = {
        title: taskForm.title,
        description: taskForm.description,
        color: taskForm.color,
        list: taskForm.list,
        completed: false,
      }
      dispatch(addTask(newTask))
      dispatch(resetTaskForm())
      dispatch(setCurrentView("dashboard"))
      toast({
        title: "Task Created",
        description: `"${newTask.title}" has been added to your tasks.`,
      })
    }
  }

  const handleEditTask = (task: any) => {
    dispatch(setCurrentEditingTask(task))
    dispatch(setTaskFormFromTask(task))
    dispatch(setCurrentView("newTask"))
  }

  const handleDeleteTask = (taskId: number) => {
    const task = tasks.find((t) => t.id === taskId)
    dispatch(deleteTask(taskId))
    toast({
      title: "Task Deleted",
      description: `"${task?.title}" has been deleted.`,
    })
  }

  const handleToggleRepeatDay = (day: string) => {
    const dayIndex = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(day)
    dispatch(toggleRepeatDay(dayIndex))
  }

  const handleAddNewList = () => {
    if (newListName.trim() && !customLists.includes(newListName.trim())) {
      dispatch(addList(newListName.trim()))
      dispatch(updateTaskForm({ list: newListName.trim() }))
      dispatch(clearNewListName())
      dispatch(setShowAddListInput(false))
      toast({
        title: "List Added",
        description: `"${newListName.trim()}" has been added to your lists.`,
      })
    }
  }

  const handleCalendarDateClick = (date: Date) => {
    dispatch(setSelectedCalendarDate(date))
    toast({
      title: "Date Selected",
      description: `Showing tasks for ${date.toLocaleDateString()}`,
    })
  }

  const handleClearDateFilter = () => {
    dispatch(clearDateFilter())
    toast({
      title: "Filter Cleared",
      description: "Showing all tasks",
    })
  }

  const handleTaskFormChange = useCallback(
    (field: string, value: any) => {
      dispatch(updateTaskForm({ [field]: value }))
    },
    [dispatch],
  )

  const LoginForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 border border-blue-200 rounded-full opacity-30"></div>
        <div className="absolute -top-20 -left-20 w-60 h-60 border border-blue-200 rounded-full opacity-40"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 border border-blue-200 rounded-full opacity-30"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 border border-blue-200 rounded-full opacity-40"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
              <div className="w-6 h-6 bg-white rounded-sm"></div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Listify</h1>
          </div>
          <div className="flex gap-4 text-sm text-gray-600">
            <span>About us</span>
            <span>Contacts</span>
          </div>
        </div>

        <Card className="backdrop-blur-sm bg-white/80 border-0 shadow-xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-blue-600 mb-2">Login</h2>
              <p className="text-gray-600">Welcome back! Sign in using your social account or email to continue us</p>
            </div>

            <div className="flex justify-center gap-4 mb-8">
              <Button variant="outline" size="lg" className="w-16 h-16 rounded-full bg-transparent">
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Button>
              <Button variant="outline" size="lg" className="w-16 h-16 rounded-full bg-transparent">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </Button>
              <Button variant="outline" size="lg" className="w-16 h-16 rounded-full bg-transparent">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </Button>
            </div>

            <form ref={loginFormRef} onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input placeholder="Email" type="email" className="h-12" required />
              </div>
              <div>
                <Input placeholder="Password" type="password" className="h-12" required />
              </div>
              <Button type="submit" className="w-full h-12 bg-gray-800 hover:bg-gray-900 text-white rounded-full">
                Login
              </Button>
            </form>

            <div className="text-center mt-6">
              <Button variant="link" onClick={() => dispatch(setCurrentView("register"))}>
                Don't have an account? Register
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const RegisterForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0">
        {/* Left side curved lines */}
        <svg className="absolute left-0 top-0 w-1/3 h-full" viewBox="0 0 400 800" fill="none">
          <path
            d="M0 100 Q200 150 0 200 Q200 250 0 300 Q200 350 0 400 Q200 450 0 500 Q200 550 0 600 Q200 650 0 700"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
          <path
            d="M0 120 Q180 170 0 220 Q180 270 0 320 Q180 370 0 420 Q180 470 0 520 Q180 570 0 620 Q180 670 0 720"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
          />
          <path
            d="M0 140 Q160 190 0 240 Q160 290 0 340 Q160 390 0 440 Q160 490 0 540 Q160 590 0 640 Q160 690 0 740"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
        </svg>

        {/* Right side curved lines */}
        <svg className="absolute right-0 top-0 w-1/3 h-full" viewBox="0 0 400 800" fill="none">
          <path
            d="M400 100 Q200 150 400 200 Q200 250 400 300 Q200 350 400 400 Q200 450 400 500 Q200 550 400 600 Q200 650 400 700"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
          <path
            d="M400 120 Q220 170 400 220 Q220 270 400 320 Q220 370 400 420 Q220 470 400 520 Q220 570 400 620 Q220 670 400 720"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
          />
          <path
            d="M400 140 Q240 190 400 240 Q240 290 400 340 Q240 390 400 440 Q240 490 400 540 Q240 590 400 640 Q240 690 400 740"
            stroke="#93C5FD"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
              <div className="w-6 h-6 bg-white rounded-sm"></div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Listify</h1>
          </div>
          <div className="flex gap-6 text-sm text-gray-600">
            <span className="cursor-pointer hover:text-gray-900">About us</span>
            <span className="cursor-pointer hover:text-gray-900">Contacts</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 backdrop-blur-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-3">Register</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Welcome ! Sign in using your social
              <br />
              account or email to continue us
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <button className="w-12 h-12 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </button>
          </div>

          <form ref={registerFormRef} onSubmit={handleRegister} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full text-base border-0 border-b border-gray-300 bg-transparent px-0 py-3 placeholder-gray-500 focus:border-gray-600 focus:outline-none focus:ring-0 transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full text-base border-0 border-b border-gray-300 bg-transparent px-0 py-3 placeholder-gray-500 focus:border-gray-600 focus:outline-none focus:ring-0 transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full text-base border-0 border-b border-gray-300 bg-transparent px-0 py-3 placeholder-gray-500 focus:border-gray-600 focus:outline-none focus:ring-0 transition-colors"
                required
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 px-6 rounded-full text-base font-medium transition-colors shadow-lg"
              >
                Register
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => dispatch(setCurrentView("login"))}
              className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
            >
              Already have an account? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const NewTaskPage = () => {
    const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(selectedDate)

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
                <div className="w-5 h-5 bg-white rounded-sm"></div>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Listify</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Moon className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="w-8 h-8 cursor-pointer">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Left Sidebar - Calendar and Lists */}
          <aside className="w-80 bg-white border-r border-gray-200 p-6">
            <div className="mb-8">
              <div className="text-center mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">{getMonthName(selectedDate)}</h3>
                <span className="text-sm text-gray-500">{year}</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
                <div className="text-gray-500 py-2">Mon</div>
                <div className="text-gray-500 py-2">Tue</div>
                <div className="text-gray-500 py-2">Wed</div>
                <div className="text-gray-500 py-2">Thu</div>
                <div className="text-gray-500 py-2">Fri</div>
                <div className="text-gray-500 py-2">Sat</div>
                <div className="text-gray-500 py-2">Sun</div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-sm">
                {/* Previous month days */}
                {Array.from({ length: startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1 }, (_, i) => {
                  const prevMonth = new Date(year, month - 1, 0)
                  const day = prevMonth.getDate() - (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1) + i + 1
                  return (
                    <div key={`prev-${i}`} className="text-gray-400 py-2 text-center">
                      {day}
                    </div>
                  )
                })}

                {/* Current month days */}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const date = new Date(year, month, i + 1)
                  const isSelected = selectedCalendarDate && date.toDateString() === selectedCalendarDate.toDateString()
                  const hasTask = tasks.some((task) => task.date.toDateString() === date.toDateString())
                  const isToday = date.toDateString() === new Date().toDateString()
                  return (
                    <button
                      key={i + 1}
                      onClick={() => handleCalendarDateClick(date)}
                      className={`py-2 text-center hover:bg-blue-100 rounded transition-colors ${
                        isSelected ? "bg-blue-200 font-medium" : ""
                      } ${hasTask ? "bg-green-100" : ""} ${isToday ? "bg-green-200 font-medium" : ""}`}
                    >
                      {i + 1}
                    </button>
                  )
                })}

                {/* Next month days to fill the grid */}
                {Array.from(
                  { length: 42 - daysInMonth - (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1) },
                  (_, i) => (
                    <div key={`next-${i}`} className="text-gray-400 py-2 text-center">
                      {i + 1}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Tasks</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-700">Today</span>
                  <Badge variant="secondary">{tasks.filter((t) => !t.completed).length}</Badge>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Lists</h3>
              <div className="space-y-2">
                {customLists.map((list) => (
                  <div key={list} className="flex items-center justify-between py-2">
                    <span className="text-gray-700">{list}</span>
                    <Badge variant="secondary">{tasks.filter((t) => t.list === list).length}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-8 bg-gray-50">
            <div className="bg-white rounded-2xl shadow-lg p-8 h-full relative">
              <div className="flex items-center gap-3 mb-8">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    dispatch(setCurrentEditingTask(null))
                    dispatch(resetTaskForm())
                    dispatch(setCurrentView("dashboard"))
                  }}
                  className="mr-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <h2 className="text-2xl font-bold text-gray-900">{currentEditingTask ? "Edit Task" : "New Task"}</h2>
                <span className="text-2xl">{currentEditingTask ? "✏️" : "😊"}</span>
              </div>

              <div className="space-y-8">
                <div>
                  <input
                    type="text"
                    placeholder="Name your new task"
                    value={taskForm.title}
                    onChange={(e) => handleTaskFormChange("title", e.target.value)}
                    className="w-full text-lg border-0 border-b-2 border-gray-200 bg-transparent px-0 py-2 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
                    required
                    autoComplete="off"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Describe your new task"
                    value={taskForm.description}
                    onChange={(e) => handleTaskFormChange("description", e.target.value)}
                    className="w-full text-lg border-0 border-b-2 border-gray-200 bg-transparent px-0 py-2 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
                    autoComplete="off"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Color</h3>
                  <div className="flex gap-3 flex-wrap">
                    {colors.map((color, index) => (
                      <button
                        key={index}
                        type="button"
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          taskForm.color === color ? "border-gray-800 scale-110" : "border-gray-300"
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleTaskFormChange("color", color)}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12">
                  {/* Repeat Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Repeat</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Set a cycle for your task</span>
                        <Switch
                          checked={taskForm.repeat}
                          onCheckedChange={(checked) => handleTaskFormChange("repeat", checked)}
                        />
                      </div>

                      {taskForm.repeat && (
                        <>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant={taskForm.repeatType === "daily" ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleTaskFormChange("repeatType", "daily")}
                              className="rounded-full"
                            >
                              Daily
                            </Button>
                            <Button
                              type="button"
                              variant={taskForm.repeatType === "weekly" ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleTaskFormChange("repeatType", "weekly")}
                              className="rounded-full"
                            >
                              Weekly
                            </Button>
                            <Button
                              type="button"
                              variant={taskForm.repeatType === "monthly" ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleTaskFormChange("repeatType", "monthly")}
                              className="rounded-full"
                            >
                              Monthly
                            </Button>
                          </div>

                          {taskForm.repeatType === "weekly" && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-7 gap-2">
                                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                                  <Button
                                    key={day}
                                    type="button"
                                    variant={taskForm.repeatDays.includes(index) ? "default" : "outline"}
                                    size="sm"
                                    className="text-xs"
                                    onClick={() => handleToggleRepeatDay(day)}
                                  >
                                    {day}
                                  </Button>
                                ))}
                              </div>
                              <div className="flex items-center justify-between text-sm text-gray-600">
                                <span>Repeat</span>
                                <span>Every week ›</span>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Tags Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Set a tag for your task</h3>
                    <div className="flex gap-2 flex-wrap mb-6">
                      {customLists.map((list) => (
                        <Badge
                          key={list}
                          variant={taskForm.list === list ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => handleTaskFormChange("list", list)}
                        >
                          {list}
                        </Badge>
                      ))}

                      {showAddListInput ? (
                        <div className="flex gap-2 items-center">
                          <input
                            type="text"
                            placeholder="New list name"
                            value={newListName}
                            onChange={(e) => dispatch(setNewListName(e.target.value))}
                            className="text-xs border border-gray-300 rounded px-2 py-1"
                            onKeyPress={(e) => e.key === "Enter" && handleAddNewList()}
                            autoFocus
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-6 text-xs bg-transparent"
                            onClick={handleAddNewList}
                          >
                            ✓
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-6 text-xs bg-transparent"
                            onClick={() => {
                              dispatch(setShowAddListInput(false))
                              dispatch(clearNewListName())
                            }}
                          >
                            ✕
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-xs bg-transparent"
                          onClick={() => dispatch(setShowAddListInput(true))}
                        >
                          Add More +
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tick Icon for Save */}
              <Button
                onClick={handleCreateTask}
                className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-white border-2 border-gray-300 hover:bg-gray-50 shadow-lg"
                variant="outline"
              >
                <Check className="w-6 h-6 text-gray-700" />
              </Button>
            </div>
          </main>
        </div>
      </div>
    )
  }

  const Dashboard = () => {
    const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(selectedDate)

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
                <div className="w-5 h-5 bg-white rounded-sm"></div>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Listify</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Moon className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="w-8 h-8 cursor-pointer">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="flex">
          <aside className="w-80 bg-white border-r border-gray-200 p-6">
            <div className="mb-8">
              <div className="text-center mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">{getMonthName(selectedDate)}</h3>
                <span className="text-sm text-gray-500">{year}</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
                <div className="text-gray-500 py-2">Mon</div>
                <div className="text-gray-500 py-2">Tue</div>
                <div className="text-gray-500 py-2">Wed</div>
                <div className="text-gray-500 py-2">Thu</div>
                <div className="text-gray-500 py-2">Fri</div>
                <div className="text-gray-500 py-2">Sat</div>
                <div className="text-gray-500 py-2">Sun</div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-sm">
                {/* Previous month days */}
                {Array.from({ length: startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1 }, (_, i) => {
                  const prevMonth = new Date(year, month - 1, 0)
                  const day = prevMonth.getDate() - (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1) + i + 1
                  return (
                    <div key={`prev-${i}`} className="text-gray-400 py-2 text-center">
                      {day}
                    </div>
                  )
                })}

                {/* Current month days */}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const date = new Date(year, month, i + 1)
                  const isSelected = selectedCalendarDate && date.toDateString() === selectedCalendarDate.toDateString()
                  const hasTask = tasks.some((task) => task.date.toDateString() === date.toDateString())
                  const isToday = date.toDateString() === new Date().toDateString()
                  return (
                    <button
                      key={i + 1}
                      onClick={() => handleCalendarDateClick(date)}
                      className={`py-2 text-center hover:bg-blue-100 rounded transition-colors ${
                        isSelected ? "bg-blue-200 font-medium" : ""
                      } ${hasTask ? "bg-green-100" : ""} ${isToday ? "bg-green-200 font-medium" : ""}`}
                    >
                      {i + 1}
                    </button>
                  )
                })}

                {/* Next month days to fill the grid */}
                {Array.from(
                  { length: 42 - daysInMonth - (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1) },
                  (_, i) => (
                    <div key={`next-${i}`} className="text-gray-400 py-2 text-center">
                      {i + 1}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Tasks</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-700">Today</span>
                  <Badge variant="secondary">{tasks.filter((t) => !t.completed).length}</Badge>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Lists</h3>
              <div className="space-y-2">
                {customLists.map((list) => (
                  <div key={list} className="flex items-center justify-between py-2">
                    <span className="text-gray-700">{list}</span>
                    <Badge variant="secondary">{tasks.filter((t) => t.list === list).length}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCalendarDate
                  ? selectedCalendarDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Today"}
              </h2>
              {selectedCalendarDate && (
                <Button variant="outline" size="sm" onClick={handleClearDateFilter} className="text-xs bg-transparent">
                  Show All Tasks
                </Button>
              )}
            </div>

            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={(value) => dispatch(setStatusFilter(value))}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tasks</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 mb-8">
              {filteredTasks.length === 0 && selectedCalendarDate ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No tasks found for {selectedCalendarDate.toLocaleDateString()}</p>
                  <Button variant="outline" size="sm" onClick={handleClearDateFilter} className="mt-2 bg-transparent">
                    View All Tasks
                  </Button>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No tasks found</p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-4 p-4 rounded-lg border group hover:shadow-md transition-shadow"
                    style={{ backgroundColor: task.color }}
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-6 h-6 p-0 rounded border-2 border-gray-400"
                      onClick={() => {
                        dispatch(toggleTaskCompletion(task.id))
                      }}
                    >
                      {task.completed && <Check className="w-4 h-4" />}
                    </Button>
                    <BookOpen className="w-5 h-5 text-gray-600" />
                    <span className={`flex-1 ${task.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                      {task.title}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEditTask(task)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteTask(task.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Button
              className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gray-800 hover:bg-gray-900"
              onClick={() => dispatch(setCurrentView("newTask"))}
            >
              <Plus className="w-6 h-6" />
            </Button>
          </main>
        </div>
      </div>
    )
  }

  const resetTaskForm = () => {
    dispatch(resetTaskForm())
  }

  return (
    <>
      {!isAuthenticated && currentView === "login" && <LoginForm />}
      {!isAuthenticated && currentView === "register" && <RegisterForm />}
      {isAuthenticated && currentView === "dashboard" && <Dashboard />}
      {isAuthenticated && currentView === "newTask" && <NewTaskPage />}
      <Toaster />
    </>
  )
}
