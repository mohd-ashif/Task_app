const express = require("express")
const { body, query, validationResult } = require("express-validator")
const Task = require("../models/Task")
const auth = require("../middlewares/auth")

const router = express.Router()

// Apply auth middleware to all routes
router.use(auth)

// Get all tasks with filtering and pagination
router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
    query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
    query("completed").optional().isBoolean().withMessage("Completed must be a boolean"),
    query("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
    query("list").optional().isString().withMessage("List must be a string"),
    query("search").optional().isString().withMessage("Search must be a string"),
    query("sortBy").optional().isIn(["createdAt", "dueDate", "title", "priority"]).withMessage("Invalid sort field"),
    query("sortOrder").optional().isIn(["asc", "desc"]).withMessage("Sort order must be asc or desc"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const {
        page = 1,
        limit = 20,
        completed,
        priority,
        list,
        search,
        sortBy = "createdAt",
        sortOrder = "desc",
      } = req.query

      // Build filter object
      const filter = { user: req.user._id }

      if (completed !== undefined) {
        filter.completed = completed === "true"
      }

      if (priority) {
        filter.priority = priority
      }

      if (list) {
        filter.list = new RegExp(list, "i")
      }

      if (search) {
        filter.$or = [
          { title: new RegExp(search, "i") },
          { description: new RegExp(search, "i") },
          { tags: { $in: [new RegExp(search, "i")] } },
        ]
      }

      // Build sort object
      const sort = {}
      sort[sortBy] = sortOrder === "asc" ? 1 : -1

      // Execute query with pagination
      const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
      const tasks = await Task.find(filter).sort(sort).skip(skip).limit(Number.parseInt(limit))

      // Get total count for pagination
      const total = await Task.countDocuments(filter)

      res.json({
        tasks,
        pagination: {
          current: Number.parseInt(page),
          pages: Math.ceil(total / Number.parseInt(limit)),
          total,
          limit: Number.parseInt(limit),
        },
      })
    } catch (error) {
      res.status(500).json({ message: "Server error fetching tasks" })
    }
  },
)

// Get single task
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    res.json({ task })
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task ID" })
    }
    res.status(500).json({ message: "Server error fetching task" })
  }
})

// Create new task
router.post(
  "/",
  [
    body("title")
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage("Title is required and must be less than 200 characters"),
    body("description")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description must be less than 1000 characters"),
    body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Priority must be low, medium, or high"),
    body("dueDate").optional().isISO8601().withMessage("Due date must be a valid date"),
    body("color")
      .optional()
      .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
      .withMessage("Color must be a valid hex color"),
    body("list")
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage("List name must be between 1 and 50 characters"),
    body("tags").optional().isArray().withMessage("Tags must be an array"),
    body("tags.*")
      .optional()
      .trim()
      .isLength({ min: 1, max: 30 })
      .withMessage("Each tag must be between 1 and 30 characters"),
    body("repeat.type")
      .optional()
      .isIn(["none", "daily", "weekly", "monthly"])
      .withMessage("Repeat type must be none, daily, weekly, or monthly"),
    body("repeat.days").optional().isArray().withMessage("Repeat days must be an array"),
    body("repeat.interval").optional().isInt({ min: 1 }).withMessage("Repeat interval must be a positive integer"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const taskData = {
        ...req.body,
        user: req.user._id,
      }

      const task = new Task(taskData)
      await task.save()

      res.status(201).json({
        message: "Task created successfully",
        task,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error creating task" })
    }
  },
)

// Update task
router.put(
  "/:id",
  [
    body("title")
      .optional()
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage("Title must be between 1 and 200 characters"),
    body("description")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description must be less than 1000 characters"),
    body("completed").optional().isBoolean().withMessage("Completed must be a boolean"),
    body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Priority must be low, medium, or high"),
    body("dueDate").optional().isISO8601().withMessage("Due date must be a valid date"),
    body("color")
      .optional()
      .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
      .withMessage("Color must be a valid hex color"),
    body("list")
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage("List name must be between 1 and 50 characters"),
    body("tags").optional().isArray().withMessage("Tags must be an array"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, {
        new: true,
        runValidators: true,
      })

      if (!task) {
        return res.status(404).json({ message: "Task not found" })
      }

      res.json({
        message: "Task updated successfully",
        task,
      })
    } catch (error) {
      if (error.name === "CastError") {
        return res.status(400).json({ message: "Invalid task ID" })
      }
      res.status(500).json({ message: "Server error updating task" })
    }
  },
)

// Delete task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    res.json({ message: "Task deleted successfully" })
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task ID" })
    }
    res.status(500).json({ message: "Server error deleting task" })
  }
})

// Toggle task completion
router.patch("/:id/toggle", async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    task.completed = !task.completed
    await task.save()

    res.json({
      message: `Task ${task.completed ? "completed" : "uncompleted"} successfully`,
      task,
    })
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task ID" })
    }
    res.status(500).json({ message: "Server error toggling task" })
  }
})

// Get task lists (unique list names)
router.get("/lists/all", async (req, res) => {
  try {
    const lists = await Task.distinct("list", { user: req.user._id })

    // Get task counts for each list
    const listsWithCounts = await Promise.all(
      lists.map(async (list) => {
        const total = await Task.countDocuments({ user: req.user._id, list })
        const completed = await Task.countDocuments({
          user: req.user._id,
          list,
          completed: true,
        })

        return {
          name: list,
          total,
          completed,
          pending: total - completed,
        }
      }),
    )

    res.json({ lists: listsWithCounts })
  } catch (error) {
    res.status(500).json({ message: "Server error fetching lists" })
  }
})

// Get tasks by date range (for calendar view)
router.get("/calendar/:year/:month", async (req, res) => {
  try {
    const { year, month } = req.params

    // Validate year and month
    const yearNum = Number.parseInt(year)
    const monthNum = Number.parseInt(month)

    if (isNaN(yearNum) || isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      return res.status(400).json({ message: "Invalid year or month" })
    }

    // Create date range for the month
    const startDate = new Date(yearNum, monthNum - 1, 1)
    const endDate = new Date(yearNum, monthNum, 0, 23, 59, 59)

    const tasks = await Task.find({
      user: req.user._id,
      dueDate: {
        $gte: startDate,
        $lte: endDate,
      },
    }).sort({ dueDate: 1 })

    res.json({ tasks })
  } catch (error) {
    res.status(500).json({ message: "Server error fetching calendar tasks" })
  }
})

// Bulk update tasks
router.patch(
  "/bulk",
  [
    body("taskIds").isArray({ min: 1 }).withMessage("Task IDs must be a non-empty array"),
    body("updates").isObject().withMessage("Updates must be an object"),
    body("updates.completed").optional().isBoolean().withMessage("Completed must be a boolean"),
    body("updates.list")
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage("List name must be between 1 and 50 characters"),
    body("updates.priority")
      .optional()
      .isIn(["low", "medium", "high"])
      .withMessage("Priority must be low, medium, or high"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        })
      }

      const { taskIds, updates } = req.body

      const result = await Task.updateMany(
        {
          _id: { $in: taskIds },
          user: req.user._id,
        },
        updates,
      )

      res.json({
        message: `${result.modifiedCount} tasks updated successfully`,
        modifiedCount: result.modifiedCount,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error updating tasks" })
    }
  },
)

// Get task statistics
router.get("/stats/overview", async (req, res) => {
  try {
    const stats = await Task.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ["$completed", true] }, 1, 0] },
          },
          pending: {
            $sum: { $cond: [{ $eq: ["$completed", false] }, 1, 0] },
          },
          overdue: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$completed", false] },
                    { $lt: ["$dueDate", new Date()] },
                    { $ne: ["$dueDate", null] },
                  ],
                },
                1,
                0,
              ],
            },
          },
        },
      },
    ])

    const result = stats[0] || {
      total: 0,
      completed: 0,
      pending: 0,
      overdue: 0,
    }

    res.json({ stats: result })
  } catch (error) {
    res.status(500).json({ message: "Server error fetching statistics" })
  }
})

module.exports = router
