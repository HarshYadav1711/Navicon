/**
 * Task routes
 */
import express from 'express';
import * as taskController from '../controllers/taskController.js';
import { validateBody, validateQuery, createTaskSchema, updateTaskSchema, queryParamsSchema } from '../validators/taskValidator.js';

const router = express.Router();

/**
 * GET /api/tasks
 * Get all tasks with filters, pagination, and sorting
 */
router.get(
  '/',
  validateQuery(queryParamsSchema),
  taskController.getAllTasks
);

/**
 * GET /api/tasks/:id
 * Get a single task by ID with history
 */
router.get(
  '/:id',
  taskController.getTaskById
);

/**
 * POST /api/tasks
 * Create a new task (with auto-classification)
 */
router.post(
  '/',
  validateBody(createTaskSchema),
  taskController.createTask
);

/**
 * PATCH /api/tasks/:id
 * Update a task (logs changes in history)
 */
router.patch(
  '/:id',
  validateBody(updateTaskSchema),
  taskController.updateTask
);

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
router.delete(
  '/:id',
  taskController.deleteTask
);

export default router;

