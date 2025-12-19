# Smart Site Task Manager

A production-grade task management system built for Navicon Infraprojects assessment. This project demonstrates clean architecture, deterministic auto-classification, and full-stack development with Node.js/Express backend and Flutter mobile frontend.

## 📋 Project Overview

The Smart Site Task Manager is designed to help construction site managers organize and track tasks with intelligent auto-classification. When a task is created, the system automatically:

- **Categorizes** tasks (scheduling, finance, technical, safety, general)
- **Prioritizes** tasks (high, medium, low)
- **Extracts entities** (dates, person names, locations, action verbs)
- **Suggests actions** based on category

All classification logic is deterministic and rule-based (no machine learning), making it explainable and testable.

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 18+ (ES Modules)
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Validation**: Joi
- **Testing**: Jest
- **Deployment**: Render (free tier)

### Frontend
- **Framework**: Flutter 3.0+
- **State Management**: Riverpod
- **HTTP Client**: Dio
- **UI**: Material Design 3

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/      # Request/response handlers
│   │   ├── middleware/       # Error handling, validation
│   │   ├── repositories/     # Data access layer
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── utils/            # Classification logic, helpers
│   │   │   └── __tests__/    # Unit tests
│   │   └── validators/       # Request validation schemas
│   ├── database/
│   │   └── migrations/       # SQL migration scripts
│   ├── package.json
│   └── server.js
│
└── flutter_app/
    ├── lib/
    │   ├── models/           # Data models
    │   ├── providers/        # State management (Riverpod)
    │   ├── screens/          # UI screens
    │   ├── services/         # API service
    │   ├── utils/            # Constants, helpers
    │   └── widgets/          # Reusable UI components
    └── pubspec.yaml
```

## 🚀 Setup Instructions

### Backend Setup

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Configure environment variables**:
```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```
DATABASE_URL=your_supabase_connection_string
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
NODE_ENV=development
```

3. **Set up database**:
   - Create a Supabase project
   - Run migrations from `database/migrations/`:
     - `001_create_tasks_table.sql`
     - `002_create_task_history_table.sql`

4. **Run the server**:
```bash
npm start
# or for development with auto-reload
npm run dev
```

5. **Run tests**:
```bash
npm test
```

The API will be available at `http://localhost:3000`

### Flutter App Setup

1. **Install Flutter dependencies**:
```bash
cd flutter_app
flutter pub get
```

2. **Update API URL**:
Edit `lib/providers/task_provider.dart` and set your backend URL:
```dart
const baseUrl = 'http://localhost:3000'; // or your Render URL
```

3. **Run the app**:
```bash
flutter run
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### POST /api/tasks
Create a new task with auto-classification.

**Request Body**:
```json
{
  "title": "Schedule safety meeting",
  "description": "Urgent: Schedule a safety meeting with John Smith at Building A on 12/25/2024",
  "due_date": "2024-12-25T10:00:00Z",
  "assigned_to": "John Smith",
  "category": "scheduling",  // Optional override
  "priority": "high"          // Optional override
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "uuid",
    "title": "Schedule safety meeting",
    "description": "...",
    "status": "pending",
    "category": "safety",
    "priority": "high",
    "extracted_entities": {
      "dates": ["12/25/2024"],
      "person_names": ["John Smith"],
      "locations": ["Building A"],
      "action_verbs": ["schedule"]
    },
    "suggested_actions": [
      "Conduct safety assessment",
      "Review compliance requirements",
      ...
    ],
    "created_at": "2024-01-01T10:00:00Z",
    "updated_at": "2024-01-01T10:00:00Z"
  }
}
```

#### GET /api/tasks
Get all tasks with filtering, pagination, and sorting.

**Query Parameters**:
- `status` (optional): `pending`, `in_progress`, `completed`, `cancelled`
- `category` (optional): `scheduling`, `finance`, `technical`, `safety`, `general`
- `priority` (optional): `high`, `medium`, `low`
- `limit` (optional, default: 20): Number of results per page
- `offset` (optional, default: 0): Pagination offset
- `sort_by` (optional, default: `created_at`): Field to sort by
- `sort_order` (optional, default: `desc`): `asc` or `desc`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 100,
    "limit": 20,
    "offset": 0,
    "has_more": true
  }
}
```

#### GET /api/tasks/:id
Get a single task by ID with history.

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "...",
    "description": "...",
    "history": [
      {
        "id": "uuid",
        "action": "created",
        "changes": {...},
        "created_at": "..."
      }
    ]
  }
}
```

#### PATCH /api/tasks/:id
Update a task. Changes are logged in task_history.

**Request Body** (all fields optional):
```json
{
  "title": "Updated title",
  "status": "in_progress",
  "category": "technical",
  "priority": "high"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {...}
}
```

#### DELETE /api/tasks/:id
Delete a task (hard delete).

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

## 🗄 Database Schema

### tasks Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| title | VARCHAR(200) | Task title |
| description | TEXT | Task description |
| status | VARCHAR(20) | pending, in_progress, completed, cancelled |
| category | VARCHAR(20) | scheduling, finance, technical, safety, general |
| priority | VARCHAR(10) | high, medium, low |
| due_date | TIMESTAMP | Optional due date |
| assigned_to | VARCHAR(100) | Optional assignee |
| extracted_entities | JSONB | Extracted dates, names, locations, actions |
| suggested_actions | JSONB | Array of suggested actions |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

**Indexes**:
- `idx_tasks_status` on `status`
- `idx_tasks_category` on `category`
- `idx_tasks_priority` on `priority`
- `idx_tasks_due_date` on `due_date`
- `idx_tasks_created_at` on `created_at`

### task_history Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| task_id | UUID | Foreign key to tasks.id |
| action | VARCHAR(20) | created, updated, deleted |
| changes | JSONB | Object with old/new values |
| changed_fields | TEXT[] | Array of changed field names |
| changed_by | VARCHAR(100) | User/system identifier |
| created_at | TIMESTAMP | Timestamp of change |

**Indexes**:
- `idx_task_history_task_id` on `task_id`
- `idx_task_history_created_at` on `created_at`

## 🧪 Testing

Unit tests are located in `backend/src/utils/__tests__/classification.test.js`.

**Run tests**:
```bash
cd backend
npm test
```

**Test Coverage**:
- Category classification (5 test cases)
- Priority classification (3 test cases)
- Entity extraction (5 test cases)
- Suggested actions generation (5 test cases)
- Integration tests (2 test cases)

Total: **20+ test cases** covering all classification logic.

## 🏗 Architecture Decisions

### Backend Architecture

**Clean Architecture Layers**:
1. **Routes**: Define API endpoints and middleware chain
2. **Controllers**: Handle HTTP requests/responses
3. **Services**: Business logic and orchestration
4. **Repositories**: Data access abstraction
5. **Utils**: Pure functions (classification logic)

**Why this structure?**
- Separation of concerns
- Easy to test (services can be tested without HTTP layer)
- Easy to swap data sources (repository pattern)
- Business logic is independent of framework

### Classification Logic

**Deterministic Rule-Based Approach**:
- No machine learning (as per requirements)
- Keyword matching for categories
- Urgency indicators for priority
- Regex patterns for entity extraction
- Category-based action suggestions

**Why not ML?**
- Requirements explicitly state deterministic logic
- Explainable and debuggable
- No training data needed
- Fast and predictable

### Database Design

**Decisions**:
- UUID primary keys (better for distributed systems)
- JSONB for flexible entity storage
- Separate history table (audit trail)
- Indexes on commonly filtered fields
- Hard delete (simpler, can add soft delete later if needed)

### Flutter Architecture

**State Management**: Riverpod
- Type-safe
- Easy to test
- Good performance
- Declarative UI updates

**API Service**: Dio with interceptors
- Request/response logging
- Error handling
- Timeout configuration

## 🚢 Deployment

### Render Deployment

See `backend/DEPLOYMENT.md` for detailed instructions.

**Quick steps**:
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy

**Environment Variables Required**:
- `SUPABASE_URL`
- `SUPABASE_KEY`
- `NODE_ENV=production`
- `PORT` (auto-assigned by Render)

## 📱 Flutter App Features

- **Dashboard**: Task statistics cards (pending, in progress, completed, cancelled)
- **Task List**: Scrollable list with pull-to-refresh
- **Search**: Real-time search by title/description
- **Filters**: Filter by status, category, priority
- **Create/Edit**: Bottom sheet form with validation
- **Auto-classification Preview**: Shows suggested category/priority before save
- **Material Design 3**: Modern, accessible UI
- **Error Handling**: User-friendly error messages
- **Offline Indicator**: Shows connection status

## 🔍 What I Would Improve (Given More Time)

1. **Authentication & Authorization**
   - JWT-based auth
   - User roles and permissions
   - Task ownership and sharing

2. **Real-time Updates**
   - WebSocket support for live task updates
   - Push notifications for assigned tasks

3. **Advanced Filtering**
   - Date range filters
   - Multiple category/priority selection
   - Saved filter presets

4. **Task Dependencies**
   - Task relationships (blocks, depends on)
   - Gantt chart view

5. **Performance**
   - Caching layer (Redis)
   - Database query optimization
   - Pagination improvements

6. **Testing**
   - Integration tests for API endpoints
   - E2E tests for Flutter app
   - Load testing

7. **Documentation**
   - OpenAPI/Swagger specification
   - Postman collection
   - Architecture diagrams

8. **Monitoring**
   - Error tracking (Sentry)
   - Performance monitoring
   - Usage analytics

## 📝 Notes

- Classification logic is intentionally simple and deterministic
- All business logic is unit tested
- Code follows production best practices
- Error handling is comprehensive
- API responses are consistent and well-structured

## 📄 License

Built for Navicon Infraprojects assessment.

---

**Built with ❤️ following clean architecture principles and production best practices.**

