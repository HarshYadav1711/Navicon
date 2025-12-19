# Backend Setup Guide

## Quick Start

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
   - See `ENV_SETUP.md` for details
   - Create `.env` file with your Supabase credentials

3. **Run database migrations**:
   - Go to Supabase SQL Editor
   - Run `database/migrations/001_create_tasks_table.sql`
   - Run `database/migrations/002_create_task_history_table.sql`

4. **Start the server**:
```bash
npm start
```

5. **Run tests**:
```bash
npm test
```

## Development

For auto-reload during development:
```bash
npm run dev
```

## Project Structure

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Error handling, validation
│   ├── repositories/    # Data access layer
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Classification logic
│   └── validators/      # Request validation
├── database/
│   └── migrations/      # SQL migrations
└── package.json
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/tasks` - Create task
- `GET /api/tasks` - List tasks (with filters)
- `GET /api/tasks/:id` - Get task by ID
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

See main README.md for detailed API documentation.

