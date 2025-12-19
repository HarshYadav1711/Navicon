/**
 * Error handling middleware
 */
export function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  // Default error
  let status = 500;
  let message = 'Internal server error';
  
  // Handle known error types
  if (err.message) {
    message = err.message;
  }
  
  // Database errors
  if (err.code && err.code.startsWith('PGRST')) {
    status = 400;
    message = 'Database error: ' + err.message;
  }
  
  // Validation errors (should be caught by validators, but just in case)
  if (err.name === 'ValidationError') {
    status = 400;
  }
  
  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

/**
 * 404 handler
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`
  });
}

