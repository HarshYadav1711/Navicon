/// Task model
class Task {
  final String id;
  final String title;
  final String description;
  final String status;
  final String category;
  final String priority;
  final DateTime? dueDate;
  final String? assignedTo;
  final Map<String, dynamic> extractedEntities;
  final List<dynamic> suggestedActions;
  final DateTime createdAt;
  final DateTime updatedAt;

  Task({
    required this.id,
    required this.title,
    required this.description,
    required this.status,
    required this.category,
    required this.priority,
    this.dueDate,
    this.assignedTo,
    required this.extractedEntities,
    required this.suggestedActions,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Task.fromJson(Map<String, dynamic> json) {
    return Task(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String,
      status: json['status'] as String,
      category: json['category'] as String,
      priority: json['priority'] as String,
      dueDate: json['due_date'] != null
          ? DateTime.parse(json['due_date'] as String)
          : null,
      assignedTo: json['assigned_to'] as String?,
      extractedEntities: json['extracted_entities'] as Map<String, dynamic>? ?? {},
      suggestedActions: json['suggested_actions'] as List<dynamic>? ?? [],
      createdAt: DateTime.parse(json['created_at'] as String),
      updatedAt: DateTime.parse(json['updated_at'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'description': description,
      'status': status,
      'category': category,
      'priority': priority,
      'due_date': dueDate?.toIso8601String(),
      'assigned_to': assignedTo,
    };
  }

  Task copyWith({
    String? id,
    String? title,
    String? description,
    String? status,
    String? category,
    String? priority,
    DateTime? dueDate,
    String? assignedTo,
    Map<String, dynamic>? extractedEntities,
    List<dynamic>? suggestedActions,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return Task(
      id: id ?? this.id,
      title: title ?? this.title,
      description: description ?? this.description,
      status: status ?? this.status,
      category: category ?? this.category,
      priority: priority ?? this.priority,
      dueDate: dueDate ?? this.dueDate,
      assignedTo: assignedTo ?? this.assignedTo,
      extractedEntities: extractedEntities ?? this.extractedEntities,
      suggestedActions: suggestedActions ?? this.suggestedActions,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}

/// Task history model
class TaskHistory {
  final String id;
  final String taskId;
  final String action;
  final Map<String, dynamic> changes;
  final List<String>? changedFields;
  final String changedBy;
  final DateTime createdAt;

  TaskHistory({
    required this.id,
    required this.taskId,
    required this.action,
    required this.changes,
    this.changedFields,
    required this.changedBy,
    required this.createdAt,
  });

  factory TaskHistory.fromJson(Map<String, dynamic> json) {
    return TaskHistory(
      id: json['id'] as String,
      taskId: json['task_id'] as String,
      action: json['action'] as String,
      changes: json['changes'] as Map<String, dynamic>? ?? {},
      changedFields: json['changed_fields'] != null
          ? List<String>.from(json['changed_fields'] as List)
          : null,
      changedBy: json['changed_by'] as String? ?? 'system',
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }
}

