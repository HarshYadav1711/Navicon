/**
 * Task validation schemas using Joi
 */
import Joi from 'joi';

/**
 * Validation schema for creating a task
 */
export const createTaskSchema = Joi.object({
  title: Joi.string().required().min(1).max(200).messages({
    'string.empty': 'Title is required',
    'string.min': 'Title must be at least 1 character',
    'string.max': 'Title must not exceed 200 characters'
  }),
  description: Joi.string().required().min(1).max(2000).messages({
    'string.empty': 'Description is required',
    'string.min': 'Description must be at least 1 character',
    'string.max': 'Description must not exceed 2000 characters'
  }),
  due_date: Joi.date().iso().optional().allow(null).messages({
    'date.format': 'Due date must be a valid ISO date string'
  }),
  assigned_to: Joi.string().max(100).optional().allow(null, '').messages({
    'string.max': 'Assigned to must not exceed 100 characters'
  }),
  // Optional overrides for auto-classification
  category: Joi.string().valid('scheduling', 'finance', 'technical', 'safety', 'general').optional(),
  priority: Joi.string().valid('high', 'medium', 'low').optional()
});

/**
 * Validation schema for updating a task
 */
export const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional().messages({
    'string.min': 'Title must be at least 1 character',
    'string.max': 'Title must not exceed 200 characters'
  }),
  description: Joi.string().min(1).max(2000).optional().messages({
    'string.min': 'Description must be at least 1 character',
    'string.max': 'Description must not exceed 2000 characters'
  }),
  status: Joi.string().valid('pending', 'in_progress', 'completed', 'cancelled').optional(),
  due_date: Joi.date().iso().optional().allow(null).messages({
    'date.format': 'Due date must be a valid ISO date string'
  }),
  assigned_to: Joi.string().max(100).optional().allow(null, '').messages({
    'string.max': 'Assigned to must not exceed 100 characters'
  }),
  category: Joi.string().valid('scheduling', 'finance', 'technical', 'safety', 'general').optional(),
  priority: Joi.string().valid('high', 'medium', 'low').optional()
});

/**
 * Validation schema for query parameters (filters, pagination)
 */
export const queryParamsSchema = Joi.object({
  status: Joi.string().valid('pending', 'in_progress', 'completed', 'cancelled').optional(),
  category: Joi.string().valid('scheduling', 'finance', 'technical', 'safety', 'general').optional(),
  priority: Joi.string().valid('high', 'medium', 'low').optional(),
  limit: Joi.number().integer().min(1).max(100).default(20).optional(),
  offset: Joi.number().integer().min(0).default(0).optional(),
  sort_by: Joi.string().valid('created_at', 'due_date', 'priority', 'status').default('created_at').optional(),
  sort_order: Joi.string().valid('asc', 'desc').default('desc').optional()
});

/**
 * Middleware to validate request body
 */
export function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }
    
    req.body = value;
    next();
  };
}

/**
 * Middleware to validate query parameters
 */
export function validateQuery(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Invalid query parameters',
        errors
      });
    }
    
    req.query = value;
    next();
  };
}

