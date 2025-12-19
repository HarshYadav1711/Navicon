/**
 * Task controller - Request/response handling
 */
import * as taskService from '../services/taskService.js';

/**
 * Get all tasks
 */
export async function getAllTasks(req, res, next) {
  try {
    const result = await taskService.getAllTasks(req.query);
    
    res.status(200).json({
      success: true,
      data: result.tasks,
      pagination: {
        total: result.total,
        limit: result.limit,
        offset: result.offset,
        has_more: result.offset + result.limit < result.total
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get a single task by ID
 */
export async function getTaskById(req, res, next) {
  try {
    const task = await taskService.getTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Create a new task
 */
export async function createTask(req, res, next) {
  try {
    const task = await taskService.createTask(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Update a task
 */
export async function updateTask(req, res, next) {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Delete a task
 */
export async function deleteTask(req, res, next) {
  try {
    const deleted = await taskService.deleteTask(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
}

