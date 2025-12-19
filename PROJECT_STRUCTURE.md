# Project Structure Overview

```
Navicon/
├── backend/                    # Node.js/Express API
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js     # Supabase client setup
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── repositories/
│   │   │   └── taskRepository.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── utils/
│   │   │   ├── classification.js    # Auto-classification logic
│   │   │   └── __tests__/
│   │   │       └── classification.test.js
│   │   ├── validators/
│   │   │   └── taskValidator.js
│   │   └── server.js           # Express app entry point
│   ├── database/
│   │   └── migrations/
│   │       ├── 001_create_tasks_table.sql
│   │       └── 002_create_task_history_table.sql
│   ├── package.json
│   ├── jest.config.js
│   ├── SETUP.md
│   ├── DEPLOYMENT.md
│   └── ENV_SETUP.md
│
├── flutter_app/               # Flutter mobile app
│   ├── lib/
│   │   ├── models/
│   │   │   └── task.dart
│   │   ├── providers/
│   │   │   └── task_provider.dart
│   │   ├── screens/
│   │   │   └── dashboard_screen.dart
│   │   ├── services/
│   │   │   └── api_service.dart
│   │   ├── utils/
│   │   │   └── constants.dart
│   │   ├── widgets/
│   │   │   ├── task_card.dart
│   │   │   ├── task_form_sheet.dart
│   │   │   └── stats_card.dart
│   │   └── main.dart
│   ├── pubspec.yaml
│   └── README.md
│
├── README.md                   # Main project documentation
└── PROJECT_STRUCTURE.md        # This file
```

## Key Files

### Backend
- **server.js**: Express app setup and entry point
- **classification.js**: Core auto-classification logic (deterministic, rule-based)
- **taskService.js**: Business logic layer
- **taskRepository.js**: Data access layer (Supabase)
- **taskController.js**: HTTP request/response handling

### Flutter
- **dashboard_screen.dart**: Main UI screen
- **task_provider.dart**: State management with Riverpod
- **api_service.dart**: HTTP client with Dio
- **task.dart**: Data models

## Architecture Flow

1. **Request** → Routes → Controllers
2. **Controllers** → Services (business logic)
3. **Services** → Repositories (data access)
4. **Repositories** → Supabase (database)
5. **Response** ← Controllers ← Services ← Repositories

## Classification Flow

1. Task description received
2. `classifyTask()` called in service
3. Category determined via keyword matching
4. Priority determined via urgency indicators
5. Entities extracted (dates, names, locations, actions)
6. Suggested actions generated based on category
7. All data saved to database

