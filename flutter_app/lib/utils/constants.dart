import 'package:flutter/material.dart';

class AppColors {
  // Category colors
  static const Color scheduling = Color(0xFF2196F3);
  static const Color finance = Color(0xFF4CAF50);
  static const Color technical = Color(0xFFFF9800);
  static const Color safety = Color(0xFFF44336);
  static const Color general = Color(0xFF9E9E9E);

  // Priority colors
  static const Color highPriority = Color(0xFFF44336);
  static const Color mediumPriority = Color(0xFFFF9800);
  static const Color lowPriority = Color(0xFF4CAF50);

  // Status colors
  static const Color pending = Color(0xFF9E9E9E);
  static const Color inProgress = Color(0xFF2196F3);
  static const Color completed = Color(0xFF4CAF50);
  static const Color cancelled = Color(0xFFF44336);
}

class AppConstants {
  static const String appName = 'Smart Site Task Manager';
  
  static Color getCategoryColor(String category) {
    switch (category) {
      case 'scheduling':
        return AppColors.scheduling;
      case 'finance':
        return AppColors.finance;
      case 'technical':
        return AppColors.technical;
      case 'safety':
        return AppColors.safety;
      default:
        return AppColors.general;
    }
  }

  static Color getPriorityColor(String priority) {
    switch (priority) {
      case 'high':
        return AppColors.highPriority;
      case 'medium':
        return AppColors.mediumPriority;
      case 'low':
        return AppColors.lowPriority;
      default:
        return AppColors.mediumPriority;
    }
  }

  static Color getStatusColor(String status) {
    switch (status) {
      case 'pending':
        return AppColors.pending;
      case 'in_progress':
        return AppColors.inProgress;
      case 'completed':
        return AppColors.completed;
      case 'cancelled':
        return AppColors.cancelled;
      default:
        return AppColors.pending;
    }
  }

  static String formatCategory(String category) {
    return category.split('_').map((word) {
      return word[0].toUpperCase() + word.substring(1);
    }).join(' ');
  }

  static String formatPriority(String priority) {
    return priority[0].toUpperCase() + priority.substring(1);
  }

  static String formatStatus(String status) {
    return status.split('_').map((word) {
      return word[0].toUpperCase() + word.substring(1);
    }).join(' ');
  }
}

