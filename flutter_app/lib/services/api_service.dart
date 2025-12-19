import 'package:dio/dio.dart';
import '../models/task.dart';

class ApiService {
  final Dio _dio;
  final String baseUrl;

  ApiService({required this.baseUrl})
      : _dio = Dio(BaseOptions(
          baseUrl: baseUrl,
          headers: {'Content-Type': 'application/json'},
          connectTimeout: const Duration(seconds: 10),
          receiveTimeout: const Duration(seconds: 10),
        )) {
    _dio.interceptors.add(LogInterceptor(
      requestBody: true,
      responseBody: true,
      error: true,
    ));
  }

  /// Get all tasks with filters
  Future<Map<String, dynamic>> getTasks({
    String? status,
    String? category,
    String? priority,
    int limit = 20,
    int offset = 0,
    String sortBy = 'created_at',
    String sortOrder = 'desc',
  }) async {
    try {
      final queryParams = <String, dynamic>{
        'limit': limit,
        'offset': offset,
        'sort_by': sortBy,
        'sort_order': sortOrder,
      };

      if (status != null) queryParams['status'] = status;
      if (category != null) queryParams['category'] = category;
      if (priority != null) queryParams['priority'] = priority;

      final response = await _dio.get('/api/tasks', queryParameters: queryParams);

      if (response.data['success'] == true) {
        final tasks = (response.data['data'] as List)
            .map((json) => Task.fromJson(json))
            .toList();
        return {
          'tasks': tasks,
          'pagination': response.data['pagination'],
        };
      } else {
        throw Exception('Failed to fetch tasks');
      }
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  /// Get a single task by ID
  Future<Task> getTaskById(String id) async {
    try {
      final response = await _dio.get('/api/tasks/$id');

      if (response.data['success'] == true) {
        return Task.fromJson(response.data['data']);
      } else {
        throw Exception('Task not found');
      }
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  /// Create a new task
  Future<Task> createTask(Map<String, dynamic> taskData) async {
    try {
      final response = await _dio.post('/api/tasks', data: taskData);

      if (response.data['success'] == true) {
        return Task.fromJson(response.data['data']);
      } else {
        throw Exception('Failed to create task');
      }
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  /// Update a task
  Future<Task> updateTask(String id, Map<String, dynamic> updates) async {
    try {
      final response = await _dio.patch('/api/tasks/$id', data: updates);

      if (response.data['success'] == true) {
        return Task.fromJson(response.data['data']);
      } else {
        throw Exception('Failed to update task');
      }
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  /// Delete a task
  Future<void> deleteTask(String id) async {
    try {
      final response = await _dio.delete('/api/tasks/$id');

      if (response.data['success'] != true) {
        throw Exception('Failed to delete task');
      }
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  /// Error handler
  Exception _handleError(DioException error) {
    if (error.response != null) {
      final message = error.response?.data['message'] ?? 'An error occurred';
      return Exception(message);
    } else if (error.type == DioExceptionType.connectionTimeout ||
        error.type == DioExceptionType.receiveTimeout) {
      return Exception('Connection timeout. Please check your internet connection.');
    } else {
      return Exception('Network error. Please try again.');
    }
  }
}

