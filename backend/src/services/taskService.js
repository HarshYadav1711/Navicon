/**
 * Task service - Business logic layer
 */
import * as taskRepository from '../repositories/taskRepository.js';
import { classifyTask } from '../utils/classification.js';

/**
 * Get all tasks with filters, pagination, and sorting
 */
export async function getAllTasks(queryParams) {
  const filters = {
    status: queryParams.status,
    category: queryParams.category,
    priority: queryParams.priority
  };
  
  const pagination = {
    limit: queryParams.limit,
    offset: queryParams.offset
  };
  
  const sorting = {
    sort_by: queryParams.sort_by,
    sort_order: queryParams.sort_order
  };
  
  return await taskRepository.getTasks(filters, pagination, sorting);
}

/**
 * Get a single task by ID with history
 */
export async function getTaskById(id) {
  const task = await taskRepository.getTaskById(id);
  
  if (!task) {
    return null;
  }
  
  // Fetch task history
  const history = await taskRepository.getTaskHistory(id);
  
  return {
    ...task,
    history
  };
}

/**
 * Create a new task with auto-classification
 */
export async function createTask(taskData) {
  // Auto-classify if category/priority not provided
  let classification = {};
  
  if (!taskData.category || !taskData.priority) {
    classification = classifyTask(taskData.description || '');
  }
  
  // Use provided values or fall back to classification
  const taskToCreate = {
    title: taskData.title,
    description: taskData.description,
    due_date: taskData.due_date || null,
    assigned_to: taskData.assigned_to || null,
    status: 'pending',
    category: taskData.category || classification.category,
    priority: taskData.priority || classification.priority,
    extracted_entities: classification.extracted_entities || {},
    suggested_actions: classification.suggested_actions || []
  };
  
  const createdTask = await taskRepository.createTask(taskToCreate);
  
  // Create initial history entry
  await taskRepository.createTaskHistory({
    task_id: createdTask.id,
    action: 'created',
    changes: {
      status: 'pending',
      category: createdTask.category,
      priority: createdTask.priority
    },
    changed_by: 'system'
  });
  
  return createdTask;
}

/**
 * Update a task and log changes in history
 */
export async function updateTask(id, updates) {
  // Get current task to compare changes
  const currentTask = await taskRepository.getTaskById(id);
  
  if (!currentTask) {
    return null;
  }
  
  // Track what changed
  const changes = {};
  const changedFields = [];
  
  Object.keys(updates).forEach(key => {
    if (updates[key] !== currentTask[key]) {
      changes[key] = {
        old: currentTask[key],
        new: updates[key]
      };
      changedFields.push(key);
    }
  });
  
  // If description changed, re-classify
  if (updates.description && updates.description !== currentTask.description) {
    const classification = classifyTask(updates.description);
    
    // Only update category/priority if not explicitly provided
    if (!updates.category) {
      updates.category = classification.category;
      changes.category = {
        old: currentTask.category,
        new: classification.category
      };
    }
    if (!updates.priority) {
      updates.priority = classification.priority;
      changes.priority = {
        old: currentTask.priority,
        new: classification.priority
      };
    }
    
    // Update extracted entities and suggested actions
    updates.extracted_entities = classification.extracted_entities;
    updates.suggested_actions = classification.suggested_actions;
  }
  
  const updatedTask = await taskRepository.updateTask(id, updates);
  
  // Log changes in history if any
  if (changedFields.length > 0 || Object.keys(changes).length > 0) {
    await taskRepository.createTaskHistory({
      task_id: id,
      action: 'updated',
      changes,
      changed_fields: changedFields,
      changed_by: 'system'
    });
  }
  
  return updatedTask;
}

/**
 * Delete a task
 */
export async function deleteTask(id) {
  // Check if task exists
  const task = await taskRepository.getTaskById(id);
  
  if (!task) {
    return null;
  }
  
  // Delete task (hard delete as per requirements)
  await taskRepository.deleteTask(id);
  
  // Create history entry for deletion
  await taskRepository.createTaskHistory({
    task_id: id,
    action: 'deleted',
    changes: {
      status: 'deleted'
    },
    changed_by: 'system'
  });
  
  return true;
}

