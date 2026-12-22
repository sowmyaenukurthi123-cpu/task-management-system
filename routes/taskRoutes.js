const express = require('express');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks,
} = require('../controllers/taskController');
const { validateObjectId } = require('../middleware/errorMiddleware');
const { validateCreateTask, validateUpdateTask } = require('../middleware/validateTask');

const router = express.Router();

router.route('/').post(validateCreateTask, createTask).get(getTasks);

// Fixed paths must be declared BEFORE '/:id', otherwise "stats" is treated as an ID
router.get('/stats', getTaskStats);
router.get('/overdue', getOverdueTasks);

router
  .route('/:id')
  .get(validateObjectId, getTaskById)
  .patch(validateObjectId, validateUpdateTask, updateTask)
  .delete(validateObjectId, deleteTask);

module.exports = router;
