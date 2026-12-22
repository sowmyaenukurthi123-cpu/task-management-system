const Task = require('../models/taskModel');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, category, dueDate } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      category,
      dueDate: dueDate || null,
    });
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks?status=&priority=&category=&search=&sort=&page=&limit=
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, category, search, sort, page, limit } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

    const sortOptions = {
      latest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueDate: { dueDate: 1 },
      '-dueDate': { dueDate: -1 },
    };
    const sortBy = sortOptions[sort] || { createdAt: -1 };

    // Bonus: pagination (defaults: page 1, 10 per page, max 100)
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortBy)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: tasks.length ? 'Tasks retrieved successfully' : 'No tasks found',
      count: tasks.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task retrieved successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task deleted successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/stats
const getTaskStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'Pending' }),
      Task.countDocuments({ status: 'In Progress' }),
      Task.countDocuments({ status: 'Completed' }),
    ]);
    res.status(200).json({
      success: true,
      message: 'Task summary retrieved successfully',
      data: { total, pending, inProgress, completed },
    });
  } catch (error) {
    next(error);
  }
};

// Bonus: GET /api/tasks/overdue
const getOverdueTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({
      dueDate: { $lt: new Date() },
      status: { $ne: 'Completed' },
    }).sort({ dueDate: 1 });
    res.status(200).json({
      success: true,
      message: tasks.length ? 'Overdue tasks retrieved successfully' : 'No overdue tasks',
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks,
};
