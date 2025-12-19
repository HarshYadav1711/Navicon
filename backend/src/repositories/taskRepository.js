/**
 * Task repository - Data access layer for tasks
 */
import { supabase } from '../config/database.js';

/**
 * Get all tasks with filters, pagination, and sorting
 */
export async function getTasks(filters = {}, pagination = {}, sorting = {}) {
  let query = supabase.from('tasks').select('*', { count: 'exact' });
  
  // Apply filters
  if (filters.status) {
    query = query.eq('status', filters.status);
  }
  if (filters.category) {
    query = query.eq('category', filters.category);
  }
  if (filters.priority) {
    query = query.eq('priority', filters.priority);
  }
  
  // Apply sorting
  const sortBy = sorting.sort_by || 'created_at';
  const sortOrder = sorting.sort_order || 'desc';
  query = query.order(sortBy, { ascending: sortOrder === 'asc' });
  
  // Apply pagination
  const limit = pagination.limit || 20;
  const offset = pagination.offset || 0;
  query = query.range(offset, offset + limit - 1);
  
  const { data, error, count } = await query;
  
  if (error) {
    throw new Error(`Failed to fetch tasks: ${error.message}`);
  }
  
  return {
    tasks: data || [],
    total: count || 0,
    limit,
    offset
  };
}

/**
 * Get a single task by ID
 */
export async function getTaskById(id) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    throw new Error(`Failed to fetch task: ${error.message}`);
  }
  
  return data;
}

/**
 * Get task history for a specific task
 */
export async function getTaskHistory(taskId) {
  const { data, error } = await supabase
    .from('task_history')
    .select('*')
    .eq('task_id', taskId)
    .order('created_at', { ascending: false });
  
  if (error) {
    throw new Error(`Failed to fetch task history: ${error.message}`);
  }
  
  return data || [];
}

/**
 * Create a new task
 */
export async function createTask(taskData) {
  const { data, error } = await supabase
    .from('tasks')
    .insert([taskData])
    .select()
    .single();
  
  if (error) {
    throw new Error(`Failed to create task: ${error.message}`);
  }
  
  return data;
}

/**
 * Update a task
 */
export async function updateTask(id, updates) {
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    throw new Error(`Failed to update task: ${error.message}`);
  }
  
  return data;
}

/**
 * Delete a task (hard delete)
 */
export async function deleteTask(id) {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);
  
  if (error) {
    throw new Error(`Failed to delete task: ${error.message}`);
  }
  
  return true;
}

/**
 * Create a task history entry
 */
export async function createTaskHistory(historyData) {
  const { data, error } = await supabase
    .from('task_history')
    .insert([historyData])
    .select()
    .single();
  
  if (error) {
    throw new Error(`Failed to create task history: ${error.message}`);
  }
  
  return data;
}

