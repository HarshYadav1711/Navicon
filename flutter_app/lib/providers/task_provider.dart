import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/task.dart';
import '../services/api_service.dart';

/// API service provider
final apiServiceProvider = Provider<ApiService>((ref) {
  // API URL configuration
  // For Android emulator: use 'http://10.0.2.2:3000'
  // For physical Android device: use your computer's IP (e.g., 'http://192.168.29.136:3000')
  // For Windows/Web/iOS: use 'http://localhost:3000'
  const baseUrl = 'http://192.168.29.136:3000'; // Updated to current IP address
  return ApiService(baseUrl: baseUrl);
});

/// Task list provider
final taskListProvider = StateNotifierProvider<TaskListNotifier, AsyncValue<List<Task>>>((ref) {
  return TaskListNotifier(ref.read(apiServiceProvider));
});

class TaskListNotifier extends StateNotifier<AsyncValue<List<Task>>> {
  final ApiService _apiService;
  String? _statusFilter;
  String? _categoryFilter;
  String? _priorityFilter;
  int _offset = 0;
  final int _limit = 20;
  bool _hasMore = true;

  TaskListNotifier(this._apiService) : super(const AsyncValue.loading()) {
    loadTasks();
  }

  Future<void> loadTasks({bool refresh = false}) async {
    if (refresh) {
      _offset = 0;
      _hasMore = true;
    }

    if (!_hasMore && !refresh) return;

    try {
      state = const AsyncValue.loading();
      final result = await _apiService.getTasks(
        status: _statusFilter,
        category: _categoryFilter,
        priority: _priorityFilter,
        limit: _limit,
        offset: _offset,
      );

      final newTasks = result['tasks'] as List<Task>;
      final pagination = result['pagination'] as Map<String, dynamic>;
      _hasMore = pagination['has_more'] as bool? ?? false;

      if (refresh) {
        state = AsyncValue.data(newTasks);
      } else {
        final currentTasks = state.value ?? [];
        state = AsyncValue.data([...currentTasks, ...newTasks]);
      }

      _offset += _limit;
    } catch (e, stack) {
      state = AsyncValue.error(e, stack);
    }
  }

  void setFilters({String? status, String? category, String? priority}) {
    _statusFilter = status;
    _categoryFilter = category;
    _priorityFilter = priority;
    loadTasks(refresh: true);
  }

  Future<void> refresh() => loadTasks(refresh: true);
}

/// Task statistics provider
final taskStatsProvider = FutureProvider<Map<String, int>>((ref) async {
  final apiService = ref.read(apiServiceProvider);
  final allTasks = await apiService.getTasks(limit: 1000);

  final tasks = allTasks['tasks'] as List<Task>;
  final stats = <String, int>{
    'pending': 0,
    'in_progress': 0,
    'completed': 0,
    'cancelled': 0,
  };

  for (final task in tasks) {
    stats[task.status] = (stats[task.status] ?? 0) + 1;
  }

  return stats;
});

/// Task creation provider
final taskCreationProvider = StateNotifierProvider<TaskCreationNotifier, AsyncValue<Task?>>((ref) {
  return TaskCreationNotifier(ref.read(apiServiceProvider));
});

class TaskCreationNotifier extends StateNotifier<AsyncValue<Task?>> {
  final ApiService _apiService;

  TaskCreationNotifier(this._apiService) : super(const AsyncValue.data(null));

  Future<void> createTask(Map<String, dynamic> taskData) async {
    try {
      state = const AsyncValue.loading();
      final task = await _apiService.createTask(taskData);
      state = AsyncValue.data(task);
    } catch (e, stack) {
      state = AsyncValue.error(e, stack);
    }
  }

  void reset() {
    state = const AsyncValue.data(null);
  }
}

